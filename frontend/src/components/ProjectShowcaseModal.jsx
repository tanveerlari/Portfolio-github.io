import { useState, useEffect } from 'react';
import { X, Monitor, Smartphone, ExternalLink, RotateCw } from 'lucide-react';

function ProjectShowcaseModal({ project, onClose }) {
  const [deviceView, setDeviceView] = useState('desktop');
  const [iframeKey, setIframeKey] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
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
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm animate-fadeIn p-2 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of ${project.title}`}
    >
      <div
        className="mx-auto w-full max-w-6xl h-[94dvh] sm:h-[92vh] bg-[#0f0f12] border border-neutral-800 rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 bg-[#141418] px-3 sm:px-4 py-3 border-b border-neutral-800 select-none">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-wide">Live Preview</p>
              <p className="text-sm sm:text-[15px] text-white font-medium truncate pr-2">{project.title}</p>
            </div>
            <button
              onClick={onClose}
              className="inline-flex p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer shrink-0"
              aria-label="Close preview"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-2">
            <div className="min-w-0 w-full bg-[#0b0b0d] border border-neutral-800 rounded-lg px-3 py-2 flex items-center gap-2 text-[11px] sm:text-xs font-mono text-neutral-400">
              <span className="truncate flex-1 min-w-0">{project.liveUrl}</span>
              <button
                onClick={() => setIframeKey((prev) => prev + 1)}
                className="p-1.5 rounded hover:text-white hover:bg-neutral-800 transition-colors shrink-0 cursor-pointer"
                title="Reload preview"
                aria-label="Reload preview"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:items-center gap-2">
              <div className="col-span-2 sm:col-span-1 flex items-center p-0.5 rounded-lg bg-neutral-900 border border-neutral-800">
                <button
                  onClick={() => setDeviceView('desktop')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs transition-colors cursor-pointer ${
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
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs transition-colors cursor-pointer ${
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
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white transition-colors text-xs sm:ml-auto"
                title="Open in new tab"
                aria-label="Open in new tab"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in new tab</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex-1 min-h-0 bg-[#0a0a0a] overflow-auto p-2 sm:p-4">
          <div
            className={
              deviceView === 'mobile'
                ? 'mx-auto w-full max-w-[390px] min-h-full rounded-[24px] border border-neutral-700 bg-black overflow-hidden shadow-2xl'
                : 'mx-auto w-full min-h-full rounded-lg border border-neutral-800 bg-white overflow-hidden'
            }
            style={deviceView === 'mobile' ? { height: 'max(100%, 640px)' } : { height: 'max(100%, 520px)' }}
          >
            <iframe
              key={`${deviceView}-${iframeKey}`}
              src={project.liveUrl}
              title={`Project preview: ${project.title}`}
              className="block w-full h-full border-0 bg-white"
              style={{ width: '100%', height: '100%', minHeight: deviceView === 'mobile' ? '640px' : '520px' }}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
              loading="lazy"
            />
          </div>
        </div>

        {deviceView === 'mobile' && (
          <div className="shrink-0 px-3 py-2 border-t border-neutral-800 bg-[#111114] text-[11px] text-neutral-500 font-mono">
            Phone view (390px width). Scroll inside preview for full page.
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectShowcaseModal;
