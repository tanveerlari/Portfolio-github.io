import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  };

  return (
    <footer 
      role="contentinfo"
      className="py-12 border-t border-neutral-900 bg-[#060607] text-neutral-400 font-mono text-xs"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left Branding */}
        <div className="space-y-1.5 text-center sm:text-left">
          <div className="text-white font-bold tracking-tight text-sm flex items-center justify-center sm:justify-start gap-2">
            <span>{personalInfo.fullName}</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-neutral-900 border border-neutral-800 text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              kaizennic
            </span>
          </div>
          <p className="text-neutral-400 text-xs font-sans">
            Crafting thoughtful UI/UX experiences & resilient backend architectures.
          </p>
        </div>

        {/* Center / Right Links & Back To Top */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 text-neutral-400">
            <a 
              href={personalInfo.socialLinks.github} 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <span>•</span>
            <a 
              href={personalInfo.socialLinks.linkedin} 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a 
              href={personalInfo.socialLinks.email}
              className="hover:text-white transition-colors"
            >
              Email
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors cursor-pointer"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

