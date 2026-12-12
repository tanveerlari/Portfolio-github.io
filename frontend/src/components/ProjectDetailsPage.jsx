import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ExternalLink, Github, Eye, CheckCircle2, Menu, X } from 'lucide-react';

function useTypewriter(text, speed = 28) {
  const [out, setOut] = useState('');
  useEffect(() => {
    setOut('');
    if (!text) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
}

export default function ProjectDetailsPage({ project, onBack, onViewLive, isPreviewOpen = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('about');
  const containerRef = useRef(null);
  const title = useTypewriter(project?.title || '', 40);
  const tagline = useTypewriter(project?.tagline || '', 14);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    setActive('about');
    setMenuOpen(false);
    containerRef.current?.scrollTo({ top: 0 });
  }, [project?.id]);

  useEffect(() => {
    if (isPreviewOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (menuOpen) setMenuOpen(false);
        else onBack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, onBack, isPreviewOpen]);

  if (!project) return null;
  const features = project.features?.length
    ? project.features
    : ['Responsive frontend UI', 'Clean component-based structure', 'Local demo preview inside portfolio'];

  const sections = [
    { id: 'about', label: 'About' },
    { id: 'features', label: 'Features' },
    { id: 'tech', label: 'Technologies' },
    { id: 'demo', label: 'Live Demo' },
  ];

  const activeLabel = sections.find((s) => s.id === active)?.label || 'About';

  return (
    <section ref={containerRef} className="fixed inset-0 z-[80] overflow-y-auto bg-[#080808] text-[#ededed] animate-fadeIn">
      {/* Top bar */}
      <div className="sticky top-0 z-20 border-b border-neutral-900/80 bg-[#080808]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-mono text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[11px] font-mono text-neutral-500">{project.title}</span>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-neutral-800 bg-neutral-900/80 text-neutral-200 hover:border-neutral-600 hover:text-white transition-colors cursor-pointer"
              aria-label="Open project sections menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Side menu drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-30" aria-hidden={!menuOpen}>
          <button
            className="absolute inset-0 bg-black/35 cursor-default"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          />
          <aside className="absolute top-0 right-0 h-full w-[280px] max-w-[85vw] border-l border-neutral-800 bg-[#101013] shadow-2xl p-5 animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[10px] font-mono text-neutral-500">PROJECT SECTIONS</p>
                <p className="text-sm font-semibold text-white mt-1">{project.title}</p>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="space-y-2">
              {sections.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => { setActive(s.id); setMenuOpen(false); }}
                  className={`w-full text-left px-3 py-3 rounded-xl border transition-all cursor-pointer ${
                    active === s.id
                      ? 'bg-neutral-900 border-neutral-700 text-white'
                      : 'bg-transparent border-neutral-900 text-neutral-400 hover:text-white hover:border-neutral-800 hover:bg-neutral-900/50'
                  }`}
                >
                  <span className="text-[10px] font-mono text-neutral-500 block mb-0.5">0{i + 1}</span>
                  <span className="text-sm font-medium">{s.label}</span>
                </button>
              ))}
            </nav>

            <div className="mt-6 pt-5 border-t border-neutral-800">
              <button
                onClick={() => { setMenuOpen(false); onViewLive(project); }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" /> View Live Demo
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-7">
            <div>
              <p className="text-[11px] font-mono text-emerald-400 mb-3">
                PROJECT / {String(project.id).padStart(2, '0')} · {project.category}
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white min-h-[1.2em]">
                {title}
                <span className="text-emerald-400 animate-pulse">|</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-neutral-400 min-h-[3.5rem] leading-relaxed max-w-2xl">
                {tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onViewLive(project)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" /> Live Demo
              </button>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-neutral-500 text-neutral-200 text-sm font-medium transition-colors"
              >
                <Github className="w-4 h-4" /> Source Code <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
              </a>
            </div>

            <div className="pt-1">
              <div className="mb-4 flex items-center gap-2 text-[11px] font-mono text-neutral-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>{activeLabel.toUpperCase()}</span>
              </div>

              {active === 'about' && (
                <div className="animate-fadeIn">
                  <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">About Project</h2>
                  <p className="text-sm sm:text-[15px] leading-7 text-neutral-300">
                    {project.overview || project.description}
                  </p>
                  {project.highlights && (
                    <p className="mt-4 text-sm sm:text-[15px] leading-7 text-neutral-400">
                      {project.highlights}
                    </p>
                  )}
                </div>
              )}

              {active === 'features' && (
                <div className="animate-fadeIn">
                  <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Features</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {features.map((f) => (
                      <div key={f} className="flex items-start gap-2.5 text-sm text-neutral-300 p-3 rounded-xl bg-neutral-900/40 border border-neutral-800/70">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {active === 'tech' && (
                <div className="animate-fadeIn">
                  <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Technologies Used</h2>
                  <div className="flex flex-wrap gap-2.5">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs sm:text-sm font-mono px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {active === 'demo' && (
                <div className="animate-fadeIn">
                  <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Live Demo</h2>
                  <p className="text-sm sm:text-[15px] leading-7 text-neutral-300 mb-5 max-w-2xl">
                    Launch the embedded frontend demo of {project.title} directly inside the portfolio preview.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => onViewLive(project)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" /> Open Live Demo
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-neutral-500 text-neutral-200 text-sm font-medium transition-colors"
                    >
                      <Github className="w-4 h-4" /> Source Code <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-neutral-800 bg-[#101013] p-5 sm:p-6 shadow-xl shadow-black/30 lg:sticky lg:top-24">
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] font-mono text-neutral-500">PROJECT PREVIEW</span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-emerald-400">{project.status}</span>
              </div>
              <div className="aspect-[4/3] rounded-xl border border-neutral-800 bg-gradient-to-b from-neutral-900 to-neutral-950 p-5 flex flex-col justify-between overflow-hidden relative">
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:14px_14px]"></div>
                <div className="relative z-10">
                  <div className="text-xs font-mono text-neutral-500 mb-2">{project.category}</div>
                  <div className="text-2xl font-bold text-white leading-tight">{project.title}</div>
                </div>
                <div className="relative z-10 space-y-3">
                  <div className="h-2 w-4/5 rounded bg-neutral-800"></div>
                  <div className="h-2 w-3/5 rounded bg-neutral-800"></div>
                  <div className="h-2 w-2/3 rounded bg-neutral-800/70"></div>
                  <div className="pt-3 flex gap-2 flex-wrap">
                    {project.tech.slice(0, 3).map((t) => (
                      <span key={t} className="text-[10px] font-mono px-2 py-1 rounded bg-black/40 border border-neutral-800 text-neutral-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
