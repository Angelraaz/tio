import { ArrowUpRight } from 'lucide-react';
import type { PerfilIngeniero } from '../types/portfolio';

interface FooterProps {
  perfil: PerfilIngeniero;
}

export function Footer({ perfil }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const hasSocialLinks = Boolean(perfil.linkedinUrl || perfil.githubUrl);

  return (
    <footer className="border-t border-white/8 bg-[#0B0F14] py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm text-[#94A3B8]">
        <div className="space-y-1">
          <p className="font-display font-semibold text-[#F1F5F9]">
            {perfil.nombreCompleto} · <span className="font-mono text-xs text-[#E59A28]">{perfil.civ}</span>
          </p>
          <p className="text-xs flex flex-wrap items-center gap-x-2 gap-y-1">
            <a
              href={`mailto:${perfil.email}`}
              className="hover:text-[#F1F5F9] transition-colors"
            >
              {perfil.email}
            </a>
            {perfil.telefono && (
              <>
                <span aria-hidden="true">·</span>
                <a
                  href={`tel:${perfil.telefono.replace(/[^+\d]/g, '')}`}
                  className="font-mono hover:text-[#F1F5F9] transition-colors tabular-nums"
                >
                  {perfil.telefono}
                </a>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{perfil.ubicacion}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs">
          {hasSocialLinks && (
            <div className="flex items-center gap-4">
              {perfil.linkedinUrl && (
                <a
                  href={perfil.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#F1F5F9] transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {perfil.githubUrl && (
                <a
                  href={perfil.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#F1F5F9] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          <p className="font-mono tabular-nums">
            © {currentYear} {perfil.nombreCorto}
          </p>
        </div>
      </div>
    </footer>
  );
}
