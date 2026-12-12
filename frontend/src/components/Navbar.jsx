import { useState, useEffect } from 'react';
import { X, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { personalInfo, navLinks } from '../data/portfolioData';

function Navbar({ onOpenResume }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const syncUrlHash = (hash) => {
    if (document.querySelector('[data-project-overlay="true"]')) return;
    const target = hash ? `#${hash}` : `${window.location.pathname}${window.location.search}`;
    if (window.location.hash !== (hash ? `#${hash}` : '')) {
      window.history.replaceState(null, '', target);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 120) {
        setActiveSection('hero');
        syncUrlHash('');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id);
            if (window.scrollY >= 120 || id !== 'hero') {
              syncUrlHash(id === 'hero' ? '' : id);
            }
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      role="banner"
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'backdrop-blur-md bg-[#080808]/90 border-b border-neutral-800/80 shadow-lg shadow-black/40'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
            }}
            className="font-mono text-sm sm:text-base font-bold tracking-tight text-white hover:text-neutral-300 transition-colors"
          >
            {personalInfo.handle || 'tanveer.dev'}<span className="text-neutral-500 font-normal">_</span>
          </a>

          {personalInfo.status && (
            <div
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-neutral-900/90 border border-neutral-800 text-[11px] font-mono text-neutral-300 select-none"
              title={personalInfo.status}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true"></span>
              <span>available</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {personalInfo.socialLinks?.github && (
            <a
              href={personalInfo.socialLinks.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="hidden sm:inline-flex p-2 rounded-lg bg-neutral-900/80 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          )}

          {personalInfo.socialLinks?.linkedin && (
            <a
              href={personalInfo.socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="hidden sm:inline-flex p-2 rounded-lg bg-neutral-900/80 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}

          <button
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-neutral-100 text-neutral-950 font-mono text-xs font-semibold hover:bg-white transition-all shadow-sm cursor-pointer"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          {/* 3-line menu button */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex flex-col justify-center items-end gap-[5px] w-10 h-10 p-2 rounded-lg bg-neutral-900/80 border border-neutral-800 text-neutral-200 hover:text-white hover:border-neutral-700 transition-colors cursor-pointer"
          >
            <span className={`block h-[1.5px] rounded-full bg-current transition-all duration-200 ${mobileMenuOpen ? 'w-5 translate-y-[6.5px] rotate-45' : 'w-5'}`} />
            <span className={`block h-[1.5px] rounded-full bg-current transition-all duration-200 ${mobileMenuOpen ? 'opacity-0 w-5' : 'w-3.5'}`} />
            <span className={`block h-[1.5px] rounded-full bg-current transition-all duration-200 ${mobileMenuOpen ? 'w-5 -translate-y-[6.5px] -rotate-45' : 'w-4'}`} />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="absolute right-4 sm:right-6 top-[72px] w-[min(320px,calc(100vw-2rem))] rounded-2xl border border-neutral-800 bg-[#0f0f12]/96 backdrop-blur-md p-4 shadow-2xl shadow-black/50"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono text-neutral-500">NAVIGATION</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-900 cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav aria-label="Main navigation" className="flex flex-col">
            {navLinks.map((link, idx) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-3 border-b border-neutral-800/80 text-sm font-mono transition-colors ${
                    isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-neutral-600">0{idx + 1}.</span>
                    <span>{link.name}</span>
                  </span>
                  <span className="text-neutral-600">↗</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center justify-between pt-4 mt-1">
            <div className="flex items-center gap-2">
              {personalInfo.socialLinks?.github && (
                <a
                  href={personalInfo.socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded-md bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {personalInfo.socialLinks?.linkedin && (
                <a
                  href={personalInfo.socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2 rounded-md bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-white text-neutral-950 text-xs font-semibold cursor-pointer"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
