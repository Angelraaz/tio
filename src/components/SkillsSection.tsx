import { useMemo } from 'react';
import type { Habilidad, NivelHabilidad } from '../types/portfolio';

interface SkillsSectionProps {
  habilidades: Habilidad[];
}

const CATEGORY_ORDER: Habilidad['categoria'][] = [
  'Diseño Estructural',
  'Software',
  'Normativas',
  'Idiomas',
  'Liderazgo y Gestión',
];

function getLevelPercentage(nivel: NivelHabilidad): number {
  switch (nivel) {
    case 'Nativo':
    case 'Avanzado':
      return 92;
    case 'Intermedio':
      return 66;
    case 'Básico':
      return 36;
  }
}

export function SkillsSection({ habilidades }: SkillsSectionProps) {
  const groupedSkills = useMemo(() => {
    const groups = new Map<Habilidad['categoria'], Habilidad[]>();

    for (const categoria of CATEGORY_ORDER) {
      groups.set(categoria, []);
    }

    for (const item of habilidades) {
      const current = groups.get(item.categoria) ?? [];
      current.push(item);
      groups.set(item.categoria, current);
    }

    return Array.from(groups.entries())
      .filter(([, items]) => items.length > 0)
      .map(([categoria, items]) => ({
        categoria,
        items: [...items].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')),
      }));
  }, [habilidades]);

  return (
    <section
      id="habilidades"
      className="scroll-mt-20 py-20 border-b border-white/8"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F1F5F9]">
            Habilidades técnicas y normativas
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#94A3B8] max-w-2xl">
            Competencias organizadas por especialidad y ordenadas alfabéticamente, integrando herramientas de análisis estructural, códigos venezolanos y americanos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {groupedSkills.map(({ categoria, items }) => (
            <div
              key={categoria}
              className="bg-[#121821] border border-white/8 rounded-xl p-6 sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-4 pb-4 mb-5 border-b border-white/8">
                <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
                  {categoria}
                </h3>
                <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                  {items.length} {items.length === 1 ? 'área' : 'áreas'}
                </span>
              </div>

              <ul className="space-y-4">
                {items.map((skill) => {
                  const widthPercent = getLevelPercentage(skill.nivel);
                  return (
                    <li key={skill.id} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-4 text-sm">
                        <span className="font-medium text-[#F1F5F9]">{skill.nombre}</span>
                        <span className="font-mono text-xs text-[#E59A28] shrink-0">
                          {skill.nivel}
                        </span>
                      </div>
                      <div
                        aria-hidden="true"
                        className="w-full h-1.5 bg-white/8 rounded-full overflow-hidden"
                      >
                        <div
                          className="h-full bg-[#E59A28] rounded-full"
                          style={{ width: `${widthPercent}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
