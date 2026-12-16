import { useMemo } from 'react';
import { GraduationCap } from 'lucide-react';
import type { Experiencia, FormacionItem } from '../types/portfolio';

interface ExperienceSectionProps {
  experiencias: Experiencia[];
  formacion: FormacionItem[];
}

export function ExperienceSection({ experiencias, formacion }: ExperienceSectionProps) {
  const orderedExperience = useMemo(
    () => [...experiencias].sort((a, b) => a.orden - b.orden),
    [experiencias]
  );

  const orderedEducation = useMemo(
    () => [...formacion].sort((a, b) => a.orden - b.orden),
    [formacion]
  );

  return (
    <section
      id="experiencia"
      className="scroll-mt-20 py-20 border-b border-white/8"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-14">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F1F5F9]">
            Experiencia laboral
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#94A3B8] max-w-2xl">
            Trayectoria cronológica inversa en gerencia de obras, superintendencia de mantenimiento e ingeniería civil en el estado Falcón.
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-2 bottom-2 w-px -translate-x-1/2 bg-white/10"
          />
          <div
            aria-hidden="true"
            className="md:hidden absolute left-3 top-2 bottom-2 w-px bg-white/10"
          />

          <div className="space-y-10 md:space-y-12">
            {orderedExperience.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12 pl-9 md:pl-0"
                >
                  <span
                    aria-hidden="true"
                    className="md:hidden absolute left-[7px] top-6 w-3 h-3 rounded-sm bg-[#0B0F14] border-2 border-[#E59A28]"
                  />
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute left-1/2 top-6 -translate-x-1/2 w-3.5 h-3.5 rounded-sm bg-[#0B0F14] border-2 border-[#E59A28]"
                  />

                  <div
                    className={
                      isLeft
                        ? 'md:col-start-1 md:pr-4'
                        : 'md:col-start-2 md:pl-4'
                    }
                  >
                    <article className="bg-[#121821] border border-white/8 rounded-xl p-6 sm:p-7">
                      <p className="font-mono text-xs text-[#E59A28] tabular-nums">
                        {item.periodo_inicio} – {item.periodo_fin} · {item.ubicacion}
                      </p>

                      <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#F1F5F9]">
                        {item.cargo}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-[#94A3B8]">
                        {item.empresa}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                        {item.descripcion}
                      </p>

                      <ul className="mt-4 pt-4 border-t border-white/8 space-y-2 text-sm text-[#CBD5E1]">
                        {item.logros.map((logro, logroIdx) => (
                          <li key={logroIdx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#E59A28] shrink-0"
                            />
                            <span>{logro}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-20 pt-14 border-t border-white/8">
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-5 h-5 text-[#E59A28]" aria-hidden="true" />
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F1F5F9]">
              Formación académica y certificaciones técnicas
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {orderedEducation.map((edu) => (
              <div
                key={edu.id}
                className="bg-[#121821] border border-white/8 rounded-xl p-5 flex flex-col justify-between gap-2"
              >
                <div>
                  <p className="font-mono text-xs text-[#94A3B8] tabular-nums">
                    {edu.anio} · {edu.tipo}
                  </p>
                  <h4 className="mt-1.5 font-display text-base font-semibold text-[#F1F5F9]">
                    {edu.titulo}
                  </h4>
                  <p className="mt-1 text-sm text-[#E59A28]">{edu.institucion}</p>
                </div>
                {edu.detalle && (
                  <p className="text-xs text-[#94A3B8] pt-2 border-t border-white/8">
                    {edu.detalle}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
