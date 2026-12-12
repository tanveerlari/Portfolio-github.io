import { useState, useEffect } from 'react';
import { X, Monitor, Smartphone, ExternalLink, RotateCw } from 'lucide-react';

function ProjectShowcaseModal({ project, onClose }) {
  const [deviceView, setDeviceView] = useState('desktop');
  const [iframeKey, setIframeKey] = useState(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      setDeviceView('mobile');
    } else {
      setDeviceView('desktop');
    }
  }, [project?.id]);

  if (!project) return null;

  return (
    <div
      data-project-overlay="true"
      className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-sm animate-fadeIn p-0 sm:p-4 flex items-center justify-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of ${project.title}`}
    >
      <div
        className="w-full max-w-6xl h-[100dvh] sm:h-[94vh] bg-[#0f0f12] border-0 sm:border sm:border-neutral-800 rounded-none sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 bg-[#141418] px-3 sm:px-4 py-2.5 sm:py-3 border-b border-neutral-800 select-none space-y-2">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex items-center gap-2">
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wide shrink-0">Live</span>
              <p className="text-sm sm:text-[15px] text-white font-medium truncate">{project.title}</p>
            </div>
            <button
              onClick={onClose}
              className="inline-flex p-1.5 sm:p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer shrink-0"
              aria-label="Close preview"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <div className="min-w-0 flex-1 bg-[#0b0b0d] border border-neutral-800 rounded-lg px-2.5 py-1.5 flex items-center gap-2 text-[11px] sm:text-xs font-mono text-neutral-400">
              <span className="truncate flex-1 min-w-0">{project.liveUrl}</span>
              <button
                onClick={() => setIframeKey((prev) => prev + 1)}
                className="p-1 rounded hover:text-white hover:bg-neutral-800 transition-colors shrink-0 cursor-pointer"
                title="Reload preview"
                aria-label="Reload preview"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
              <div className="flex items-center p-0.5 rounded-lg bg-neutral-900 border border-neutral-800">
                <button
                  onClick={() => setDeviceView('desktop')}
                  className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
                    deviceView === 'desktop' ? 'bg-neutral-800 text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                  title="Laptop view"
                  aria-pressed={deviceView === 'desktop'}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Laptop</span>
                </button>
                <button
                  onClick={() => setDeviceView('mobile')}
                  className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
                    deviceView === 'mobile' ? 'bg-neutral-800 text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                  title="Phone view"
                  aria-pressed={deviceView === 'mobile'}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Phone</span>
                </button>
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white transition-colors text-xs shrink-0"
                title="Open in new tab"
                aria-label="Open in new tab"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex-1 min-h-0 bg-[#0a0a0a] overflow-hidden flex items-center justify-center p-0 sm:p-3">
          <div
            className={
              deviceView === 'mobile'
                ? 'w-full h-full sm:max-w-[390px] sm:rounded-[24px] sm:border sm:border-neutral-700 bg-white overflow-hidden shadow-2xl'
                : 'w-full h-full sm:rounded-lg sm:border sm:border-neutral-800 bg-white overflow-hidden'
            }
          >
            <iframe
              key={`${deviceView}-${iframeKey}`}
              src={project.liveUrl}
              title={`Project preview: ${project.title}`}
              className="block w-full h-full border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectShowcaseModal;
