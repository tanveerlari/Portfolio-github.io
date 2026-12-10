import React from 'react';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { getStockCount } from '../data/catalog.js';

export default function CartDrawer({
  isOpen,
  cart,
  totalBagCount,
  bagSubtotal,
  onClose,
  onBrowseNewArrivals,
  onUpdateQty,
  onCheckout,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="mv-backdrop fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        className="mv-drawer-panel flex h-full w-full max-w-none flex-col justify-between border-l border-white/15 bg-[#121010] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl sm:max-w-[400px] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-[#e8d9c5]" />
              <h3 className="text-[15px] font-normal text-white sm:text-[16px]">
                Your Bag ({totalBagCount})
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shopping bag"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/65 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-[12px] text-white/75">
            {bagSubtotal >= 100 ? (
              <span className="inline-flex items-center gap-1.5 text-[#e8d9c5]">
                <Check className="w-3.5 h-3.5" /> Complimentary Free Shipping
                unlocked!
              </span>
            ) : (
              <span>
                Add <strong>${100 - bagSubtotal}</strong> more for Free Shipping
              </span>
            )}
          </div>

          {cart.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-[14px] text-white/60">
                Your shopping bag is currently empty.
              </p>
              <button
                type="button"
                onClick={onBrowseNewArrivals}
                className="mv-tap mt-4 rounded-full border border-white/25 px-5 py-2 text-[12.5px] text-white hover:bg-white/10 transition cursor-pointer"
              >
                Browse New Arrivals
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-4 max-h-[56vh] overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex gap-3.5 border-b border-white/10 pb-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-20 rounded-xl object-cover object-top shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[13.5px] text-white line-clamp-2 leading-snug">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-white/55 mt-0.5">
                      Size: {item.size} · {item.color}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-2 py-0.5">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => onUpdateQty(item.id, item.size, -1)}
                          className="text-white/70 hover:text-white cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-[12px]">{item.qty}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          disabled={item.qty >= getStockCount(item)}
                          onClick={() => onUpdateQty(item.id, item.size, 1)}
                          className={`cursor-pointer text-white/70 hover:text-white ${
                            item.qty >= getStockCount(item)
                              ? 'cursor-not-allowed opacity-30 hover:text-white/70'
                              : ''
                          }`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-[13.5px] text-[#e8d9c5]">
                        ${item.price * item.qty}
                      </span>
                    </div>
                    {getStockCount(item) <= 3 && (
                      <p className="mt-1.5 text-[10px] uppercase tracking-[0.1em] text-[#d8a06a]">
                        Only {getStockCount(item)} left
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="pt-4 border-t border-white/10">
            <div className="flex items-center justify-between text-[14px] mb-4">
              <span className="text-white/70">Subtotal</span>
              <span className="text-white font-medium">${bagSubtotal}</span>
            </div>
            <button
              type="button"
              onClick={onCheckout}
              className="mv-tap w-full rounded-full bg-[#f7f4ef] hover:bg-white text-[#121010] py-3 text-[13px] font-medium transition cursor-pointer"
            >
              Checkout · ${bagSubtotal}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
