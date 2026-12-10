import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  COLLECTION_META,
  FILTER_TABS,
  getStockState,
  isSizeSoldOut,
} from '../data/catalog';
import Reveal from './Reveal.jsx';

const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'name', label: 'Name: A–Z' },
];

export default function CollectionPage({
  collectionName,
  products,
  totalBagCount,
  selectedSizes,
  onChangeCollection,
  onSelectSize,
  onAddToCart,
  onOpenProduct,
  onOpenCart,
  onOpenSearch,
  onBack,
}) {
  const [sort, setSort] = useState('featured');
  const [closing, setClosing] = useState(false);
  const meta = COLLECTION_META[collectionName] || COLLECTION_META.All;
  const closeTimer = useRef(null);
  const closingRef = useRef(false);
  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;

  const requestClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    closeTimer.current = window.setTimeout(() => onBackRef.current(), 260);
  };
  const requestCloseRef = useRef(requestClose);
  requestCloseRef.current = requestClose;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') requestCloseRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sortedProducts = useMemo(() => {
    const list = [...products];
    switch (sort) {
      case 'price-asc':
        return list.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return list.sort((a, b) => b.price - a.price);
      case 'name':
        return list.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return list;
    }
  }, [products, sort]);

  return (
    <div className={`${closing ? 'mv-page-exit' : 'mv-page-enter'} fixed inset-0 z-40 overflow-y-auto bg-[#f7f3ee] text-[#17130f]`}>
      {/* Sticky Top Bar */}
      <div className="sticky top-0 z-30 border-b border-[#17130f]/10 bg-[#f7f3ee]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-4 sm:px-7 lg:px-10">
          <button
            type="button"
            onClick={requestClose}
            className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#17130f]/80 transition-colors hover:text-black cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back to store</span>
            <span className="sm:hidden">Back</span>
          </button>

          <span className="select-none text-[17px] font-light tracking-[0.28em] sm:text-[19px]">
            MORVEX
          </span>

          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              aria-label="Search catalog"
              onClick={onOpenSearch}
              className="text-[#17130f]/80 transition-colors hover:text-black cursor-pointer"
            >
              <Search className="h-[18px] w-[18px] stroke-[1.5]" />
            </button>
            <button
              type="button"
              aria-label="Shopping bag"
              onClick={onOpenCart}
              className="relative text-[#17130f]/80 transition-colors hover:text-black cursor-pointer"
            >
              <ShoppingBag className="h-[18px] w-[18px] stroke-[1.5]" />
              <span className="absolute -right-2 -top-1.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#17130f] px-1 text-[10px] font-semibold leading-none text-[#f7f3ee]">
                {totalBagCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Collection Header */}
      <header className="mx-auto max-w-[1160px] px-4 pb-7 pt-9 sm:px-7 sm:pb-8 sm:pt-14 lg:px-10">
        <p className="mv-in text-[10.5px] font-medium uppercase tracking-[0.3em] text-[#7a6f64] sm:text-[11px]" style={{ '--mv-delay': '80ms' }}>
          {meta.kicker}
        </p>
        <h1
          className="mv-in mt-3 max-w-[760px] font-editorial-sans text-[33px] font-bold uppercase leading-[0.98] tracking-[-0.015em] sm:mt-4 sm:text-[54px] lg:text-[64px]"
          style={{ '--mv-delay': '160ms' }}
        >
          {meta.title}
        </h1>
        <p
          className="mv-in mt-4 max-w-[540px] text-[13.5px] font-light leading-[1.65] text-[#5c544c] sm:mt-5 sm:text-[15px]"
          style={{ '--mv-delay': '250ms' }}
        >
          {meta.blurb}
        </p>
        <p
          className="mv-in mt-5 text-[11.5px] uppercase tracking-[0.18em] text-[#8b8075] sm:mt-6 sm:text-[12px]"
          style={{ '--mv-delay': '330ms' }}
        >
          {products.length} {products.length === 1 ? 'piece' : 'pieces'}
          {products.some((p) => getStockState(p).soldOut) && (
            <span className="ml-2 text-[#b5652e]">
              · {products.filter((p) => getStockState(p).soldOut).length} sold
              out
            </span>
          )}
        </p>
        {collectionName === 'Sale' && (
          <p
            className="mv-in mt-2 text-[11px] uppercase tracking-[0.14em] text-[#b5652e]"
            style={{ '--mv-delay': '400ms' }}
          >
            Final sale · limited stock · no restocks
          </p>
        )}
      </header>

      {/* Filters + Sort */}
      <div className="mv-in mv-in--fade sticky top-16 z-20 border-y border-[#17130f]/10 bg-[#f7f3ee]/95 backdrop-blur-md" style={{ '--mv-delay': '220ms' }}>
        <div className="mx-auto flex max-w-[1160px] items-center gap-3 px-4 py-2.5 sm:gap-4 sm:px-7 sm:py-3 lg:px-10">
          <div className="mv-no-scrollbar -mx-4 flex flex-1 items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {FILTER_TABS.map((tab) => {
              const isActive = collectionName === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onChangeCollection(tab)}
                  className={`mv-tap shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[11.5px] transition-colors cursor-pointer sm:px-4 sm:text-[12px] ${
                    isActive
                      ? 'border-[#17130f] bg-[#17130f] text-[#f7f3ee]'
                      : 'border-[#17130f]/20 text-[#17130f]/75 hover:border-[#17130f]/50 hover:text-[#17130f]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 border-l border-[#17130f]/10 pl-3">
            <ArrowUpDown className="hidden h-3.5 w-3.5 text-[#8b8075] sm:block" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort pieces"
              className="max-w-[92px] cursor-pointer appearance-none bg-transparent pr-1 text-[11.5px] text-[#17130f]/80 focus:outline-none sm:max-w-none sm:text-[12px]"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <main className="mx-auto max-w-[1160px] px-4 pb-20 pt-10 sm:px-7 lg:px-10">
        {sortedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-[15px] text-[#5c544c]">
              No pieces in this edit yet.
            </p>
            <button
              type="button"
              onClick={() => onChangeCollection('New In')}
              className="mt-4 rounded-full bg-[#17130f] px-6 py-2.5 text-[12.5px] font-medium text-[#f7f3ee] cursor-pointer"
            >
              Browse New In
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
            {sortedProducts.map((product, index) => {
              const stock = getStockState(product);
              const chosenSize =
                selectedSizes[product.id] ||
                product.sizes.find((s) => !isSizeSoldOut(product, s)) ||
                product.sizes[0];
              const chosenSoldOut = isSizeSoldOut(product, chosenSize);
              const blocked = stock.soldOut || chosenSoldOut;
              return (
                <Reveal
                  key={product.id}
                  variant="up"
                  delay={Math.min(index, 7) * 55}
                >
                <article className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    className="relative block w-full overflow-hidden rounded-xl bg-[#e9e1d8] cursor-pointer"
                    aria-label={`View details for ${product.name}`}
                  >
                    <div className="aspect-[3/4] w-full">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full select-none object-cover object-top transition-transform duration-700 group-hover:scale-[1.05] ${
                          stock.soldOut ? 'opacity-70 grayscale-[0.35]' : ''
                        }`}
                      />
                    </div>

                    {product.tag && (
                      <span
                        className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] sm:left-3 sm:top-3 sm:text-[9.5px] ${
                          product.tag === 'Sale'
                            ? 'bg-[#b23b2e] text-white'
                            : 'bg-[#f7f3ee]/90 text-[#17130f]'
                        }`}
                      >
                        {product.tag}
                      </span>
                    )}

                    {stock.soldOut && (
                      <span className="absolute inset-0 flex items-center justify-center bg-[#f7f3ee]/45">
                        <span className="rounded-full border border-[#17130f]/15 bg-[#17130f]/90 px-4 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#f7f3ee] backdrop-blur-sm">
                          Sold Out
                        </span>
                      </span>
                    )}

                    <span className="pointer-events-none absolute bottom-3 right-3 hidden translate-y-1 rounded-full bg-[#17130f]/90 px-3.5 py-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[#f7f3ee] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:inline-flex">
                      View details
                    </span>
                  </button>

                  <div className="mt-3 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="line-clamp-2 text-[12.5px] font-medium leading-snug text-[#17130f] sm:text-[13.5px]">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-[#8b8075] sm:text-[11.5px]">
                        {product.color}
                      </p>
                      {stock.low && (
                        <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[#b5652e]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#b5652e]" />
                          {stock.label}
                        </p>
                      )}
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="text-[12.5px] font-medium text-[#17130f] sm:text-[13.5px]">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="block text-[10.5px] text-[#8b8075] line-through sm:text-[11px]">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    {product.sizes.map((size) => {
                      const sizeOut = isSizeSoldOut(product, size);
                      const selected = chosenSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          disabled={sizeOut || stock.soldOut}
                          aria-label={
                            sizeOut ? `${size} sold out` : `Select size ${size}`
                          }
                          onClick={() => onSelectSize(product.id, size)}
                          className={`mv-tap rounded-md border px-2 py-0.5 text-[10px] transition-colors sm:text-[10.5px] ${
                            sizeOut || stock.soldOut
                              ? 'cursor-not-allowed border-[#17130f]/10 text-[#17130f]/25 line-through'
                              : selected
                                ? 'cursor-pointer border-[#17130f] bg-[#17130f] text-[#f7f3ee]'
                                : 'cursor-pointer border-[#17130f]/20 text-[#17130f]/60 hover:border-[#17130f]/50 hover:text-[#17130f]'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    disabled={blocked}
                    onClick={() => onAddToCart(product)}
                    className={`mv-tap mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border py-2.5 text-[11px] font-medium tracking-[0.02em] transition-colors sm:text-[11.5px] ${
                      blocked
                        ? 'cursor-not-allowed border-[#17130f]/12 bg-[#17130f]/[0.04] text-[#17130f]/35'
                        : 'cursor-pointer border-[#17130f]/25 text-[#17130f] hover:bg-[#17130f] hover:text-[#f7f3ee]'
                    }`}
                  >
                    {stock.soldOut
                      ? 'Sold Out'
                      : chosenSoldOut
                        ? `Size ${chosenSize} Sold Out`
                        : 'Add to Bag'}
                  </button>
                </article>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Editorial note */}
        <Reveal variant="up" delay={60}>
        <div className="mt-16 rounded-2xl border border-[#17130f]/10 bg-[#f2ece5] p-6 sm:p-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#7a6f64]">
            The MORVEX Promise
          </p>
          <p className="mt-3 max-w-[640px] text-[13.5px] font-light leading-[1.7] text-[#5c544c]">
            Every piece is cut from responsibly sourced cloth and finished by
            hand in limited runs. Complimentary shipping over $100, easy 30-day
            returns and lifetime repairs on all tailoring.
          </p>
        </div>
        </Reveal>
      </main>
    </div>
  );
}
