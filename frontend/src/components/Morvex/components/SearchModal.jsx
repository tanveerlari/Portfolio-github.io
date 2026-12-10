import React from 'react';
import { Search, X } from 'lucide-react';
import { CATALOG_PRODUCTS, getStockState } from '../data/catalog';

export default function SearchModal({
  isOpen,
  searchQuery,
  onChangeQuery,
  onClose,
  onSelectCategory,
}) {
  if (!isOpen) return null;

  const matches = CATALOG_PRODUCTS.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.color.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className="mv-backdrop fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center pt-20 p-4"
      onClick={onClose}
    >
      <div
        className="mv-modal-panel w-full max-w-[600px] rounded-2xl border border-white/15 bg-[#121010] p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/15 pb-3">
          <Search className="w-4 h-4 text-white/60" />
          <input
            type="text"
            autoFocus
            value={searchQuery}
            onChange={(e) => onChangeQuery(e.target.value)}
            placeholder="Search coats, turtleneck, leather handbag..."
            className="w-full bg-transparent text-[14px] text-white placeholder:text-white/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2 max-h-72 overflow-y-auto">
          {matches.map((item) => {
            const stock = getStockState(item);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectCategory(item.category);
                }}
                className="flex w-full items-center justify-between rounded-xl p-2.5 text-left transition hover:bg-white/[0.05] cursor-pointer"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className={`h-11 w-11 shrink-0 rounded-lg object-cover object-top ${
                      stock.soldOut ? 'opacity-60 grayscale-[0.4]' : ''
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-[13px] text-white sm:text-[13.5px]">
                      {item.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-white/55">
                      {item.category} · {item.color}
                    </div>
                    {stock.soldOut ? (
                      <div className="mt-0.5 text-[10px] uppercase tracking-[0.1em] text-white/40">
                        Sold out
                      </div>
                    ) : stock.low ? (
                      <div className="mt-0.5 text-[10px] uppercase tracking-[0.1em] text-[#d8a06a]">
                        {stock.label}
                      </div>
                    ) : null}
                  </div>
                </div>
                <span className="ml-2 shrink-0 text-[13px] text-[#e8d9c5]">
                  ${item.price}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
