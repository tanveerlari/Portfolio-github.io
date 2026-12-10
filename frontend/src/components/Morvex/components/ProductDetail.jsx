import React, { useEffect } from 'react';
import {
  ArrowRight,
  RotateCcw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import { getStockState, isSizeSoldOut } from '../data/catalog.js';

export default function ProductDetail({
  product,
  chosenSize,
  onSelectSize,
  onAddToCart,
  onClose,
}) {
  useEffect(() => {
    if (!product) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const stock = getStockState(product);
  const size =
    chosenSize ||
    product.sizes.find((s) => !isSizeSoldOut(product, s)) ||
    product.sizes[0];
  const sizeOut = isSizeSoldOut(product, size);
  const blocked = stock.soldOut || sizeOut;

  return (
    <div
      className="mv-backdrop fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="mv-detail-panel relative max-h-[94dvh] w-full max-w-[980px] overflow-y-auto rounded-t-2xl bg-[#f7f3ee] pb-[env(safe-area-inset-bottom)] text-[#17130f] shadow-2xl sm:max-h-[92vh] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#17130f]/15 bg-[#f7f3ee]/90 text-[#17130f]/75 backdrop-blur transition-colors hover:text-[#17130f] sm:right-4 sm:top-4 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="relative min-h-[340px] overflow-hidden bg-[#e9e1d8] sm:min-h-[380px] md:min-h-[620px]">
            <img
              src={product.image}
              alt={product.name}
              decoding="async"
              className="h-full w-full select-none object-cover object-top md:absolute md:inset-0"
            />
            {product.tag && (
              <span
                className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] ${
                  product.tag === 'Sale'
                    ? 'bg-[#b23b2e] text-white'
                    : 'bg-[#f7f3ee]/90 text-[#17130f]'
                }`}
              >
                {product.tag}
              </span>
            )}
            {stock.soldOut && (
              <span className="absolute inset-0 flex items-center justify-center bg-[#f7f3ee]/35">
                <span className="rounded-full bg-[#17130f]/90 px-5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#f7f3ee] backdrop-blur-sm">
                  Sold Out
                </span>
              </span>
            )}
          </div>

          {/* Info */}
          <div className="p-5 sm:p-8 md:p-9">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.28em] text-[#7a6f64]">
              {product.category} · MORVEX ATELIER
            </p>

            <h2 className="mt-3 font-editorial-sans text-[23px] font-semibold leading-[1.15] tracking-[-0.01em] sm:text-[28px]">
              {product.name}
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="text-[20px] font-medium">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-[14px] text-[#8b8075] line-through">
                    ${product.originalPrice}
                  </span>
                  <span className="rounded-full bg-[#b23b2e]/10 px-2.5 py-0.5 text-[10.5px] font-medium uppercase tracking-wide text-[#b23b2e]">
                    Save ${product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            {/* Stock state */}
            <div className="mt-3">
              {stock.soldOut ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#17130f]/[0.06] px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#5c544c]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#17130f]/40" />
                  Sold Out — join the waitlist
                </span>
              ) : stock.low ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#b5652e]/10 px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#b5652e]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#b5652e]" />
                  {stock.label} — order soon
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3f6b45]/10 px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#3f6b45]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3f6b45]" />
                  In stock · ready to ship
                </span>
              )}
            </div>

            <p className="mt-5 text-[13.5px] font-light leading-[1.7] text-[#5c544c]">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-2 text-[12.5px] text-[#5c544c]">
              <span className="text-[#8b8075]">Colour —</span>
              <span className="font-medium text-[#17130f]">
                {product.color}
              </span>
            </div>

            {/* Sizes */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#7a6f64]">
                  Select Size
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#8b8075]">
                  <Ruler className="h-3.5 w-3.5" /> Size guide
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => {
                  const szOut = isSizeSoldOut(product, sz);
                  const selected = size === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      disabled={szOut || stock.soldOut}
                      onClick={() => onSelectSize(product.id, sz)}
                      className={`mv-tap min-w-[46px] rounded-md border px-3 py-2 text-[12px] transition-colors ${
                        szOut || stock.soldOut
                          ? 'cursor-not-allowed border-[#17130f]/10 text-[#17130f]/25 line-through'
                          : selected
                            ? 'cursor-pointer border-[#17130f] bg-[#17130f] text-[#f7f3ee]'
                            : 'cursor-pointer border-[#17130f]/20 text-[#17130f]/75 hover:border-[#17130f]/60'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add to bag */}
            <button
              type="button"
              disabled={blocked}
              onClick={() => onAddToCart(product)}
              className={`mv-tap mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[13px] font-medium tracking-[0.02em] transition-colors ${
                blocked
                  ? 'cursor-not-allowed bg-[#17130f]/10 text-[#17130f]/40'
                  : 'mv-sheen cursor-pointer bg-[#17130f] text-[#f7f3ee] hover:bg-black'
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>
                {stock.soldOut
                  ? 'Sold Out'
                  : sizeOut
                    ? `Size ${size} Sold Out`
                    : `Add to Bag — Size ${size}`}
              </span>
            </button>

            {/* Trust row */}
            <div className="mt-5 grid grid-cols-3 gap-2 border-y border-[#17130f]/10 py-4 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#17130f]/70" />
                <span className="text-[10px] leading-tight text-[#8b8075]">
                  Free shipping over $100
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <RotateCcw className="h-4 w-4 text-[#17130f]/70" />
                <span className="text-[10px] leading-tight text-[#8b8075]">
                  30-day easy returns
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#17130f]/70" />
                <span className="text-[10px] leading-tight text-[#8b8075]">
                  Lifetime tailoring care
                </span>
              </div>
            </div>

            {/* Specs */}
            <div className="mt-5 divide-y divide-[#17130f]/10">
              {[
                { label: 'Fit', value: product.specs?.fit },
                { label: 'Composition', value: product.specs?.material },
                { label: 'Care', value: product.specs?.care },
              ]
                .filter((row) => row.value)
                .map((row) => (
                  <details key={row.label} className="group py-3" open={row.label === 'Fit'}>
                    <summary className="flex cursor-pointer list-none items-center justify-between text-[12.5px] font-medium text-[#17130f]">
                      {row.label}
                      <span className="text-[#8b8075] transition-transform group-open:rotate-90">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </summary>
                    <p className="mt-2 text-[12.5px] font-light leading-relaxed text-[#5c544c]">
                      {row.value}
                    </p>
                  </details>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
