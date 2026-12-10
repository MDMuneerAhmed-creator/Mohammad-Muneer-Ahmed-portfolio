import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, ExternalLink, Loader2 } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export const EXACT_RESUME_PDF_PATH =
  '/assets/aistudio/Mohammad_Muneer_Ahmed_Resume_988895d7.pdf';
export const RESUME_DOWNLOAD_FILENAME = 'Mohammad_Muneer_Ahmed_Resume.pdf';

interface PdfLinkOverlay {
  id: string;
  url: string;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

interface RenderedPdfPage {
  pageNumber: number;
  width: number;
  height: number;
  links: PdfLinkOverlay[];
}

interface ResumeViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeViewerModal({ isOpen, onClose }: ResumeViewerModalProps) {
  const [pages, setPages] = useState<RenderedPdfPage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [renderFailed, setRenderFailed] = useState(false);
  const canvasRefs = useRef<Map<number, HTMLCanvasElement>>(new Map());

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setIsLoading(true);
    setRenderFailed(false);

    const loadPdf = async () => {
      try {
        const loadingTask = pdfjsLib.getDocument({ url: EXACT_RESUME_PDF_PATH });
        const pdfDoc = await loadingTask.promise;
        if (cancelled) return;

        const nextPages: RenderedPdfPage[] = [];
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        const renderScale = 1.6 * dpr;

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
          const page = await pdfDoc.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const annotations = await page.getAnnotations();
          const links: PdfLinkOverlay[] = [];

          for (let idx = 0; idx < annotations.length; idx++) {
            const ann = annotations[idx] as {
              subtype?: string;
              url?: string;
              rect?: [number, number, number, number];
            };
            if (ann.subtype === 'Link' && ann.url && ann.rect) {
              const [x1, y1] = baseViewport.convertToViewportPoint(
                ann.rect[0],
                ann.rect[1]
              );
              const [x2, y2] = baseViewport.convertToViewportPoint(
                ann.rect[2],
                ann.rect[3]
              );
              const xMin = Math.min(x1, x2);
              const xMax = Math.max(x1, x2);
              const yMin = Math.min(y1, y2);
              const yMax = Math.max(y1, y2);
              links.push({
                id: `${pageNum}-${idx}`,
                url: ann.url,
                leftPct: (xMin / baseViewport.width) * 100,
                topPct: (yMin / baseViewport.height) * 100,
                widthPct: ((xMax - xMin) / baseViewport.width) * 100,
                heightPct: ((yMax - yMin) / baseViewport.height) * 100,
              });
            }
          }

          nextPages.push({
            pageNumber: pageNum,
            width: baseViewport.width,
            height: baseViewport.height,
            links,
          });
        }

        if (cancelled) return;
        setPages(nextPages);

        // Wait a frame so canvases are mounted in the DOM, then paint exact PDF pages
        requestAnimationFrame(async () => {
          if (cancelled) return;
          try {
            for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
              const canvas = canvasRefs.current.get(pageNum);
              if (!canvas) continue;
              const page = await pdfDoc.getPage(pageNum);
              if (cancelled) return;

              const viewport = page.getViewport({ scale: renderScale });
              canvas.width = Math.floor(viewport.width);
              canvas.height = Math.floor(viewport.height);

              const ctx = canvas.getContext('2d');
              if (!ctx) continue;

              await page.render({
                canvasContext: ctx,
                canvas,
                viewport,
              }).promise;
            }
          } catch {
            if (!cancelled) setRenderFailed(true);
          } finally {
            if (!cancelled) setIsLoading(false);
          }
        });
      } catch {
        if (!cancelled) {
          setRenderFailed(true);
          setIsLoading(false);
        }
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl h-[92vh] flex flex-col bg-[#0d0f12] text-[#e6e9ec] border border-[#e6e9ec]/20 shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Resume — Mohammad Muneer Ahmed"
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e6e9ec]/15 bg-[#13161b] shrink-0">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#e4501b]">
                  Document Viewer
                </span>
                <span className="text-[#e6e9ec]/40">·</span>
                <span className="text-[13px] text-[#e6e9ec] font-medium hidden sm:inline">
                  Mohammad Muneer Ahmed — Resume
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={EXACT_RESUME_PDF_PATH}
                  download={RESUME_DOWNLOAD_FILENAME}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-mono-tech bg-[#e4501b] text-white hover:opacity-90 transition-opacity cursor-pointer"
                  title="Download PDF"
                >
                  <Download size={13} />
                  <span>Download PDF</span>
                </a>

                <a
                  href={EXACT_RESUME_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-mono-tech border border-[#e6e9ec]/25 text-[#e6e9ec] hover:border-[#e6e9ec] hover:text-white transition-colors cursor-pointer hidden sm:inline-flex"
                  title="Open PDF in new tab"
                >
                  <ExternalLink size={13} />
                  <span>Open PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 text-[#a4aab1] hover:text-white transition-colors cursor-pointer border border-transparent hover:border-[#e6e9ec]/20"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Exact PDF Document Viewport */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-6 bg-[#181b21] flex flex-col items-center">
              {isLoading && pages.length === 0 && (
                <div className="flex items-center gap-2.5 text-[13px] font-mono-tech text-[#a4aab1] my-auto py-16">
                  <Loader2 size={16} className="animate-spin text-[#e4501b]" />
                  <span>Loading PDF document...</span>
                </div>
              )}

              {renderFailed ? (
                <iframe
                  src={`${EXACT_RESUME_PDF_PATH}#view=FitH`}
                  title="Mohammad Muneer Ahmed Resume PDF"
                  className="w-full h-full min-h-[75vh] bg-white border border-[#e6e9ec]/15"
                />
              ) : (
                <div className="w-full max-w-[780px] space-y-5">
                  {pages.map((page) => (
                    <div
                      key={page.pageNumber}
                      className="relative w-full bg-white shadow-2xl border border-black/20 overflow-hidden"
                      style={{
                        aspectRatio: `${page.width} / ${page.height}`,
                      }}
                    >
                      <canvas
                        ref={(el) => {
                          if (el) {
                            canvasRefs.current.set(page.pageNumber, el);
                          } else {
                            canvasRefs.current.delete(page.pageNumber);
                          }
                        }}
                        className="block w-full h-full"
                        aria-label={`Resume page ${page.pageNumber}`}
                      />
                      {page.links.map((link) => (
                        <a
                          key={link.id}
                          href={link.url}
                          target={
                            link.url.startsWith('mailto:') ? undefined : '_blank'
                          }
                          rel={
                            link.url.startsWith('mailto:')
                              ? undefined
                              : 'noopener noreferrer'
                          }
                          aria-label={link.url}
                          title={link.url}
                          style={{
                            left: `${link.leftPct}%`,
                            top: `${link.topPct}%`,
                            width: `${link.widthPct}%`,
                            height: `${link.heightPct}%`,
                          }}
                          className="absolute hover:bg-[#e4501b]/10 transition-colors"
                        />
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
