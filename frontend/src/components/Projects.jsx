import { useEffect, useState } from 'react';
import { Eye, Sparkles, ArrowUpRight, ExternalLink } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import ProjectShowcaseModal from './ProjectShowcaseModal';
import ProjectDetailsPage from './ProjectDetailsPage';

const toSlug = (title) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Projects() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);
  const [liveProject, setLiveProject] = useState(null);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      const projectMatch = hash.match(/^#project\/([^/]+)(\/live)?$/);
      const liveMatch = hash.match(/^#live\/([^/]+)$/);

      if (projectMatch) {
        const found = projectsData.find((p) => toSlug(p.title) === projectMatch[1]);
        if (found) {
          setSelectedProject(found);
          setLiveProject(projectMatch[2] ? found : null);
          return;
        }
      }
      if (liveMatch) {
        const found = projectsData.find((p) => toSlug(p.title) === liveMatch[1]);
        if (found) {
          setSelectedProject(null);
          setLiveProject(found);
          return;
        }
      }
      setSelectedProject(null);
      setLiveProject(null);
    };

    syncFromHash();
    window.addEventListener('popstate', syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      window.removeEventListener('popstate', syncFromHash);
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, []);

  const filters = ['ALL', 'BRAND / STORE', 'AI / EDTECH', 'FOOD APP'];

  const filteredProjects = projectsData.filter((project) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'BRAND / STORE') return project.category.includes('E-Commerce') || project.category.includes('Brand') || project.category.includes('Production') || project.category.includes('CRM') || project.category.includes('CMS');
    if (activeFilter === 'AI / EDTECH') return project.category.includes('AI') || project.category.includes('EdTech');
    if (activeFilter === 'FOOD APP') return project.category.includes('Food');
    return true;
  });

  const openDetails = (project) => {
    setSelectedProject(project);
    window.history.pushState(null, '', `#project/${toSlug(project.title)}`);
  };

  const closeDetails = () => {
    setSelectedProject(null);
    window.history.replaceState(null, '', '#projects');
  };

  const openLive = (project) => {
    setSelectedProject(null);
    setLiveProject(project);
    window.history.pushState(null, '', `#live/${toSlug(project.title)}`);
  };

  const openLiveFromDetails = (project) => {
    setLiveProject(project);
    window.history.pushState(null, '', `#project/${toSlug(project.title)}/live`);
  };

  const closeLive = () => {
    setLiveProject(null);
    if (selectedProject) {
      window.history.replaceState(null, '', `#project/${toSlug(selectedProject.title)}`);
    } else {
      window.history.replaceState(null, '', '#projects');
    }
  };

  return (
    <section 
      id="projects" 
      aria-label="Featured Projects"
      className="py-16 sm:py-24 border-t border-neutral-900 relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-400 font-mono text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>03 // SELECTED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Projects<span className="text-neutral-600">.</span>
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl">
              A few things I’ve built and designed. Open any project to see the details and try the live demo.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-white text-neutral-950 font-semibold shadow-sm'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                }`}
              >
                {filter} {filter === 'ALL' && `(${projectsData.length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#101013] border border-neutral-800/90 hover:border-neutral-700 rounded-2xl overflow-hidden p-5 transition-all duration-300 flex flex-col justify-between group shadow-xl shadow-black/30 hover:shadow-black/60"
            >
              <div className="space-y-4">
                
                <div 
                  onClick={() => openDetails(project)}
                  className="h-44 rounded-xl bg-gradient-to-b from-neutral-900/90 to-neutral-950 border border-neutral-800/80 p-4 relative overflow-hidden flex flex-col justify-between group-hover:border-neutral-700 transition-colors cursor-pointer"
                >
                  <div 
                    className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:14px_14px]"
                    aria-hidden="true"
                  />
                  
                  <div className="flex justify-between items-center z-10 font-mono text-xs">
                    <span className="text-[11px] px-2 py-0.5 rounded bg-neutral-950/80 border border-neutral-800 text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      {project.status.toUpperCase()}
                    </span>
                    <span className="text-[11px] text-neutral-500">
                      {String(project.id).padStart(2, '0')} // FRONTEND
                    </span>
                  </div>

                  <div className="z-10 space-y-2">
                    <div className="w-2/3 h-2 rounded bg-neutral-700/50"></div>
                    <div className="w-1/2 h-2 rounded bg-neutral-800/50"></div>
                    <div className="pt-2 flex items-center gap-2">
                      <div className="px-2 py-1 rounded bg-neutral-900/90 border border-neutral-800 font-mono text-[10px] text-neutral-400 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-neutral-400" />
                        <span>{project.category}</span>
                      </div>
                      <div className="text-[10px] font-mono text-neutral-600">
                        // click for details
                      </div>
                    </div>
                  </div>

                  <div className="z-10 text-[11px] font-mono text-neutral-400 flex items-center justify-between">
                    <span className="truncate max-w-[220px] text-white font-medium">{project.title}</span>
                    <span className="text-emerald-400 group-hover:underline flex items-center gap-1">
                      <span>View details</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>

                <div>
                  <h3
                    onClick={() => openDetails(project)}
                    className="text-xl font-bold text-white tracking-tight group-hover:text-neutral-200 transition-colors cursor-pointer"
                  >
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-2 leading-relaxed font-sans">
                    {project.description || project.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>

              <div className="flex items-center justify-between pt-5 mt-5 border-t border-neutral-800/80">
                <button
                  onClick={() => openDetails(project)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-xs font-mono text-white transition-all cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-emerald-400" />
                  <span>View Details</span>
                </button>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => openLive(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white transition-colors cursor-pointer"
                    title="Open live demo"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      

      {selectedProject && (
        <ProjectDetailsPage
          project={selectedProject}
          onBack={closeDetails}
          onViewLive={openLiveFromDetails}
          isPreviewOpen={Boolean(liveProject)}
        />
      )}

      {liveProject && (
        <ProjectShowcaseModal
          project={liveProject}
          onClose={closeLive}
        />
      )}

    </section>
  );
}

export default Projects;
