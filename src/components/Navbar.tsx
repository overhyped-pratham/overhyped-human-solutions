import { useEffect, useState } from 'react';

interface NavbarProps {
  onOpenModal: () => void;
  onScrollTo: (id: string) => void;
}

const NAV_LINKS = [
  { label: 'MANIFESTO', target: '#manifesto' },
  { label: 'CAPABILITIES', target: '#capabilities' },
  { label: 'METHOD', target: '#method' },
  { label: 'EDGE', target: '#edge' },
  { label: 'FOUNDER', target: '#founder' },
  { label: 'FAQ', target: '#faq' },
];

export function Navbar({ onOpenModal, onScrollTo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 70);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Hidden SVG Filter for Liquid Glass Edge Refraction */}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="liquid-glass-filter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014 0.03"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? 'top-4 px-4' : 'top-0 px-0'
        }`}
      >
        <nav
          className={`mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? 'max-w-4xl rounded-full border border-[#0A0A0A]/25 px-4 py-2 liquid-pill-glass shadow-[0_12px_36px_rgba(10,10,10,0.12)]'
              : 'max-w-[1440px] border-b border-transparent px-6 py-4 md:px-10 bg-transparent'
          }`}
        >
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => onScrollTo('#hero')}
            className="flex items-center gap-2.5 group text-left"
          >
            <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#0A0A0A] bg-[#CC2200] text-white transition-transform duration-300 group-hover:rotate-45">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
                <path d="M5 19L19 5" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            </div>
            <div className="leading-none">
              <span className="font-editorial font-black text-base md:text-lg tracking-tight text-[#0A0A0A]">
                Overhyped
              </span>
              <span className="ml-1.5 font-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[#CC2200]">
                HUMANS
              </span>
            </div>
          </button>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => onScrollTo(item.target)}
                className="font-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#0A0A0A]/80 hover:text-[#CC2200] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Primary Pill CTA */}
          <button
            type="button"
            onClick={onOpenModal}
            className="rounded-full bg-[#CC2200] px-4 py-2 font-tech text-[11px] font-bold uppercase tracking-[0.12em] text-white border border-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0A0A0A] brutal-shadow-sm cursor-pointer"
          >
            Eliminate Convention
          </button>
        </nav>
      </header>
    </>
  );
}
