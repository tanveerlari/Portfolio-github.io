import React from 'react';
import { Search, ShoppingBag, User } from 'lucide-react';
import { NAV_LINKS } from '../data/catalog';

export default function Navbar({
  activeNav,
  totalBagCount,
  onResetHome,
  onSelectNav,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
}) {
  return (
    <>
      <header className="mv-in mv-in--down flex items-center justify-between pt-5 pb-2.5 sm:pt-6 sm:pb-3">
        {/* Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onResetHome();
          }}
          className="group inline-flex items-start gap-0.5 select-none transition-transform duration-500 hover:scale-[1.015]"
        >
          <span className="text-[19px] sm:text-[22px] font-light tracking-[0.28em] text-[#17130f]">
            MORVEX
          </span>
          <span className="text-[8px] font-medium tracking-normal text-[#17130f]/70 mt-0.5">
            ™
          </span>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_LINKS.map((item, index) => {
            const isActive = activeNav === item;
            return (
              <button
                key={item}
                type="button"
                data-active={isActive ? 'true' : 'false'}
                onClick={() => onSelectNav(item)}
                style={{ animationDelay: `${120 + index * 60}ms` }}
                className={`mv-in mv-in--fade mv-nav-link pb-1.5 text-[13.5px] tracking-[0.02em] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#17130f] font-normal'
                    : 'text-[#17130f]/70 hover:text-black font-light'
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* Right Utility Icons */}
        <div className="flex items-center gap-4 sm:gap-5">
          <button
            type="button"
            aria-label="Search catalog"
            onClick={onOpenSearch}
            className="mv-icon-btn text-[#17130f]/80 hover:text-black cursor-pointer"
          >
            <Search className="w-[18px] h-[18px] stroke-[1.5]" />
          </button>
          <button
            type="button"
            aria-label="Member account"
            onClick={onOpenAccount}
            className="mv-icon-btn text-[#17130f]/80 hover:text-black cursor-pointer"
          >
            <User className="w-[18px] h-[18px] stroke-[1.5]" />
          </button>
          <button
            type="button"
            aria-label="Shopping bag"
            onClick={onOpenCart}
            className="mv-icon-btn relative text-[#17130f]/80 hover:text-black cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px] stroke-[1.5]" />
            <span
              key={totalBagCount}
              className="mv-badge-pop absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#17130f] text-[#f7f3ee] text-[10px] font-semibold flex items-center justify-center leading-none"
            >
              {totalBagCount}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Nav Strip */}
      <nav className="mv-in mv-in--fade mv-no-scrollbar -mx-4 flex items-center gap-5 overflow-x-auto border-b border-[#17130f]/10 px-4 md:hidden">
        {NAV_LINKS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onSelectNav(item)}
            className={`shrink-0 whitespace-nowrap border-b-2 pb-2.5 pt-1 text-[12.5px] transition-colors duration-300 ${
              activeNav === item
                ? 'border-[#17130f] text-[#17130f]'
                : 'border-transparent text-[#17130f]/65'
            }`}
          >
            {item}
          </button>
        ))}
      </nav>
    </>
  );
}
