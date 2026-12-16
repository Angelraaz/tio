import { useEffect, useState } from 'react';
import { Eye, FileText, X } from 'lucide-react';
import type { Proyecto } from '../types/portfolio';
import { ReadOnlyPdfViewer } from './ReadOnlyPdfViewer';

interface ProjectModalProps {
  proyecto: Proyecto | null;
  initialTab?: 'ficha' | 'documento';
  onClose: () => void;
}

export function ProjectModal({
  proyecto,
  initialTab = 'ficha',
  onClose,
}: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'ficha' | 'documento'>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [proyecto, initialTab]);

  useEffect(() => {
    if (!proyecto) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [proyecto, onClose]);

  if (!proyecto) return null;

  const hasDocument = Boolean(proyecto.documento_url);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`w-full ${
          activeTab === 'documento' ? 'max-w-4xl' : 'max-w-2xl'
        } max-h-[92vh] overflow-y-auto bg-[#121821] border border-white/12 rounded-xl p-4 sm:p-8 shadow-2xl transition-[max-width] duration-200`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/8">
          <div>
            <p className="font-mono text-xs text-[#94A3B8] tabular-nums">
              {proyecto.ubicacion} · {proyecto.anio}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#F1F5F9]"
            >
              {proyecto.titulo}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle del proyecto"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-white/5 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#E59A28]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {hasDocument && (
          <div
            role="tablist"
            aria-label="Vista del proyecto"
            className="mt-5 flex flex-wrap sm:inline-flex items-center gap-1 p-1 bg-[#0B0F14] border border-white/10 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ficha'}
              onClick={() => setActiveTab('ficha')}
              className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTab === 'ficha'
                  ? 'bg-[#E59A28] text-[#0B0F14]'
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Ficha técnica
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'documento'}
              onClick={() => setActiveTab('documento')}
              className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap max-w-full ${
                activeTab === 'documento'
                  ? 'bg-[#E59A28] text-[#0B0F14]'
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
            >
              <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{proyecto.documento_titulo || 'Documento (Solo lectura)'}</span>
            </button>
          </div>
        )}

        {activeTab === 'documento' && proyecto.documento_url ? (
          <ReadOnlyPdfViewer url={proyecto.documento_url} title={proyecto.titulo} />
        ) : (
          <>
            {proyecto.imagen_url && (
              <div className="mt-6 rounded-lg overflow-hidden border border-white/8 bg-[#0B0F14]">
                <img
                  src={proyecto.imagen_url}
                  alt={proyecto.titulo}
                  referrerPolicy="no-referrer"
                  className="w-full h-56 sm:h-64 object-cover"
                />
              </div>
            )}

            <div className="mt-6 space-y-5 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
              {proyecto.rol && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F9] mb-1">
                    Rol desempeñado
                  </h4>
                  <p className="text-[#F1F5F9]">{proyecto.rol}</p>
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F9] mb-1">
                  Descripción técnica
                </h4>
                <p>{proyecto.descripcion_larga || proyecto.descripcion_corta}</p>
              </div>

              {proyecto.normativas && proyecto.normativas.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F9] mb-1">
                    Normativas y códigos aplicados
                  </h4>
                  <p className="font-mono text-sm text-[#E59A28]">
                    {proyecto.normativas.join(' · ')}
                  </p>
                </div>
              )}

              {proyecto.resultados && (
                <div className="pt-4 border-t border-white/8">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F9] mb-1">
                    Resultados obtenidos
                  </h4>
                  <p className="text-[#F1F5F9] font-medium">{proyecto.resultados}</p>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                {proyecto.etiquetas.length > 0 && (
                  <p className="font-mono text-xs text-[#94A3B8]">
                    {proyecto.etiquetas.join(' · ')}
                  </p>
                )}

                {hasDocument && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('documento')}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#E59A28] text-[#0B0F14] rounded-lg hover:bg-[#F0AA3C] transition-colors whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    Ver documento (Solo lectura)
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
