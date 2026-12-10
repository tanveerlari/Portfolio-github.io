import { useState, useEffect } from 'react';
import { 
  X, 
  Monitor, 
  Smartphone, 
  ExternalLink, 
  RotateCw, 
  ShieldCheck 
} from 'lucide-react';

function ProjectShowcaseModal({ project, onClose }) {
  const [deviceView, setDeviceView] = useState('desktop');
  const [iframeKey, setIframeKey] = useState(0);

  // Lock body scroll & listen to Escape key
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

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 backdrop-blur-md bg-black/85 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of ${project.title}`}
    >
      {/* Device Browser Mockup Frame */}
      <div 
        className={`relative bg-[#0d0d10] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-all duration-300 animate-scaleUp ${
          deviceView === 'mobile' 
            ? 'w-full max-w-sm h-[90vh]' 
            : 'w-full max-w-5xl h-[90vh]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Browser Top Navigation Bar */}
        <div className="bg-[#141418] px-4 py-3 border-b border-neutral-800 flex items-center justify-between gap-3 select-none">
          
          {/* Traffic Lights */}
          <div className="flex items-center gap-1.5">
            <button 
              onClick={onClose}
              className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors cursor-pointer"
              title="Close preview"
            />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>

          {/* URL Bar */}
          <div className="flex-1 max-w-md bg-[#09090b] border border-neutral-800 rounded-lg px-3 py-1 flex items-center justify-between text-xs font-mono text-neutral-400">
            <div className="flex items-center gap-2 truncate">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="truncate text-white font-medium">{project.liveUrl}</span>
            </div>
            <button
              onClick={() => setIframeKey((prev) => prev + 1)}
              className="p-1 hover:text-white transition-colors"
              title="Reload frame"
            >
              <RotateCw className="w-3 h-3" />
            </button>
          </div>

          {/* Viewport Switcher & Actions */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center p-0.5 rounded-lg bg-neutral-900 border border-neutral-800">
              <button
                onClick={() => setDeviceView('desktop')}
                className={`p-1.5 rounded-md transition-colors ${
                  deviceView === 'desktop' ? 'bg-neutral-800 text-white' : 'text-neutral-400 hover:text-white'
                }`}
                title="Desktop View"
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setDeviceView('mobile')}
                className={`p-1.5 rounded-md transition-colors ${
                  deviceView === 'mobile' ? 'bg-neutral-800 text-white' : 'text-neutral-400 hover:text-white'
                }`}
                title="Mobile View"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors"
              title="Open Fullscreen"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              title="Close (Esc)"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Live Project Iframe — Loads Tanveer's EXACT Real Project */}
        <div className="flex-1 bg-black relative overflow-hidden">
          <iframe
            key={iframeKey}
            src={project.liveUrl}
            title={`Real Project Showcase: ${project.title}`}
            className="w-full h-full border-0 bg-white"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            loading="lazy"
          />
        </div>

      </div>
    </div>
  );
}

export default ProjectShowcaseModal;
