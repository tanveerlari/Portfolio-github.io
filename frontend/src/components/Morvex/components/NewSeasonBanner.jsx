import React from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal.jsx';
import newSeasonRackImg from '../assets/new-season-rack.jpg';

export default function NewSeasonBanner({ onExploreCollection }) {
  return (
    <section className="relative z-10 pt-2 pb-10 sm:pb-12">
      <Reveal variant="up" delay={40}>
      <div className="morvex-season-banner group overflow-hidden min-h-[290px] sm:min-h-[340px] lg:min-h-[365px] flex items-center">
        {/* Background Showroom Coat Rack Image */}
        <div className="absolute inset-y-0 right-0 w-full md:w-[72%] pointer-events-none">
          <img
            src={newSeasonRackImg}
            alt="New Season Collection displayed in a warmly lit boutique with tailored pieces on racks"
            className="season-rack-mask w-full h-full object-cover object-center opacity-95 select-none transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
          />
          {/* Subtle warm dark left gradient for crisp text contrast */}
          <div
            className="absolute inset-0 md:hidden"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,14,14,0.92) 0%, rgba(16,14,14,0.65) 55%, rgba(16,14,14,0.25) 100%)',
            }}
          />
        </div>

        {/* Left Copy & CTA */}
        <div className="relative z-10 p-8 sm:p-11 lg:p-14 max-w-[400px]">
          <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.1] font-light tracking-[-0.015em] text-white">
            New Season
            <br />
            Collection
          </h2>
          <p className="mt-4 text-[13.5px] sm:text-[14.5px] leading-[1.6] text-white/70 max-w-[235px] font-light">
            Refined pieces for the modern wardrobe.
          </p>
          <button
            type="button"
            onClick={onExploreCollection}
            className="mv-sheen mv-tap group/btn mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#f7f4ef] hover:bg-white text-[#121010] px-6 py-3 text-[13px] font-medium transition-all duration-300 hover:-translate-y-0.5 shadow-lg cursor-pointer"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </button>
        </div>
      </div>
      </Reveal>
    </section>
  );
}
