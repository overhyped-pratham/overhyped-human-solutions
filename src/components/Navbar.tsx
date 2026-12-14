import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenModal: () => void;
  onScrollTo: (id: string) => void;
}

const NAV_LINKS = [
  { label: 'MANIFESTO', target: '#manifesto' },
  { label: 'CAPABILITIES', target: '#capabilities' },
  { label: 'ADVISOR BRO', target: '#advisor-bro' },
  { label: 'METHOD', target: '#method' },
  { label: 'EDGE', target: '#edge' },
  { label: 'FAQ', target: '#faq' },
];

export function Navbar({ onOpenModal, onScrollTo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 70);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileNav = (target: string) => {
    setMobileOpen(false);
    onScrollTo(target);
  };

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
          scrolled ? 'top-3 px-3 sm:top-4 sm:px-4' : 'top-0 px-0'
        }`}
      >
        <nav
          className={`mx-auto flex items-center justify-between gap-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? 'max-w-5xl rounded-full border border-[#0A0A0A]/25 px-3 py-1.5 sm:px-4 sm:py-2 liquid-pill-glass shadow-[0_12px_36px_rgba(10,10,10,0.12)]'
              : 'max-w-[1440px] border-b border-transparent px-4 py-3.5 sm:px-6 sm:py-4 md:px-10 bg-transparent'
          }`}
        >
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => handleMobileNav('#hero')}
            className="flex items-center gap-2 group text-left shrink-0"
          >
            <div className="relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-[#0A0A0A] bg-[#CC2200] text-white transition-transform duration-300 group-hover:rotate-45">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
                <path d="M5 19L19 5" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            </div>
            <div className="leading-none flex items-baseline">
              <span className="font-editorial font-black text-sm sm:text-base md:text-lg tracking-tight text-[#0A0A0A]">
                Overhyped
              </span>
              <span className="ml-1 font-tech text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#CC2200]">
                HUMANS
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            {NAV_LINKS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => onScrollTo(item.target)}
                className="font-tech text-[11px] font-medium uppercase tracking-[0.14em] text-[#0A0A0A]/80 hover:text-[#CC2200] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Controls: CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenModal}
              className="rounded-full bg-[#CC2200] px-3 py-1.5 sm:px-4 sm:py-2 font-tech text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-white border border-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0A0A0A] brutal-shadow-sm cursor-pointer whitespace-nowrap"
            >
              <span className="sm:hidden">Rebel</span>
              <span className="hidden sm:inline">Eliminate Convention</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="flex md:hidden h-8 w-8 items-center justify-center rounded-full border border-[#0A0A0A] bg-white text-[#0A0A0A] cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Brutalist Dropdown Drawer */}
        {mobileOpen && (
          <div className="md:hidden mx-auto mt-2 max-w-4xl rounded-2xl border border-[#0A0A0A] bg-[#F5F0E8] p-4 brutal-shadow">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleMobileNav(item.target)}
                  className="rounded-xl border border-[#0A0A0A]/20 bg-white px-3.5 py-2.5 text-left font-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A] hover:border-[#CC2200] hover:text-[#CC2200] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal();
              }}
              className="mt-3 w-full rounded-full border border-[#0A0A0A] bg-[#CC2200] py-2.5 font-tech text-xs font-bold uppercase tracking-[0.14em] text-white cursor-pointer"
            >
              Eliminate Convention →
            </button>
          </div>
        )}
      </header>
    </>
  );
}
