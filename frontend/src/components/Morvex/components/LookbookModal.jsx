import React from 'react';
import { ArrowRight, Sparkles, X } from 'lucide-react';
import heroModelsImg from '../assets/hero-models.jpg';
import mensCardImg from '../assets/mens-card.jpg';
import womensCardImg from '../assets/womens-card.jpg';

export default function LookbookModal({ isOpen, onClose, onShopCategory }) {
  if (!isOpen) return null;

  return (
    <div
      className="mv-backdrop fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="mv-modal-panel w-full max-w-[780px] rounded-3xl border border-white/15 bg-[#121010] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[300px] sm:h-[360px] bg-[#0a0909] flex items-end overflow-hidden">
          <img
            src={heroModelsImg}
            alt="MORVEX Autumn/Winter Editorial Campaign"
            className="w-full h-full object-cover object-center opacity-90"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,9,9,0.2) 0%, rgba(10,9,9,0.88) 100%)',
            }}
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-white/25 flex items-center justify-center text-white cursor-pointer"
            aria-label="Close campaign lookbook"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="relative z-10 p-6 sm:p-8">
            <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.26em] text-[#e8d9c5]">
              <Sparkles className="w-3.5 h-3.5" /> Editorial Film &amp; Lookbook
            </span>
            <h3 className="text-[28px] sm:text-[34px] font-light text-white mt-1">
              Elevated Essentials{' '}
              <span className="font-editorial-serif italic">
                for Modern Living
              </span>
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-white/10 bg-[#181514] p-4 flex items-center gap-4">
            <img
              src={mensCardImg}
              alt="Men's Hero Look"
              className="w-20 h-24 rounded-xl object-cover object-top shrink-0"
            />
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#cbb69b]">
                Look 01 — Him
              </p>
              <p className="text-[14px] text-white font-medium mt-0.5">
                Obsidian Wool Overcoat &amp; Flat Cap
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onShopCategory('Men');
                }}
                className="mt-2.5 text-[12px] text-[#e8d9c5] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                Shop His Look <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#181514] p-4 flex items-center gap-4">
            <img
              src={womensCardImg}
              alt="Women's Hero Look"
              className="w-20 h-24 rounded-xl object-cover object-top shrink-0"
            />
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#cbb69b]">
                Look 02 — Her
              </p>
              <p className="text-[14px] text-white font-medium mt-0.5">
                City Trench &amp; Structured Tailoring
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onShopCategory('Women');
                }}
                className="mt-2.5 text-[12px] text-[#e8d9c5] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                Shop Her Look <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
