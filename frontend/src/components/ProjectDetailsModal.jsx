import { ExternalLink, Github, X, Eye, CheckCircle2 } from 'lucide-react';

function ProjectDetailsModal({ project, onClose, onViewLive }) {
  if (!project) return null;

  const features = project.features?.length
    ? project.features
    : [
        'Responsive frontend UI',
        'Clean component-based structure',
        'Local demo preview inside portfolio',
      ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-neutral-800 bg-[#101013] shadow-2xl animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-neutral-800 bg-[#101013]/95 backdrop-blur">
          <div>
            <p className="text-[11px] font-mono text-emerald-400 mb-2">PROJECT DETAILS</p>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{project.title}</h3>
            <p className="mt-2 text-sm text-neutral-400">{project.tagline}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-7">
          <div>
            <h4 className="text-sm font-semibold text-white mb-2">Overview</h4>
            <p className="text-sm sm:text-[15px] leading-7 text-neutral-300">
              {project.overview || project.description}
            </p>
            {project.highlights && (
              <p className="mt-3 text-sm leading-7 text-neutral-400">{project.highlights}</p>
            )}
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Features</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-2 text-sm text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Technologies Used</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="text-xs font-mono px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 border-t border-neutral-800 flex flex-wrap items-center gap-3">
          <button
            onClick={() => onViewLive(project)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>View Live Demo</span>
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-neutral-500 text-neutral-200 text-sm font-medium transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>Source Code</span>
            <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetailsModal;
