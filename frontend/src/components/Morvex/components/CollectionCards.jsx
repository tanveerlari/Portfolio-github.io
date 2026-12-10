import React from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal.jsx';
import mensCardImg from '../assets/mens-card.jpg';
import womensCardImg from '../assets/womens-card.jpg';
import accessoriesCardImg from '../assets/accessories-card.jpg';

export default function CollectionCards({ onSelectCategory }) {
  return (
    <section className="relative z-10 py-4 sm:py-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {/* Men's Collection Card */}
        <Reveal variant="up" delay={0}>
        <button
          type="button"
          onClick={() => onSelectCategory('Men')}
          className="morvex-card h-[195px] sm:h-[215px] overflow-hidden cursor-pointer group flex items-center text-left"
        >
          <div className="relative z-10 pl-6 sm:pl-7 pr-4 py-6 flex flex-col justify-between h-full">
            <h2 className="font-editorial-serif text-[23px] sm:text-[25px] leading-[1.15] font-normal text-[#f5efe8] mt-3">
              Men&apos;s
              <br />
              Collection
            </h2>
            <span className="w-9 h-9 rounded-full border border-white/35 group-hover:border-[#e8d9c5] group-hover:bg-white/10 flex items-center justify-center transition-all mb-2">
              <ArrowRight className="w-4 h-4 text-white/90 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
          <img
            src={mensCardImg}
            alt="Men's Collection featuring a model in a black coat, flat cap and glasses beside a wooden door"
            className="card-photo-mask absolute right-0 bottom-0 h-full w-auto max-w-[66%] object-contain object-right-bottom transition-transform duration-500 group-hover:scale-[1.04] select-none"
          />
        </button>
        </Reveal>

        {/* Women's Collection Card */}
        <Reveal variant="up" delay={90}>
        <button
          type="button"
          onClick={() => onSelectCategory('Women')}
          className="morvex-card h-[195px] sm:h-[215px] overflow-hidden cursor-pointer group flex items-center text-left"
        >
          <div className="relative z-10 pl-6 sm:pl-7 pr-4 py-6 flex flex-col justify-between h-full">
            <h2 className="font-editorial-serif text-[23px] sm:text-[25px] leading-[1.15] font-normal text-[#f5efe8] mt-3">
              Women&apos;s
              <br />
              Collection
            </h2>
            <span className="w-9 h-9 rounded-full border border-white/35 group-hover:border-[#e8d9c5] group-hover:bg-white/10 flex items-center justify-center transition-all mb-2">
              <ArrowRight className="w-4 h-4 text-white/90 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
          <img
            src={womensCardImg}
            alt="Women's Collection featuring a model in a tailored trench coat on a city street"
            className="card-photo-mask absolute right-0 bottom-0 h-full w-auto max-w-[66%] object-contain object-right-bottom transition-transform duration-500 group-hover:scale-[1.04] select-none"
          />
        </button>
        </Reveal>

        {/* Accessories Card */}
        <Reveal variant="up" delay={180}>
        <button
          type="button"
          onClick={() => onSelectCategory('Accessories')}
          className="morvex-card h-[195px] sm:h-[215px] overflow-hidden cursor-pointer group flex items-center text-left"
        >
          <div className="relative z-10 pl-6 sm:pl-7 pr-4 py-6 flex flex-col justify-between h-full">
            <h2 className="font-editorial-serif text-[23px] sm:text-[25px] leading-[1.15] font-normal text-[#f5efe8] mt-5">
              Accessories
            </h2>
            <span className="w-9 h-9 rounded-full border border-white/35 group-hover:border-[#e8d9c5] group-hover:bg-white/10 flex items-center justify-center transition-all mb-2">
              <ArrowRight className="w-4 h-4 text-white/90 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
          <img
            src={accessoriesCardImg}
            alt="Accessories featuring silver-framed eyeglasses beside a brown leather wallet"
            className="card-photo-mask absolute right-0 bottom-0 h-full w-auto max-w-[66%] object-contain object-right-bottom transition-transform duration-500 group-hover:scale-[1.04] select-none"
          />
        </button>
        </Reveal>
      </div>
    </section>
  );
}
