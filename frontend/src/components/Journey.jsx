import { Calendar, GraduationCap, Briefcase, Award, Sparkles, Building2 } from 'lucide-react';
import { journeyData } from '../data/portfolioData';

function Journey() {
  const getIcon = (tag) => {
    switch (tag) {
      case 'CURRENT ROLE':
        return Building2;
      case 'TEACHING':
        return Briefcase;
      case 'EDUCATION':
        return GraduationCap;
      default:
        return Award;
    }
  };

  return (
    <section 
      id="journey" 
      aria-label="Experience & Journey Timeline"
      className="py-16 sm:py-24 border-t border-neutral-900 relative"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header (Inspired by Reference Screenshot 2) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-400 font-mono text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>04 // RECENT LOGS & MILESTONES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              The Journey<span className="text-neutral-600">.</span>
            </h2>
          </div>
          <span className="text-xs font-mono text-neutral-500">
            Education • Teaching • Engineering
          </span>
        </div>

        {/* Minimalist Editorial Timeline (Reference Screenshot 2 style) */}
        <div className="relative border-l border-neutral-800/90 ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-10">
          {journeyData.map((item, idx) => {
            const Icon = getIcon(item.tag);
            const isCurrent = item.tag === 'CURRENT ROLE';

            return (
              <div 
                key={item.title}
                className="relative group"
              >
                {/* Timeline Connected Dot */}
                <div 
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                    isCurrent 
                      ? 'bg-emerald-400 border-emerald-400 ring-4 ring-emerald-950 shadow-md shadow-emerald-500/20' 
                      : 'bg-neutral-900 border-neutral-600 group-hover:border-white'
                  }`}
                  aria-hidden="true"
                >
                  {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-black"></span>}
                </div>

                {/* Card Container */}
                <div className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 space-y-3 group-hover:shadow-lg group-hover:shadow-black/40 ${
                  isCurrent 
                    ? 'bg-[#121216] border-neutral-700/80 shadow-md shadow-black/40' 
                    : 'bg-[#101013] border-neutral-800/80 hover:border-neutral-700'
                }`}>
                  
                  {/* Top Category Badge & Period */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded border text-[11px] font-semibold flex items-center gap-1.5 ${
                        isCurrent 
                          ? 'bg-emerald-950/80 border-emerald-800/80 text-emerald-300' 
                          : 'bg-neutral-900 border-neutral-800 text-neutral-300'
                      }`}>
                        <Icon className="w-3 h-3 text-current" />
                        <span>{item.tag}</span>
                      </span>
                      {item.institution && (
                        <span className="text-white font-medium text-xs font-sans">
                          {item.institution}
                        </span>
                      )}
                    </div>
                    <span className={`font-mono text-xs ${isCurrent ? 'text-emerald-400 font-semibold' : 'text-neutral-500'}`}>
                      {item.period}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-neutral-100 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 mt-2 leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Journey;
