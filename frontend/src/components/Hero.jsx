import { ArrowRight, Terminal, Sparkles, MapPin, Code2, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

function Hero() {
  return (
    <section 
      id="hero"
      aria-label="Introduction Hero" 
      className="relative pt-12 sm:pt-20 pb-16 overflow-hidden"
    >
      {/* Subtle ambient noise / starfield radial background */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 opacity-25 pointer-events-none select-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-700 via-neutral-900 to-transparent blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            
            {/* Category / Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900/90 border border-neutral-800 text-xs font-mono text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Frontend & Software Developer</span>
            </div>

            {/* Bold Editorial Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
                {personalInfo.name}<span className="text-neutral-600">.</span>
              </h1>
              
              <p className="text-xl sm:text-2xl font-medium text-neutral-300 tracking-tight">
                Frontend. Logic. <span className="text-white font-semibold">Systems.</span>
              </p>
            </div>

            {/* Bio Description */}
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-xl">
              {personalInfo.tagline} Focused on crafting clean user interfaces, modern JavaScript architectures, and high-performance interactive digital products.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-neutral-950 font-medium text-sm hover:bg-neutral-200 transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 font-medium text-sm hover:bg-neutral-800 hover:text-white hover:border-neutral-700 transition-all active:scale-95 cursor-pointer"
              >
                <span>Get in Touch</span>
              </a>
            </div>

            {/* Quick Micro Details */}
            <div className="pt-4 border-t border-neutral-900 flex flex-wrap items-center gap-5 text-xs font-mono text-neutral-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                <span>Mumbai, IN</span>
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-neutral-400" />
                <span>React • JS • Tailwind</span>
              </span>
            </div>

          </div>

          {/* Right Column: Editorial Profile Card (Inspired by Reference Screenshot 1) */}
          <div className="lg:col-span-5">
            <div className="bg-[#101013] border border-neutral-800/90 rounded-2xl p-5 relative overflow-hidden group hover:border-neutral-700 transition-all duration-300 shadow-xl shadow-black/40">
              
              {/* Card Header Video */}
              <div className="w-full h-48 rounded-xl bg-black border border-neutral-800/80 relative overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}og-image.png`}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <video
                  className="absolute inset-0 w-full h-full object-cover"
                  src={`${import.meta.env.BASE_URL}videos/portfolio-reel-4k.mp4`}
                  poster={`${import.meta.env.BASE_URL}og-image.png`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" aria-hidden="true" />

                {/* Top Badge Indicators */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10 font-mono text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-neutral-950/85 border border-neutral-800 text-neutral-300 flex items-center gap-1.5 backdrop-blur-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    BUILDING
                  </span>
                  <span className="px-2 py-0.5 rounded bg-neutral-950/85 border border-neutral-800 text-neutral-400 backdrop-blur-sm">
                    MUMBAI // 2026
                  </span>
                </div>

                {/* Card Profile Identity */}
                <div className="absolute left-4 right-4 bottom-4 z-10 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-neutral-900/75 border border-neutral-700/80 flex items-center justify-center font-bold text-white text-base font-mono shadow-inner backdrop-blur-sm">
                    TL
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Tanveer Lari</h3>
                    <p className="text-xs text-neutral-300 font-mono">@{personalInfo.handle || 'tanveerlari'}</p>
                  </div>
                </div>
              </div>

              {/* Editorial Card Description */}
              <div className="mt-4 space-y-3">
                <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                  "I seek opportunities where I can utilize my programming skills in React, JavaScript, and software development for high-impact success."
                </p>

                {/* Quick Info Grid */}
                <div className="pt-3 border-t border-neutral-800/60 grid grid-cols-2 gap-2 text-xs font-mono">
                  <div>
                    <span className="text-neutral-500 block text-[10px]">CORE STACK</span>
                    <span className="text-neutral-300">React • JS • Tailwind</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[10px]">EDUCATION</span>
                    <span className="text-neutral-300">H.S.C Science</span>
                  </div>
                </div>

                {/* Direct Action Link */}
                <div className="pt-2 flex justify-between items-center">
                  <a 
                    href="#about"
                    className="text-xs font-mono text-neutral-400 hover:text-white inline-flex items-center gap-1 transition-colors group-hover:translate-x-0.5 duration-200"
                  >
                    <span>More about me</span>
                    <span>→</span>
                  </a>

                  <a
                    href="https://github.com/tanveerlari"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-neutral-500 hover:text-neutral-300"
                  >
                    github ↗
                  </a>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Bottom Horizontal Tech Banner (Inspired by Reference Screenshot 1 bottom strip) */}
        <div className="mt-16 pt-5 border-t border-neutral-900 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-neutral-500 select-none">
          <span className="hover:text-neutral-300 transition-colors">+ FRONTEND ARCHITECTURE</span>
          <span className="hover:text-neutral-300 transition-colors">+ REACT.JS ECOSYSTEM</span>
          <span className="hover:text-neutral-300 transition-colors">+ JAVASCRIPT / C / C++</span>
          <span className="hover:text-neutral-300 transition-colors">+ RESPONSIVE INTERFACES</span>
        </div>

      </div>
    </section>
  );
}

export default Hero;

