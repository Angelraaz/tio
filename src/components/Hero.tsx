import { useState } from 'react';
import { ArrowDownRight, FileText } from 'lucide-react';
import type { PerfilIngeniero } from '../types/portfolio';

interface HeroProps {
  perfil: PerfilIngeniero;
}

export function Hero({ perfil }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="inicio"
      className="pt-24 pb-16 sm:pt-32 sm:pb-20 border-b border-white/8"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="font-mono text-xs sm:text-sm text-[#94A3B8] tracking-wide mb-4 tabular-nums">
              {perfil.civ} · {perfil.ubicacion}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-[#F1F5F9] leading-[1.1]">
              {perfil.nombreCompleto}
            </h1>

            <p className="mt-4 text-lg sm:text-xl font-medium text-[#E59A28]">
              {perfil.titulo}
            </p>

            <p className="mt-5 text-base sm:text-[1.0625rem] leading-relaxed text-[#94A3B8] max-w-2xl">
              {perfil.resumen}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#E59A28] text-[#0B0F14] rounded-lg hover:bg-[#F0AA3C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E59A28]"
              >
                Contáctame
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#proyectos"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#F1F5F9] border border-white/15 rounded-lg hover:bg-white/5 hover:border-white/25 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E59A28]"
              >
                Ver proyectos
              </a>

              <a
                href={perfil.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-[#94A3B8] hover:text-[#F1F5F9] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E59A28]"
              >
                <FileText className="w-4 h-4 text-[#E59A28]" aria-hidden="true" />
                Currículo PDF
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex order-first lg:order-last">
            <div className="w-full bg-[#121821] border border-white/10 rounded-xl p-6 flex flex-col justify-between lg:h-full">
              <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8] pb-4 border-b border-white/8">
                <span>Perfil Profesional</span>
                <span className="tabular-nums text-[#E59A28]">COVENIN · ASCE</span>
              </div>

              <div className="my-5 flex-1 flex items-center justify-center rounded-lg py-6 px-4 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:24px_24px]">
                <div className="relative w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full border border-[#E59A28]/50 bg-transparent overflow-hidden flex items-center justify-center">
                  {perfil.fotoUrl && !imgError ? (
                    <img
                      src={perfil.fotoUrl}
                      alt={perfil.nombreCompleto}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top bg-transparent select-none"
                    />
                  ) : (
                    <span className="font-display text-4xl font-bold text-[#E59A28]">
                      LR
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-white/8 flex items-center justify-between gap-4 text-xs text-[#94A3B8]">
                <span>{perfil.subtituloEspecialidad}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {perfil.metricas.map((metrica) => (
            <div key={metrica.etiqueta} className="space-y-1">
              <p className="font-mono text-xl sm:text-2xl font-semibold text-[#F1F5F9] tabular-nums">
                {metrica.valor}
              </p>
              <p className="text-sm font-medium text-[#F1F5F9]">{metrica.etiqueta}</p>
              <p className="text-xs text-[#94A3B8]">{metrica.detalle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
