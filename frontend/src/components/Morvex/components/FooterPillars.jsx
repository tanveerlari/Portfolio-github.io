import React from 'react';
import {
  Infinity as InfinityIcon,
  Layers,
  Leaf,
  ShieldCheck,
} from 'lucide-react';
import Reveal from './Reveal.jsx';

export default function FooterPillars() {
  return (
    <footer className="relative z-10 pb-12 pt-4">
      {/* Subtle Curved Champagne Top Divider */}
      <Reveal variant="fade" duration={1200}>
      <svg
        viewBox="0 0 1200 50"
        fill="none"
        className="w-full h-7 mb-5 pointer-events-none champagne-arc-glow opacity-75"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="footerArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e8d8c3" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#f5e9d7" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#e8d8c3" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M 20 44 Q 600 -10 1180 44"
          stroke="url(#footerArc)"
          strokeWidth="1.25"
          fill="none"
        />
      </svg>
      </Reveal>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4 text-center">
        <Reveal variant="up" delay={0}>
        <div className="pillar-divider flex flex-col items-center px-3">
          <Leaf className="w-6 h-6 text-white/85 stroke-[1.35] mb-3" />
          <div className="text-[13.5px] text-white/90 font-light leading-snug">
            Premium
            <br />
            Materials
          </div>
        </div>
        </Reveal>

        <Reveal variant="up" delay={80}>
        <div className="pillar-divider flex flex-col items-center px-3">
          <Layers className="w-6 h-6 text-white/85 stroke-[1.35] mb-3" />
          <div className="text-[13.5px] text-white/90 font-light leading-snug">
            Modern
            <br />
            Craftsmanship
          </div>
        </div>
        </Reveal>

        <Reveal variant="up" delay={160}>
        <div className="pillar-divider flex flex-col items-center px-3">
          <InfinityIcon className="w-6 h-6 text-white/85 stroke-[1.35] mb-3" />
          <div className="text-[13.5px] text-white/90 font-light leading-snug">
            Timeless
            <br />
            Design
          </div>
        </div>
        </Reveal>

        <Reveal variant="up" delay={240}>
        <div className="pillar-divider flex flex-col items-center px-3">
          <ShieldCheck className="w-6 h-6 text-white/85 stroke-[1.35] mb-3" />
          <div className="text-[13.5px] text-white/90 font-light leading-snug">
            Sustainable
            <br />
            Fashion
          </div>
        </div>
        </Reveal>
      </div>
    </footer>
  );
}
