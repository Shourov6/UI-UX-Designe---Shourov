import React from 'react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="footer-glass relative z-10 border-t border-white/80">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
        <button
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-2.5 text-sm font-bold text-[#1A1D46] cursor-pointer focus:outline-none"
        >
          <span className="glass-btn-dark grid h-7 w-7 place-items-center rounded-full text-xs font-bold text-[#F4F0EB]">
            S
          </span>
          <span>Shourov</span>
        </button>

        <div className="flex items-center gap-3 text-xs font-medium text-[#3B3B5E]">
          <a href="https://github.com/asrshourov" target="_blank" rel="noreferrer" className="glass-chip rounded-full px-3.5 py-1.5 transition-all hover:-translate-y-0.5 hover:text-[#1A1D46]">
            GitHub
          </a>
          <a href="https://linkedin.com/in/asr-shourov-6420912b8" target="_blank" rel="noreferrer" className="glass-chip rounded-full px-3.5 py-1.5 transition-all hover:-translate-y-0.5 hover:text-[#1A1D46]">
            LinkedIn
          </a>
          <a href="https://www.behance.net/asrshourov" target="_blank" rel="noreferrer" className="glass-chip rounded-full px-3.5 py-1.5 transition-all hover:-translate-y-0.5 hover:text-[#1A1D46]">
            Behance
          </a>
        </div>

        <p className="text-[11px] text-[#777589]">© 2026 Shourov. All rights reserved.</p>
      </div>
    </footer>
  );
};
