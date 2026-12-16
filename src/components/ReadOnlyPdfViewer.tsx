import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Loader2, Lock, ZoomIn, ZoomOut } from 'lucide-react';
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface ReadOnlyPdfViewerProps {
  url: string;
  title: string;
}

export function ReadOnlyPdfViewer({ url, title }: ReadOnlyPdfViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [renderingPage, setRenderingPage] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [containerWidth, setContainerWidth] = useState(720);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const horizontalPadding = window.innerWidth < 640 ? 16 : 32;
      const innerWidth = Math.max(240, el.clientWidth - horizontalPadding);
      setContainerWidth(innerWidth);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let loadedDoc: PDFDocumentProxy | null = null;

    setLoadingDoc(true);
    setError(null);
    setPageNumber(1);

    const loadingTask = getDocument({
      url,
      disableAutoFetch: false,
      disableStream: false,
    });

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          void loadingTask.destroy();
          return;
        }
        loadedDoc = doc;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoadingDoc(false);
      })
      .catch(() => {
        if (!cancelled) {
          setError('No se pudo cargar el documento técnico para su visualización.');
          setLoadingDoc(false);
        }
      });

    return () => {
      cancelled = true;
      if (loadedDoc) {
        void loadedDoc.cleanup();
      }
      void loadingTask.destroy();
    };
  }, [url]);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;

    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    setRenderingPage(true);

    pdfDoc
      .getPage(pageNumber)
      .then((page) => {
        if (cancelled || !canvasRef.current) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = Math.min(1.8, containerWidth / baseViewport.width);
        const targetScale = fitScale * zoom;
        const viewport = page.getViewport({ scale: targetScale });

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        if (!context) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        context.setTransform(dpr, 0, 0, dpr, 0, 0);

        const task = page.render({
          canvasContext: context,
          canvas,
          viewport,
        });
        renderTask = task;
        return task.promise;
      })
      .then(() => {
        if (!cancelled) setRenderingPage(false);
      })
      .catch((err: unknown) => {
        if (
          !cancelled &&
          !(err instanceof Error && err.name === 'RenderingCancelledException')
        ) {
          setError('No se pudo renderizar esta página del documento.');
          setRenderingPage(false);
        }
      });

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, pageNumber, zoom, containerWidth]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && (key === 's' || key === 'p')) {
        event.preventDefault();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div
      className="mt-5 flex flex-col border border-white/10 rounded-lg bg-[#0B0F14] overflow-hidden select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="px-3 sm:px-4 py-2.5 sm:py-3 bg-[#18202C] border-b border-white/10 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
          <Lock className="w-3.5 h-3.5 text-[#E59A28] shrink-0" aria-hidden="true" />
          <span>Solo lectura · Descarga deshabilitada</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-0.5 border border-white/10 rounded-md px-1 py-0.5 bg-[#0B0F14]">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
              disabled={zoom <= 0.75}
              aria-label="Reducir zoom"
              className="inline-flex items-center justify-center min-w-8 min-h-8 sm:min-w-7 sm:min-h-7 text-[#94A3B8] hover:text-[#F1F5F9] disabled:opacity-40 transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs text-[#F1F5F9] w-11 text-center tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.75, Number((z + 0.25).toFixed(2))))}
              disabled={zoom >= 1.75}
              aria-label="Aumentar zoom"
              className="inline-flex items-center justify-center min-w-8 min-h-8 sm:min-w-7 sm:min-h-7 text-[#94A3B8] hover:text-[#F1F5F9] disabled:opacity-40 transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-0.5 border border-white/10 rounded-md px-1 py-0.5 bg-[#0B0F14]">
            <button
              type="button"
              onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
              disabled={pageNumber <= 1 || loadingDoc}
              aria-label="Página anterior"
              className="inline-flex items-center justify-center min-w-8 min-h-8 sm:min-w-7 sm:min-h-7 text-[#94A3B8] hover:text-[#F1F5F9] disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs text-[#F1F5F9] px-1.5 tabular-nums whitespace-nowrap">
              {numPages > 0 ? `${pageNumber} / ${numPages}` : '— / —'}
            </span>
            <button
              type="button"
              onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
              disabled={pageNumber >= numPages || loadingDoc}
              aria-label="Página siguiente"
              className="inline-flex items-center justify-center min-w-8 min-h-8 sm:min-w-7 sm:min-h-7 text-[#94A3B8] hover:text-[#F1F5F9] disabled:opacity-40 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative max-h-[60vh] overflow-auto p-2 sm:p-4 text-center bg-[#0B0F14]"
      >
        {loadingDoc && (
          <div className="py-16 flex flex-col items-center gap-3 text-sm text-[#94A3B8]">
            <Loader2 className="w-6 h-6 animate-spin text-[#E59A28]" aria-hidden="true" />
            <span>Cargando memoria descriptiva...</span>
          </div>
        )}

        {error && !loadingDoc && (
          <div className="py-14 text-center text-sm text-rose-400 max-w-md mx-auto">
            {error}
          </div>
        )}

        {!loadingDoc && !error && (
          <div className="relative inline-block mx-auto shadow-xl border border-white/10 bg-white">
            <canvas
              ref={canvasRef}
              aria-label={`Página ${pageNumber} de ${title}`}
              className="block"
            />
            {/* Capa protectora sobre el lienzo para evitar guardado por clic derecho */}
            <div
              className="absolute inset-0 select-none"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            />
            {renderingPage && (
              <div className="absolute inset-0 bg-[#0B0F14]/40 flex items-center justify-center">
                <Loader2 className="w-5 h-5 animate-spin text-[#E59A28]" aria-hidden="true" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
