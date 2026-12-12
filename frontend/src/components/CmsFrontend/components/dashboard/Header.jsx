import React, { useState, useRef, useEffect } from 'react';
import { Search, Menu, Sun, Moon, Users, X } from 'lucide-react';
import logoImg from '../../app/icon.png';

export default function Header({
  searchQuery,
  onSearchChange,
  currentUser,
  adminScope,
  onAdminScopeChange,
  onOpenAdminPrompt,
  onOpenCreateUser,
  theme,
  toggleTheme,
  onOpenMobileMenu
}) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const mobileInputRef = useRef(null);

  // Auto focus input when mobile search unfolds
  useEffect(() => {
    if (mobileSearchOpen && mobileInputRef.current) {
      setTimeout(() => {
        mobileInputRef.current?.focus();
      }, 150);
    }
  }, [mobileSearchOpen]);

  return (
    <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-30 transition-colors">
      <div className="h-16 px-4 sm:px-6 flex items-center justify-between gap-3">
        
        {/* Left Section: Mobile Hamburger + Desktop Search */}
        <div className="flex items-center gap-3 flex-1">
          {/* 3-Line Menu (Hamburger) Button */}
          <button
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition shrink-0 active:scale-95"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Desktop Search Bar (Hidden on phone) */}
          <div className="relative hidden md:block w-full max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search photos or videos..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Center: Mobile Kaizennic K Logo (Only on phone screens) */}
        <div className="md:hidden flex items-center justify-center shrink-0">
          <div className="flex items-center gap-2">
            <img 
              src={logoImg} 
              alt="Kaizennic Logo" 
              className="w-8 h-8 object-contain drop-shadow-sm select-none" 
            />
            <span className="font-bold text-sm tracking-tight text-slate-800 dark:text-slate-100">
              Kaizennic
            </span>
          </div>
        </div>

        {/* Right Section: Mobile Search Toggle + Admin Actions + Theme */}
        <div className="flex items-center justify-end gap-2 flex-1 md:flex-initial">
          
          {/* Mobile Search Icon Trigger */}
          <button
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            className={`md:hidden relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-90 transition-all cursor-pointer ${
              mobileSearchOpen ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 rotate-90' : ''
            }`}
            aria-label="Toggle search bar"
            title="Search media"
          >
            {mobileSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          </button>

          {/* Desktop Admin Features */}
          {currentUser?.role === 'admin' && (
            <div className="hidden md:flex items-center gap-2.5">
              <button
                onClick={onOpenCreateUser}
                className="px-3.5 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-semibold hover:bg-blue-100 dark:hover:bg-blue-900/60 transition flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Users className="w-3.5 h-3.5 text-blue-500" /> Users
              </button>

              <div className="hidden lg:flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-semibold">
                <button
                  onClick={() => onAdminScopeChange('all')}
                  className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                    adminScope === 'all'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  All Users
                </button>
                <button
                  onClick={() => onAdminScopeChange('my')}
                  className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                    adminScope === 'my'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  My Files
                </button>
              </div>
            </div>
          )}

          {/* Theme Toggle (Sun / Moon) */}
          <button
            onClick={toggleTheme}
            className="p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition flex items-center gap-1.5 text-xs font-semibold cursor-pointer shrink-0 active:scale-95"
            title="Toggle Light / Dark mode"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-500" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>
        </div>

      </div>

      {/* ======================================================== */}
      {/* SMOOTH SLIDE-DOWN ACCORDION SEARCH DRAWER (Phone view)  */}
      {/* ======================================================== */}
      <div
        className={`md:hidden grid transition-all duration-300 ease-in-out border-slate-100 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md ${
          mobileSearchOpen
            ? 'grid-rows-[1fr] opacity-100 border-t py-2.5 px-4'
            : 'grid-rows-[0fr] opacity-0 py-0 px-4 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-500 shrink-0" />
            <input
              ref={mobileInputRef}
              type="text"
              placeholder="Search photos or videos..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-9 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-blue-500 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-sm transition"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
