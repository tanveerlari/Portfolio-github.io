import React from 'react';
import { ArrowRight } from 'lucide-react';
import heroModelsImg from '../assets/hero-models.jpg';

export default function HeroSection({ onShopNewArrivals, onWatchCollection }) {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Editorial model photography — bleeds to the right edge */}
      <div className="mv-in mv-in--photo pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[56%] md:block lg:w-[50%]" style={{ '--mv-delay': '260ms' }}>
        <img
          src={heroModelsImg}
          alt="MORVEX model in a tailored black wool overcoat"
          className="hero-photo-mask h-full w-full select-none object-contain object-right-bottom"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-7 lg:px-10">
        <div className="flex flex-col pb-0 pt-4 sm:pt-5 md:pb-16 lg:min-h-[620px] lg:justify-start lg:pb-20 xl:min-h-[660px]">
          <div className="max-w-[520px]">
            <p
              className="mv-in mb-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#7a6f64] sm:mb-3.5 sm:text-[12px]"
              style={{ '--mv-delay': '80ms' }}
            >
              Modern Essentials
            </p>

            <h1 className="font-editorial-sans text-[clamp(38px,11vw,46px)] font-bold uppercase leading-[0.94] tracking-[-0.015em] text-[#17130f] sm:text-[60px] lg:text-[72px] xl:text-[78px]">
              <span className="mv-line-mask">
                <span className="mv-line-inner" style={{ '--mv-delay': '180ms' }}>
                  Timeless
                </span>
              </span>
              <span className="mv-line-mask">
                <span className="mv-line-inner" style={{ '--mv-delay': '300ms' }}>
                  Streetwear
                </span>
              </span>
              <span className="mv-line-mask">
                <span className="mv-line-inner" style={{ '--mv-delay': '420ms' }}>
                  Collection
                </span>
              </span>
            </h1>

            <p
              className="mv-in mt-5 max-w-[330px] text-[14px] font-light leading-[1.62] text-[#5c544c] sm:mt-6 sm:text-[15px]"
              style={{ '--mv-delay': '580ms' }}
            >
              Elevated basics, refined fits, made for everyday life.
            </p>

            <div
              className="mv-in mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ '--mv-delay': '700ms' }}
            >
              <button
                type="button"
                onClick={onShopNewArrivals}
                className="mv-sheen mv-tap group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#17130f] px-7 py-3.5 text-[13px] font-medium tracking-[0.02em] text-[#f7f3ee] transition-all duration-300 hover:-translate-y-0.5 hover:bg-black hover:shadow-[0_16px_34px_-14px_rgba(23,19,15,0.75)] sm:w-auto cursor-pointer"
              >
                <span>Shop Collection</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onWatchCollection}
                className="mv-tap inline-flex w-full items-center justify-center rounded-full border border-[#17130f]/30 px-7 py-3.5 text-[13px] font-medium tracking-[0.02em] text-[#17130f] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#17130f]/60 hover:bg-[#17130f]/[0.04] sm:w-auto cursor-pointer"
              >
                Explore Looks
              </button>
            </div>
          </div>

          {/* Mobile / tablet photography */}
          <div
            className="mv-in mv-in--photo relative -mx-4 mt-6 aspect-[3/4] w-[calc(100%+2rem)] sm:-mx-7 sm:mt-7 sm:aspect-auto sm:h-[520px] sm:w-[calc(100%+3.5rem)] md:hidden"
            style={{ '--mv-delay': '340ms' }}
          >
            <img
              src={heroModelsImg}
              alt="MORVEX model in a tailored black wool overcoat"
              className="hero-photo-mask-mobile h-full w-full select-none object-cover object-top sm:object-contain sm:object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
