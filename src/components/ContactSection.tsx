import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { AlertCircle, CheckCircle2, FileText, Loader2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import type { PerfilIngeniero } from '../types/portfolio';

interface ContactSectionProps {
  perfil: PerfilIngeniero;
}

interface FormState {
  nombre: string;
  email: string;
  asunto: string;
  mensaje: string;
  website: string; // honeypot
}

type FormErrors = Partial<Record<'nombre' | 'email' | 'asunto' | 'mensaje', string>>;

const INITIAL_FORM: FormState = {
  nombre: '',
  email: '',
  asunto: '',
  mensaje: '',
  website: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field: keyof FormErrors, value: string): string | undefined {
  const trimmed = value.trim();
  switch (field) {
    case 'nombre':
      if (!trimmed) return 'El nombre es obligatorio.';
      if (trimmed.length < 2) return 'Ingresa al menos 2 caracteres.';
      return undefined;
    case 'email':
      if (!trimmed) return 'El correo electrónico es obligatorio.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Ingresa un correo electrónico válido.';
      return undefined;
    case 'asunto':
      if (!trimmed) return 'El asunto es obligatorio.';
      if (trimmed.length < 3) return 'Ingresa al menos 3 caracteres.';
      return undefined;
    case 'mensaje':
      if (!trimmed) return 'El mensaje es obligatorio.';
      if (trimmed.length < 10) return 'El mensaje debe tener al menos 10 caracteres.';
      return undefined;
  }
}

export function ContactSection({ perfil }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (touched[name] && (name === 'nombre' || name === 'email' || name === 'asunto' || name === 'mensaje')) {
      const errorMsg = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: errorMsg }));
    }

    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedbackMessage('');
    }
  };

  const handleBlur = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    if (name === 'nombre' || name === 'email' || name === 'asunto' || name === 'mensaje') {
      const errorMsg = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: errorMsg }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: FormErrors = {
      nombre: validateField('nombre', form.nombre),
      email: validateField('email', form.email),
      asunto: validateField('asunto', form.asunto),
      mensaje: validateField('mensaje', form.mensaje),
    };

    setTouched({ nombre: true, email: true, asunto: true, mensaje: true });
    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) {
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors((prev) => ({ ...prev, ...data.fieldErrors }));
        }
        setStatus('error');
        setFeedbackMessage(
          data.message ||
            'No se pudo enviar el mensaje. Verifica tus datos e intenta nuevamente.'
        );
        return;
      }

      setStatus('success');
      setFeedbackMessage(data.message || 'Mensaje enviado correctamente');
      setForm(INITIAL_FORM);
      setTouched({});
      setErrors({});
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Ocurrió un problema de conexión al enviar tu mensaje. Tus datos permanecen en el formulario para que puedas reintentar.'
      );
    }
  };

  return (
    <section
      id="contacto"
      className="scroll-mt-20 py-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F1F5F9]">
                Contacto directo
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                Disponible para asesorías en ingeniería estructural y sismorresistente, evaluación de proyectos industriales y gerencia técnica de obras.
              </p>
            </div>

            <div className="bg-[#121821] border border-white/8 rounded-xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#E59A28] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono text-[#94A3B8]">Correo profesional</p>
                  <a
                    href={`mailto:${perfil.email}`}
                    className="text-sm font-medium text-[#F1F5F9] hover:text-[#E59A28] transition-colors"
                  >
                    {perfil.email}
                  </a>
                </div>
              </div>

              {perfil.telefono && (
                <div className="flex items-start gap-3.5 pt-4 border-t border-white/8">
                  <Phone className="w-5 h-5 text-[#E59A28] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-mono text-[#94A3B8]">Teléfono / WhatsApp</p>
                    <a
                      href={`tel:${perfil.telefono.replace(/[^+\d]/g, '')}`}
                      className="font-mono text-sm font-medium text-[#F1F5F9] hover:text-[#E59A28] transition-colors tabular-nums"
                    >
                      {perfil.telefono}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3.5 pt-4 border-t border-white/8">
                <MapPin className="w-5 h-5 text-[#E59A28] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono text-[#94A3B8]">Ubicación</p>
                  <p className="text-sm font-medium text-[#F1F5F9]">{perfil.ubicacion}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-white/8">
                <ShieldCheck className="w-5 h-5 text-[#E59A28] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono text-[#94A3B8]">Registro profesional</p>
                  <p className="font-mono text-sm font-medium text-[#F1F5F9] tabular-nums">
                    {perfil.civ}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/8">
                <a
                  href={perfil.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#E59A28] hover:text-[#F0AA3C] transition-colors"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  Descargar currículo completo (PDF)
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#121821] border border-white/8 rounded-xl p-6 sm:p-8 space-y-5"
            >
              {/* Campo honeypot anti-spam oculto para usuarios */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website">Sitio web</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="nombre"
                    className="block text-sm font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    placeholder="Ej. Carlos Mendoza"
                    value={form.nombre}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.nombre)}
                    aria-describedby={errors.nombre ? 'error-nombre' : undefined}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0B0F14] text-[#F1F5F9] placeholder-[#64748B] border border-white/12 rounded-lg focus:outline-none focus:border-[#E59A28] transition-colors"
                  />
                  {errors.nombre && (
                    <p id="error-nombre" className="mt-1.5 text-xs text-rose-400">
                      {errors.nombre}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[#F1F5F9] mb-1.5"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="nombre@empresa.com"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0B0F14] text-[#F1F5F9] placeholder-[#64748B] border border-white/12 rounded-lg focus:outline-none focus:border-[#E59A28] transition-colors"
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="asunto"
                  className="block text-sm font-medium text-[#F1F5F9] mb-1.5"
                >
                  Asunto
                </label>
                <input
                  id="asunto"
                  name="asunto"
                  type="text"
                  required
                  placeholder="Consulta de diseño estructural o gerencia de obra"
                  value={form.asunto}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.asunto)}
                  aria-describedby={errors.asunto ? 'error-asunto' : undefined}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0B0F14] text-[#F1F5F9] placeholder-[#64748B] border border-white/12 rounded-lg focus:outline-none focus:border-[#E59A28] transition-colors"
                />
                {errors.asunto && (
                  <p id="error-asunto" className="mt-1.5 text-xs text-rose-400">
                    {errors.asunto}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="mensaje"
                  className="block text-sm font-medium text-[#F1F5F9] mb-1.5"
                >
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  required
                  placeholder="Describe brevemente el alcance del proyecto, ubicación o requerimiento técnico..."
                  value={form.mensaje}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.mensaje)}
                  aria-describedby={errors.mensaje ? 'error-mensaje' : undefined}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0B0F14] text-[#F1F5F9] placeholder-[#64748B] border border-white/12 rounded-lg focus:outline-none focus:border-[#E59A28] transition-colors resize-y"
                />
                {errors.mensaje && (
                  <p id="error-mensaje" className="mt-1.5 text-xs text-rose-400">
                    {errors.mensaje}
                  </p>
                )}
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 p-4 rounded-lg bg-emerald-950/50 border border-emerald-500/30 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feedbackMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4 rounded-lg bg-rose-950/50 border border-rose-500/30 text-sm text-rose-200"
                >
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feedbackMessage}</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#E59A28] text-[#0B0F14] rounded-lg hover:bg-[#F0AA3C] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E59A28]"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Enviando mensaje...
                    </>
                  ) : (
                    'Enviar mensaje'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
