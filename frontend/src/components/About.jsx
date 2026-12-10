import { useState, useEffect } from 'react';
import { Code2, Brain, Compass, Sparkles, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

function About() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: "01",
      title: "Component Systems",
      phase: "ARCHITECTURE",
      desc: "Modular React architectures with zero runtime bloat & clean reusability.",
      icon: Code2
    },
    {
      num: "02",
      title: "Analytical Foundation",
      phase: "LOGIC & RIGOR",
      desc: "Mathematical reasoning & systems thinking applied to structured software.",
      icon: Brain
    },
    {
      num: "03",
      title: "Production Mindset",
      phase: "EXECUTION",
      desc: "Building reliable platforms like Dar Al Rehan and multi-tool web engines.",
      icon: Compass
    },
    {
      num: "04",
      title: "Continuous Evolution",
      phase: "GROWTH",
      desc: "Constantly mastering modern web standards, UI/UX, and backend paradigms.",
      icon: Sparkles
    }
  ];

  // Guaranteed continuous auto-animation loop (every 2 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <section 
      id="about" 
      aria-label="About Tanveer Lari"
      className="py-16 sm:py-24 border-t border-neutral-900 relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        
        {/* Section Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-400 font-mono text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>01 // ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Engineering with Intent<span className="text-neutral-600">.</span>
          </h2>
        </div>

        {/* Narrative Biography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed font-sans">
            <p>
              I am a developer based in Mumbai with a deep curiosity for how digital systems function under the hood. Currently working at <strong className="text-white font-medium">Kaizennic</strong> on UI/UX and backend architectures, my journey combines an academic background in Science and Mathematics with modern full-stack web engineering.
            </p>

            <p className="text-neutral-400">
              Before specializing in frontend frameworks like <strong className="text-white font-medium">React.js</strong> and <strong className="text-white font-medium">Tailwind CSS</strong>, I cultivated algorithmic discipline through systems programming in <span className="font-mono text-xs px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-200">C</span>, <span className="font-mono text-xs px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-200">C++</span>, and <span className="font-mono text-xs px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-200">Java</span>. This grounding allows me to think about performance, state structures, and maintainability rather than just superficial aesthetics.
            </p>

            <p className="text-neutral-400">
              Teaching mathematics at <strong className="text-neutral-200">Excellent Classes</strong> honed my ability to dissect complicated ideas into intuitive, structured pieces—a skill I rely on every day when planning component trees and debugging state logic.
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="p-5 rounded-2xl bg-[#0e0e11] border border-neutral-800/80 space-y-2">
              <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider block font-semibold">
                // CORE PHILOSOPHY
              </span>
              <p className="text-xs sm:text-sm text-neutral-300 italic font-sans leading-relaxed">
                "Keep interfaces quiet and purposeful. Let performance and clear code speak first."
              </p>
              <div className="pt-2 text-[10px] font-mono text-neutral-500">
                — Tanveer Lari • Kaizennic
              </div>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 4 BOXES IN ONE SINGLE HORIZONTAL LINE WITH AUTO-GLOW */}
        {/* ======================================================== */}
        <div className="space-y-4 pt-4">
          
          <div className="flex items-center justify-between text-xs font-mono text-neutral-400 px-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="text-white font-semibold">ENGINEERING WORKFLOW PIPELINE</span>
            </div>
            <span className="text-emerald-400 text-[11px]">
              Active Step: 0{activeStep + 1} // {steps[activeStep].title}
            </span>
          </div>

          {/* Single Row (All 4 in One Line) */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;

              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`p-5 rounded-2xl transition-all duration-500 flex flex-col justify-between space-y-4 relative overflow-hidden cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-b from-emerald-950/40 via-[#141418] to-[#101014] border-2 border-emerald-400 shadow-[0_0_30px_rgba(52,211,153,0.22)] scale-[1.03] -translate-y-1'
                      : 'bg-[#101013] border border-neutral-800/80 hover:border-neutral-700 opacity-60 hover:opacity-90'
                  }`}
                >
                  {/* Top Header of Card */}
                  <div className="flex items-center justify-between">
                    <div className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-emerald-950 border-emerald-400 text-emerald-300 shadow-sm'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-500'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex items-center gap-1.5 font-mono">
                      <span className={`text-xs px-2 py-0.5 rounded font-bold transition-colors ${
                        isActive
                          ? 'bg-emerald-400 text-black shadow-sm'
                          : 'bg-neutral-900 text-neutral-500 border border-neutral-800'
                      }`}>
                        {step.num}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="space-y-1.5">
                    <div className={`text-[10px] font-mono tracking-wider transition-colors ${
                      isActive ? 'text-emerald-400 font-semibold' : 'text-neutral-600'
                    }`}>
                      // {step.phase}
                    </div>

                    <h3 className={`text-sm font-bold tracking-tight transition-colors ${
                      isActive ? 'text-white' : 'text-neutral-300'
                    }`}>
                      {step.title}
                    </h3>

                    <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                      {step.desc}
                    </p>
                  </div>

                  {/* Bottom Active Glow Bar */}
                  <div className="pt-2">
                    <div className={`h-1 w-full rounded-full transition-all duration-500 ${
                      isActive 
                        ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]' 
                        : 'bg-neutral-800'
                    }`} />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
