import { useEffect } from 'react';
import { X, Printer, Download, MapPin, Mail, Phone, Github, ExternalLink } from 'lucide-react';
import { personalInfo, skillsData, projectsData, journeyData } from '../data/portfolioData';

function ResumeModal({ isOpen, onClose }) {
  // Lock body scroll and listen for Escape key when open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto backdrop-blur-md bg-black/80 transition-all duration-300 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tanveer Lari Resume"
    >
      {/* Modal Card */}
      <div 
        className="relative w-full max-w-3xl bg-[#0f0f12] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-auto transform transition-all duration-300 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Modal Header Bar */}
        <div className="sticky top-0 z-20 bg-[#141418]/90 backdrop-blur-md px-5 py-3.5 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span className="font-mono text-xs text-neutral-300 font-medium">CURRICULUM VITAE // TANVEER LARI</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors"
              title="Print / Save PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              aria-label="Close Resume"
              className="p-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="p-6 sm:p-8 space-y-7 max-h-[80vh] overflow-y-auto font-sans custom-scrollbar">
          
          {/* Header Info */}
          <div className="border-b border-neutral-800/80 pb-6 space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {personalInfo.fullName}
            </h1>
            <p className="text-sm font-mono text-neutral-400">
              {personalInfo.role} • {personalInfo.location}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono text-neutral-400">
              <a href={personalInfo.socialLinks.email} className="inline-flex items-center gap-1 hover:text-white transition-colors">
                <Mail className="w-3.5 h-3.5" />
                <span>{personalInfo.email}</span>
              </a>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" />
                <span>{personalInfo.phone}</span>
              </span>
              <span>•</span>
              <a href={personalInfo.socialLinks.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-white hover:underline">
                <Github className="w-3.5 h-3.5" />
                <span>github.com/tanveerlari</span>
              </a>
            </div>
          </div>

          {/* Objective */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold">
              // CAREER OBJECTIVE
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              {personalInfo.objective}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold">
              // TECHNICAL SKILLS & EXPERTISE
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillsData.map((group) => (
                <div key={group.category} className="p-3 rounded-xl bg-neutral-900/50 border border-neutral-800/80 space-y-1.5">
                  <div className="text-xs font-mono text-neutral-400 font-medium">{group.category}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span key={skill} className="text-[11px] font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold">
              // KEY PROJECTS
            </h2>
            <div className="space-y-3">
              {projectsData.map((project) => (
                <div key={project.id} className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/80 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-white">{project.title}</h3>
                      <p className="text-xs text-neutral-400">{project.tagline}</p>
                    </div>
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-neutral-400 hover:text-white"
                      >
                        <span>Link</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-neutral-900 text-neutral-400 border border-neutral-800/60">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold">
              // EXPERIENCE
            </h2>
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/80 space-y-1">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-white font-medium">Mathematics Instructor</span>
                <span className="text-neutral-500">June 2025 – Dec 2025</span>
              </div>
              <div className="text-xs text-neutral-400">Excellent Classes — Nallasopara (West), Mumbai</div>
              <p className="text-xs text-neutral-300 pt-1 leading-relaxed">
                Delivered structured mathematics coaching, mentored students in analytical problem breakdown, and conducted presentations.
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold">
              // EDUCATION
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-neutral-900/40 border border-neutral-800/80 space-y-0.5">
                <div className="text-xs font-semibold text-white">H.S.C (Science Stream)</div>
                <div className="text-xs text-neutral-400 font-mono">R.B Harris Jr College • 2025</div>
              </div>
              <div className="p-3.5 rounded-xl bg-neutral-900/40 border border-neutral-800/80 space-y-0.5">
                <div className="text-xs font-semibold text-white">S.S.C (Secondary School)</div>
                <div className="text-xs text-neutral-400 font-mono">Z.B. Zakhira English High School • 2023 (71.20%)</div>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Bottom Footer */}
        <div className="bg-[#141418]/90 px-6 py-3 border-t border-neutral-800 flex items-center justify-between text-xs font-mono text-neutral-500">
          <span>Press ESC or click outside to dismiss</span>
          <button 
            onClick={onClose}
            className="text-neutral-300 hover:text-white underline cursor-pointer"
          >
            Close ✕
          </button>
        </div>

      </div>
    </div>
  );
}

export default ResumeModal;

