import React from 'react';
import { X } from 'lucide-react';

const FILTER_TABS = ['All', 'New In', 'Men', 'Women', 'Accessories', 'Sale'];

export default function CollectionModal({
  shopFilter,
  products,
  selectedSizes,
  onChangeFilter,
  onSelectSize,
  onAddToCart,
  onClose,
}) {
  if (shopFilter === null) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[940px] max-h-[88vh] overflow-y-auto rounded-3xl border border-white/15 bg-[#121010] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#cbb69b]">
              MORVEX ATELIER
            </p>
            <h3 className="text-[26px] sm:text-[30px] font-light text-white mt-1">
              {shopFilter === 'All' ? 'All Pieces' : `${shopFilter} Collection`}
            </h3>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => onChangeFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] transition cursor-pointer ${
                  shopFilter === tab
                    ? 'bg-[#f7f4ef] text-[#111] font-medium'
                    : 'border border-white/15 text-white/75 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
            <button
              type="button"
              onClick={onClose}
              className="ml-2 w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
              aria-label="Close collection"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {products.map((product) => {
            const chosenSize = selectedSizes[product.id] || product.sizes[0];
            return (
              <div
                key={product.id}
                className="rounded-2xl border border-white/10 bg-[#181514] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-[#100e0e] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-sm border border-white/15 text-[10px] uppercase tracking-widest text-[#e8d9c5]">
                      {product.category}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-[15px] font-medium text-white leading-snug">
                        {product.name}
                      </h4>
                      <div className="text-right shrink-0">
                        <span className="text-[15px] text-[#f5efe8] font-medium">
                          ${product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="block text-[11px] line-through text-white/40">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-[11.5px] text-[#cbb69b] mt-1">
                      {product.color}
                    </p>
                    <p className="text-[12px] text-white/65 mt-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-1">
                  <div className="flex items-center gap-1.5 mb-3 flex-wrap">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => onSelectSize(product.id, sz)}
                        className={`px-2.5 py-1 rounded-md text-[11px] border transition cursor-pointer ${
                          chosenSize === sz
                            ? 'border-[#e8d9c5] bg-[#e8d9c5]/15 text-white'
                            : 'border-white/15 text-white/60 hover:text-white'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="w-full rounded-full bg-[#f7f4ef] hover:bg-white text-[#121010] py-2.5 text-[12.5px] font-medium transition cursor-pointer"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
