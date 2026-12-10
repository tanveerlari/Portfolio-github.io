import { Code, Terminal, Cpu, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

function Skills() {
  const categoryIcons = {
    "Frontend & Web": Code,
    "Programming Languages": Terminal,
    "Professional & Soft Skills": Cpu
  };

  return (
    <section 
      id="skills" 
      aria-label="Technical Skills"
      className="py-16 sm:py-24 border-t border-neutral-900 relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-400 font-mono text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>02 // SKILLS & CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Technical Arsenal<span className="text-neutral-600">.</span>
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl">
            A balanced foundation spanning modern web component architectures, imperative systems programming, and analytical problem-solving.
          </p>
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillsData.map((group, idx) => {
            const Icon = categoryIcons[group.category] || Layers;

            return (
              <div 
                key={group.category}
                className="bg-[#101013] border border-neutral-800/90 hover:border-neutral-700 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group shadow-lg shadow-black/20"
              >
                <div className="space-y-5">
                  {/* Category Header */}
                  <div className="flex items-center justify-between border-b border-neutral-800/80 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white tracking-tight">
                          {group.category}
                        </h3>
                        <span className="text-[11px] font-mono text-neutral-500">
                          {group.skills.length} competencies
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-neutral-600">0{idx + 1}</span>
                  </div>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono px-3 py-1.5 rounded-lg bg-neutral-900/80 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Subtext info */}
                <div className="pt-6 mt-4 border-t border-neutral-800/60 flex items-center gap-2 text-[11px] font-mono text-neutral-500">
                  <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Practical hands-on proficiency</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Editorial Callout Strip */}
        <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-neutral-950 via-[#101013] to-neutral-950 border border-neutral-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <div>
              <span className="text-xs font-mono text-white font-medium block">
                CURRENT FOCUS // EXPANSION
              </span>
              <p className="text-xs text-neutral-400">
                Deepening mastery in full-stack architecture, backend microservices, and AI integrations.
              </p>
            </div>
          </div>

          <a 
            href="#projects" 
            className="text-xs font-mono text-neutral-300 hover:text-white hover:underline flex items-center gap-1 self-end sm:self-auto"
          >
            <span>See practical implementations</span>
            <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Skills;

