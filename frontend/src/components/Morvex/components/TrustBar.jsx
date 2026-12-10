import React from 'react';
import { PackageCheck, Star, Truck } from 'lucide-react';
import Reveal from './Reveal.jsx';

function LaurelIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 23c-4.5-1.5-8-5.5-8-10.5 0-2.7.9-5.1 2.4-7" />
      <path d="M14 23c4.5-1.5 8-5.5 8-10.5 0-2.7-.9-5.1-2.4-7" />
      <path d="M8.5 18.5c-1.8-.3-3.1-1.5-3.3-3.2 1.7-.2 3.1.8 3.6 2.3" />
      <path d="M6.8 13.4c-1.6-.6-2.5-2-2.2-3.7 1.7.2 2.9 1.4 3 3" />
      <path d="M8.5 8.5c-1.3-.9-1.7-2.5-.9-4 1.5.5 2.4 1.9 2.1 3.4" />
      <path d="M19.5 18.5c1.8-.3 3.1-1.5 3.3-3.2-1.7-.2-3.1.8-3.6 2.3" />
      <path d="M21.2 13.4c1.6-.6 2.5-2 2.2-3.7-1.7.2-2.9 1.4-3 3" />
      <path d="M19.5 8.5c1.3-.9 1.7-2.5.9-4-1.5.5-2.4 1.9-2.1 3.4" />
    </svg>
  );
}

export default function TrustBar() {
  return (
    <section className="relative z-10 py-6 sm:py-7">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 items-center">
        <Reveal variant="up" delay={0}>
        <div className="pillar-divider flex items-center justify-center gap-3.5 px-3">
          <LaurelIcon className="w-7 h-7 text-white/85 shrink-0" />
          <div>
            <div className="text-[17px] sm:text-[19px] font-normal text-white leading-tight">
              10K+
            </div>
            <div className="text-[11px] text-white/60 font-light mt-0.5">
              Happy Customers
            </div>
          </div>
        </div>
        </Reveal>

        <Reveal variant="up" delay={70}>
        <div className="pillar-divider flex items-center justify-center gap-3.5 px-3">
          <Star className="w-6 h-6 text-white/85 stroke-[1.35] shrink-0" />
          <div>
            <div className="text-[17px] sm:text-[19px] font-normal text-white leading-tight">
              4.9/5
            </div>
            <div className="text-[11px] text-white/60 font-light mt-0.5">
              Customer Rating
            </div>
          </div>
        </div>
        </Reveal>

        <Reveal variant="up" delay={140}>
        <div className="pillar-divider flex items-center justify-center gap-3.5 px-3">
          <Truck className="w-6 h-6 text-white/85 stroke-[1.35] shrink-0" />
          <div>
            <div className="text-[16px] sm:text-[18px] font-normal text-white leading-tight">
              Free Shipping
            </div>
            <div className="text-[11px] text-white/60 font-light mt-0.5">
              On Orders Over $100
            </div>
          </div>
        </div>
        </Reveal>

        <Reveal variant="up" delay={210}>
        <div className="pillar-divider flex items-center justify-center gap-3.5 px-3">
          <PackageCheck className="w-6 h-6 text-white/85 stroke-[1.35] shrink-0" />
          <div>
            <div className="text-[16px] sm:text-[18px] font-normal text-white leading-tight">
              Easy Returns
            </div>
            <div className="text-[11px] text-white/60 font-light mt-0.5">
              Within 30 Days
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
