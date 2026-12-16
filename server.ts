import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ContactPayload {
  nombre?: unknown;
  email?: unknown;
  asunto?: unknown;
  mensaje?: unknown;
  website?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as ContactPayload;

    const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
    if (honeypot.length > 0) {
      res.status(200).json({
        ok: true,
        message: 'Mensaje enviado correctamente',
      });
      return;
    }

    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        message: 'Has enviado varios mensajes recientemente. Por favor, intenta nuevamente en unos minutos.',
      });
      return;
    }

    const nombre = typeof body.nombre === 'string' ? body.nombre.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const asunto = typeof body.asunto === 'string' ? body.asunto.trim() : '';
    const mensaje = typeof body.mensaje === 'string' ? body.mensaje.trim() : '';

    const fieldErrors: Record<string, string> = {};

    if (nombre.length < 2 || nombre.length > 120) {
      fieldErrors.nombre = 'Ingresa tu nombre completo (mínimo 2 caracteres).';
    }
    if (!EMAIL_REGEX.test(email) || email.length > 180) {
      fieldErrors.email = 'Ingresa un correo electrónico válido.';
    }
    if (asunto.length < 3 || asunto.length > 160) {
      fieldErrors.asunto = 'El asunto debe tener al menos 3 caracteres.';
    }
    if (mensaje.length < 10 || mensaje.length > 3000) {
      fieldErrors.mensaje = 'El mensaje debe contener al menos 10 caracteres.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        message: 'Por favor revisa los campos marcados antes de enviar.',
        fieldErrors,
      });
      return;
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    if (webhookUrl && webhookUrl.startsWith('https://')) {
      try {
        const forwardRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            nombre,
            email,
            asunto,
            mensaje,
            fecha: new Date().toISOString(),
          }),
        });

        if (!forwardRes.ok) {
          res.status(502).json({
            ok: false,
            message: 'No se pudo completar el envío en este momento. Intenta nuevamente o escribe a Luisltr13@gmail.com.',
          });
          return;
        }
      } catch {
        res.status(502).json({
          ok: false,
          message: 'Error de conexión al procesar el envío. Intenta nuevamente más tarde.',
        });
        return;
      }
    }

    console.info('[contact]', {
      nombre,
      email,
      asunto,
      longitudMensaje: mensaje.length,
      fecha: new Date().toISOString(),
    });

    res.status(200).json({
      ok: true,
      message: 'Mensaje enviado correctamente',
      receivedAt: new Date().toISOString(),
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build no encontrado');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Servidor activo en http://0.0.0.0:${port}`);
  });
}

createApp().catch((err) => {
  console.error('Error al iniciar el servidor:', err);
  process.exit(1);
});
