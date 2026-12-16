import { useMemo, useState } from 'react';
import { ArrowUpRight, Compass, Eye, Layers } from 'lucide-react';
import type { PerfilIngeniero, Proyecto } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  proyectos: Proyecto[];
  perfil: PerfilIngeniero;
}

function StructuralSlabIllustration({ label }: { label: string }) {
  return (
    <div className="w-full h-full bg-[#18202C] flex flex-col justify-between p-6">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
        <span>Modelo 3D · Envigado y Zapatas</span>
        <span className="text-[#E59A28]">Solo lectura</span>
      </div>

      <svg
        viewBox="0 0 360 200"
        role="img"
        aria-label={label}
        className="w-full h-auto my-3"
      >
        <defs>
          <pattern id="slab-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(148,163,184,0.08)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect x="0" y="0" width="360" height="200" fill="url(#slab-grid)" rx="6" />

        {/* Ribbed slab isometric roof plane */}
        <polygon
          points="55,64 215,32 315,74 155,108"
          fill="rgba(229,154,40,0.12)"
          stroke="#E59A28"
          strokeWidth="1.6"
        />
        {/* Slab joists / nervios */}
        <line x1="87" y1="58" x2="187" y2="101" stroke="rgba(229,154,40,0.45)" strokeWidth="1" />
        <line x1="119" y1="51" x2="219" y2="94" stroke="rgba(229,154,40,0.45)" strokeWidth="1" />
        <line x1="151" y1="45" x2="251" y2="88" stroke="rgba(229,154,40,0.45)" strokeWidth="1" />
        <line x1="183" y1="38" x2="283" y2="81" stroke="rgba(229,154,40,0.45)" strokeWidth="1" />

        {/* Columns down to tie-beams & footings */}
        <line x1="55" y1="64" x2="55" y2="152" stroke="#F1F5F9" strokeWidth="2.2" />
        <line x1="155" y1="108" x2="155" y2="176" stroke="#F1F5F9" strokeWidth="2.2" />
        <line x1="315" y1="74" x2="315" y2="146" stroke="#F1F5F9" strokeWidth="2.2" />
        <line x1="215" y1="32" x2="215" y2="112" stroke="rgba(241,245,249,0.55)" strokeWidth="1.8" />

        {/* Tie beams / Vigas de riostra */}
        <line x1="55" y1="152" x2="155" y2="176" stroke="#94A3B8" strokeWidth="2" />
        <line x1="155" y1="176" x2="315" y2="146" stroke="#94A3B8" strokeWidth="2" />
        <line x1="55" y1="152" x2="215" y2="112" stroke="rgba(148,163,184,0.45)" strokeDasharray="4 3" />
        <line x1="215" y1="112" x2="315" y2="146" stroke="rgba(148,163,184,0.45)" strokeDasharray="4 3" />

        {/* Concentric footings */}
        <rect x="43" y="150" width="24" height="8" fill="#121821" stroke="#E59A28" strokeWidth="1.4" />
        <rect x="143" y="174" width="24" height="8" fill="#121821" stroke="#E59A28" strokeWidth="1.4" />
        <rect x="303" y="144" width="24" height="8" fill="#121821" stroke="#E59A28" strokeWidth="1.4" />
      </svg>

      <div className="text-[11px] font-mono text-[#94A3B8] flex items-center justify-between">
        <span>f&apos;c = 210 kg/cm² · Fy = 4200 kg/cm²</span>
        <span>15 págs.</span>
      </div>
    </div>
  );
}

function StructuralBeamIllustration({ label }: { label: string }) {
  return (
    <div className="w-full h-full bg-[#18202C] flex flex-col justify-between p-6">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
        <span>Viga 25×40 cm · L = 5,65 m</span>
        <span className="text-[#E59A28]">Solo lectura</span>
      </div>

      <svg
        viewBox="0 0 360 200"
        role="img"
        aria-label={label}
        className="w-full h-auto my-3"
      >
        <defs>
          <pattern id="beam-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(148,163,184,0.08)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect x="0" y="0" width="360" height="200" fill="url(#beam-grid)" rx="6" />

        {/* Distributed load arrows */}
        {[55, 85, 115, 145, 175, 205, 235, 265, 295].map((x) => (
          <g key={x} stroke="#E59A28" strokeWidth="1.2">
            <line x1={x} y1="26" x2={x} y2="54" />
            <polyline points={`${x - 3},49 ${x},54 ${x + 3},49`} fill="none" />
          </g>
        ))}
        <line x1="55" y1="26" x2="295" y2="26" stroke="#E59A28" strokeWidth="1.4" />
        <text x="175" y="18" textAnchor="middle" fill="#E59A28" fontSize="9" fontFamily="JetBrains Mono, monospace">
          C2 = 1983,00 kg/m
        </text>

        {/* Concrete beam section elevation */}
        <rect x="45" y="60" width="260" height="44" fill="rgba(241,245,249,0.05)" stroke="#F1F5F9" strokeWidth="1.8" />
        {/* Negative and positive rebar */}
        <line x1="53" y1="68" x2="297" y2="68" stroke="#94A3B8" strokeWidth="1.6" />
        <line x1="53" y1="96" x2="297" y2="96" stroke="#E59A28" strokeWidth="2.2" />

        {/* Supports */}
        <polygon points="45,104 37,118 53,118" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="305" cy="111" r="6" fill="none" stroke="#94A3B8" strokeWidth="1.5" />

        {/* Bending moment parabola */}
        <path
          d="M 45,142 Q 175,195 305,142"
          fill="rgba(229,154,40,0.12)"
          stroke="#E59A28"
          strokeWidth="1.6"
        />
        <line x1="45" y1="142" x2="305" y2="142" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
        <text x="175" y="188" textAnchor="middle" fill="#F1F5F9" fontSize="9" fontFamily="JetBrains Mono, monospace">
          M_max = 7912,79 kg·m
        </text>
      </svg>

      <div className="text-[11px] font-mono text-[#94A3B8] flex items-center justify-between">
        <span>ACI 318-19 · SAP2000</span>
        <span>4 págs.</span>
      </div>
    </div>
  );
}

export function ProjectsSection({ proyectos, perfil }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<Proyecto | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'ficha' | 'documento'>('ficha');
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  const sortedProjects = useMemo(() => {
    return [...proyectos].sort((a, b) => b.anio - a.anio || a.orden - b.orden);
  }, [proyectos]);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(sortedProjects.map((p) => p.categoria).filter((c): c is string => Boolean(c)))
    );
    return unique.length > 1 ? ['Todos', ...unique] : [];
  }, [sortedProjects]);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'Todos') return sortedProjects;
    return sortedProjects.filter((p) => p.categoria === activeCategory);
  }, [sortedProjects, activeCategory]);

  const hasDetails = (proyecto: Proyecto) =>
    Boolean(
      proyecto.descripcion_larga ||
        proyecto.rol ||
        proyecto.resultados ||
        proyecto.documento_url ||
        (proyecto.normativas && proyecto.normativas.length > 0)
    );

  const openModal = (proyecto: Proyecto, tab: 'ficha' | 'documento') => {
    setModalInitialTab(tab);
    setSelectedProject(proyecto);
  };

  return (
    <section
      id="proyectos"
      className="scroll-mt-20 py-20 border-b border-white/8"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F1F5F9]">
              Proyectos destacados
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#94A3B8] max-w-2xl">
              {sortedProjects.length > 0
                ? 'Obras y memorias de cálculo estructural con normativas aplicadas, modelado y resultados verificables.'
                : 'Espacio reservado para fichas técnicas de proyectos estructurales, evaluaciones de vulnerabilidad sísmica y gerencia de obras.'}
            </p>
          </div>

          {categories.length > 0 && (
            <div
              role="tablist"
              aria-label="Filtrar proyectos por especialidad"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#121821] border border-white/8 rounded-lg"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeCategory === cat
                      ? 'bg-[#E59A28] text-[#0B0F14]'
                      : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {visibleProjects.length === 0 ? (
          <div className="space-y-10">
            <div className="bg-[#121821] border border-white/8 rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4 max-w-2xl">
                <div className="w-11 h-11 rounded-lg bg-[#18202C] border border-white/10 flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5 text-[#E59A28]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F1F5F9]">
                    Portafolio técnico listo para incorporar proyectos
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                    Esta sección se mantiene limpia para publicar únicamente obras verificables con su ubicación, año, normativas aplicadas y resultados estructurales cuando decidas añadirlas.
                  </p>
                </div>
              </div>

              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#E59A28] text-[#0B0F14] rounded-lg hover:bg-[#F0AA3C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E59A28]"
              >
                Solicitar referencias
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {perfil.areasEnfoque.map((area) => (
                <div
                  key={area.titulo}
                  className="bg-[#121821] border border-white/8 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-xs text-[#E59A28] mb-2">
                      {area.codigo}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
                      {area.titulo}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {area.descripcion}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : visibleProjects.length === 1 ? (
          (() => {
            const proyecto = visibleProjects[0];
            const showDetailAction = hasDetails(proyecto);
            return (
              <article className="bg-[#121821] border border-white/8 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch hover:border-white/20 transition-colors duration-200">
                <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/8 min-h-[240px]">
                  {proyecto.imagen_url ? (
                    <img
                      src={proyecto.imagen_url}
                      alt={proyecto.titulo}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <StructuralSlabIllustration label={proyecto.titulo} />
                  )}
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <p className="font-mono text-xs text-[#94A3B8] tabular-nums">
                      {proyecto.ubicacion} · {proyecto.anio}
                      {proyecto.normativas && proyecto.normativas.length > 0
                        ? ` · ${proyecto.normativas.join(' / ')}`
                        : ''}
                    </p>

                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#F1F5F9]">
                      {proyecto.titulo}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                      {proyecto.descripcion_corta}
                    </p>

                    {proyecto.resultados && (
                      <p className="mt-4 pt-4 border-t border-white/8 text-sm text-[#CBD5E1] leading-relaxed">
                        {proyecto.resultados}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-4">
                    <p className="font-mono text-xs text-[#94A3B8]">
                      {proyecto.etiquetas.join(' · ')}
                    </p>

                    {showDetailAction && (
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openModal(proyecto, 'ficha')}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F1F5F9] border border-white/15 rounded-lg hover:bg-white/5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E59A28]"
                        >
                          Ver detalles
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>

                        {proyecto.documento_url && (
                          <button
                            type="button"
                            onClick={() => openModal(proyecto, 'documento')}
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#E59A28] text-[#0B0F14] rounded-lg hover:bg-[#F0AA3C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E59A28]"
                          >
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            Ver memoria (Solo lectura)
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })()
        ) : (
          <div
            className={
              visibleProjects.length === 2
                ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
            }
          >
            {visibleProjects.map((proyecto) => {
              const showDetailAction = hasDetails(proyecto);
              return (
                <article
                  key={proyecto.id}
                  className="bg-[#121821] border border-white/8 rounded-xl overflow-hidden flex flex-col justify-between hover:border-white/20 transition-colors duration-200"
                >
                  <div>
                    {proyecto.imagen_url ? (
                      <div className="aspect-[16/10] w-full bg-[#18202C] overflow-hidden border-b border-white/8">
                        <img
                          src={proyecto.imagen_url}
                          alt={proyecto.titulo}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : proyecto.id === 'proj-viga-25x40' ? (
                      <div className="aspect-[16/10] w-full bg-[#18202C] overflow-hidden border-b border-white/8">
                        <StructuralBeamIllustration label={proyecto.titulo} />
                      </div>
                    ) : proyecto.documento_url ? (
                      <div className="aspect-[16/10] w-full bg-[#18202C] overflow-hidden border-b border-white/8">
                        <StructuralSlabIllustration label={proyecto.titulo} />
                      </div>
                    ) : (
                      <div className="aspect-[16/10] w-full bg-[#18202C] border-b border-white/8 flex flex-col items-center justify-center p-6 text-center">
                        <Layers className="w-7 h-7 text-[#E59A28] mb-2" aria-hidden="true" />
                        <span className="font-mono text-xs text-[#94A3B8]">
                          {proyecto.ubicacion} · {proyecto.anio}
                        </span>
                      </div>
                    )}

                    <div className="p-6">
                      <p className="font-mono text-xs text-[#94A3B8] tabular-nums">
                        {proyecto.ubicacion} · {proyecto.anio}
                      </p>

                      <h3 className="mt-2 font-display text-lg font-semibold text-[#F1F5F9]">
                        {proyecto.titulo}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] line-clamp-3">
                        {proyecto.descripcion_corta}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-xs text-[#94A3B8] truncate">
                      {proyecto.etiquetas.join(' · ')}
                    </p>

                    {showDetailAction && (
                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => openModal(proyecto, 'ficha')}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#F1F5F9] hover:text-[#E59A28] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E59A28]"
                        >
                          Ver detalles
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>

                        {proyecto.documento_url && (
                          <button
                            type="button"
                            onClick={() => openModal(proyecto, 'documento')}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#E59A28] text-[#0B0F14] rounded-md hover:bg-[#F0AA3C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E59A28]"
                          >
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            Solo lectura
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal
        proyecto={selectedProject}
        initialTab={modalInitialTab}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
