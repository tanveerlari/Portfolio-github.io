import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import WelcomeIntro from './components/WelcomeIntro';
import CrmLandingDemoPage from './pages/CrmLandingDemoPage';
import CmsFrontendDemoPage from './pages/CmsFrontendDemoPage';

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const demoPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const demoQuery = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('demo') : '';
  const basePath = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const crmPath = `${basePath}/projects/crm-landingpage`;
  const cmsPath = `${basePath}/projects/cms-frontend`;
  const isCrmDemo = demoQuery === 'crm-landingpage' || demoPath.startsWith(crmPath);
  const isCmsDemo = demoQuery === 'cms-frontend' || demoPath.startsWith(cmsPath);
  const [showWelcome, setShowWelcome] = useState(() => !(isCrmDemo || isCmsDemo));
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    if (isCrmDemo || isCmsDemo) {
      document.documentElement.removeAttribute('data-theme');
      return;
    }
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme, isCrmDemo, isCmsDemo]);

  const isDark = theme === 'dark';

  if (isCrmDemo) return <CrmLandingDemoPage />;
  if (isCmsDemo) return <CmsFrontendDemoPage />;

  return (
    <div className={`min-h-screen font-sans relative overflow-x-hidden ${isDark ? 'bg-[#080808] text-[#ededed] selection:bg-neutral-800 selection:text-white' : 'bg-[#f6f6f3] text-[#171717] selection:bg-neutral-300 selection:text-black'}`}>
      {showWelcome && <WelcomeIntro onComplete={() => setShowWelcome(false)} />}
      
      {/* ======================================================== */}
      {/* ATMOSPHERIC BACKGROUND LAYERS */}
      {/* ======================================================== */}
      
      {/* 1. Subtle Cosmic Stars / Stardust Layer */}
      <div 
        className={`fixed inset-0 pointer-events-none z-0 bg-cosmic-grid ${isDark ? 'opacity-[0.25]' : 'opacity-[0.14]'}`}
        aria-hidden="true"
      />

      {/* 2. Film Grain / Noise Texture — cinematic depth */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.04] z-0 bg-grain mix-blend-overlay"
        aria-hidden="true"
      />

      {/* 3. Geometric Wire-Mesh Lines — tech blueprint feel */}
      <div 
        className={`fixed inset-0 pointer-events-none z-0 ${isDark ? 'opacity-[0.06]' : 'opacity-[0.5]'}`}
        style={{
          backgroundImage: isDark
            ? `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `
            : `
              linear-gradient(rgba(24,24,27,0.035) 1px, transparent 1px),
              linear-gradient(90deg, rgba(24,24,27,0.035) 1px, transparent 1px)
            `,
          backgroundSize: '80px 80px'
        }}
        aria-hidden="true"
      />

      {/* 4. Ambient Top Illumination Glow */}
      <div 
        className={`fixed top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] pointer-events-none z-0 blur-3xl ${
          isDark
            ? 'opacity-[0.16] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-200 via-neutral-900 to-transparent'
            : 'opacity-[0.65] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100/70 via-stone-200/40 to-transparent'
        }`}
        aria-hidden="true"
      />

      {/* 5. Floating Gradient Orb — slow-moving warm blob */}
      <div 
        className={`fixed top-[20%] left-[10%] w-[600px] h-[600px] pointer-events-none z-0 rounded-full bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-amber-400 via-transparent to-transparent blur-3xl animate-drift1 ${isDark ? 'opacity-[0.035]' : 'opacity-[0.08]'}`}
        aria-hidden="true"
      />

      {/* 6. Floating Gradient Orb 2 — slow-moving cool blob */}
      <div 
        className={`fixed bottom-[10%] right-[15%] w-[500px] h-[500px] pointer-events-none z-0 rounded-full bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-emerald-500 via-transparent to-transparent blur-3xl animate-drift2 ${isDark ? 'opacity-[0.04]' : 'opacity-[0.09]'}`}
        aria-hidden="true"
      />

      {/* 7. Vignette — subtle edge darkening for cinematic focus */}
      <div 
        className="fixed inset-0 pointer-events-none z-[1]"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.4) 100%)'
            : 'radial-gradient(ellipse at center, transparent 60%, rgba(24,24,27,0.04) 100%)'
        }}
        aria-hidden="true"
      />

      {/* ======================================================== */}
      {/* FOREGROUND APPLICATION CONTENT */}
      {/* ======================================================== */}
      <div className="relative z-10">
        {/* Sticky Header Navigation */}
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        {/* Main Single-Page Sections */}
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Animated In-App Resume Overlay */}
      <ResumeModal 
        isOpen={isResumeOpen} 
        onClose={() => setIsResumeOpen(false)} 
      />

      <button
        onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        className={`fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 px-3 py-2 rounded-full border shadow-lg backdrop-blur-sm transition-all cursor-pointer ${isDark ? 'bg-neutral-900/90 border-neutral-700 text-white hover:bg-neutral-800' : 'bg-white/95 border-neutral-300 text-neutral-900 hover:bg-neutral-100'}`}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Light mode' : 'Dark mode'}
      >
        {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        <span className="text-xs font-mono hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
      </button>
    </div>
  );
}

export default App;
