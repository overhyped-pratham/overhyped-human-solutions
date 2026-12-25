import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenModal: () => void;
  onScrollTo: (id: string) => void;
}

const NAV_LINKS = [
  { num: '01', label: 'MANIFESTO', target: '#manifesto' },
  { num: '02', label: 'CAPABILITIES', target: '#capabilities' },
  { num: '03', label: 'METHOD', target: '#method' },
  { num: '04', label: 'EDGE', target: '#edge' },
  { num: '05', label: 'ADVISOR BRO', target: '#advisor-bro' },
  { num: '06', label: 'FOUNDER', target: '#founder' },
  { num: '07', label: 'FAQ', target: '#faq' },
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
              ? 'max-w-5xl rounded-md border-2 border-[#000000] px-3 py-2 sm:px-5 sm:py-2.5 liquid-pill-glass shadow-[4px_4px_0px_#76B900]'
              : 'max-w-[1440px] border-b border-black/10 px-4 py-3.5 sm:px-6 sm:py-4 md:px-10 bg-white/90 backdrop-blur-md'
          }`}
        >
          {/* Manga-style Square Monogram + Brand */}
          <button
            type="button"
            onClick={() => handleMobileNav('#hero')}
            className="flex items-center gap-2.5 group text-left shrink-0 cursor-pointer"
          >
            <div className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center bg-[#000000] border-2 border-[#000000] text-[#76B900] font-display text-sm sm:text-base tracking-wider transition-transform duration-300 group-hover:bg-[#76B900] group-hover:text-[#000000]">
              OHS
            </div>
            <div className="leading-none flex items-baseline">
              <span className="font-display text-base sm:text-lg md:text-xl tracking-wide uppercase text-[#000000]">
                OVERHYPED
              </span>
              <span className="ml-1.5 font-tech text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] text-[#549A00]">
                // VOL.01
              </span>
            </div>
          </button>

          {/* Desktop Numbered Chapter Links */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-5">
            {NAV_LINKS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => onScrollTo(item.target)}
                className="group flex items-baseline gap-1.5 font-tech text-[11px] font-medium uppercase tracking-[0.12em] text-[#000000]/80 hover:text-[#000000] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="text-[10px] font-bold text-[#76B900] group-hover:text-[#549A00]">
                  {item.num}
                </span>
                <span className="border-b-2 border-transparent group-hover:border-[#76B900] pb-0.5 transition-colors">
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          {/* Right Controls: Chamfered NVIDIA Green CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenModal}
              className="chamfer-btn bg-[#76B900] px-4 py-2 sm:px-5 sm:py-2 font-tech text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#000000] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A5DE15] cursor-pointer whitespace-nowrap"
            >
              <span className="sm:hidden">Rebel →</span>
              <span className="hidden sm:inline">Eliminate Convention →</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="flex lg:hidden h-8 w-8 items-center justify-center border-2 border-[#000000] bg-white text-[#000000] hover:bg-[#76B900] transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Brutalist Volume Contents Dropdown Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mx-auto mt-2 max-w-5xl border-2 border-[#000000] bg-[#0C0C0C] text-white p-4 brutal-shadow-green">
            <div className="flex items-center justify-between font-tech text-[10px] uppercase tracking-[0.2em] text-[#76B900] mb-3 pb-2 border-b border-white/15">
              <span>VOLUME 01 // CONTENTS</span>
              <span>OVERHYPED HUMANS</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleMobileNav(item.target)}
                  className="flex items-center gap-2 border border-white/15 bg-[#161616] px-3.5 py-2.5 text-left font-tech text-[11px] font-bold uppercase tracking-[0.14em] text-white hover:border-[#76B900] hover:text-[#A5DE15] transition-colors cursor-pointer"
                >
                  <span className="text-[#76B900]">{item.num}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal();
              }}
              className="chamfer-btn mt-3 w-full bg-[#76B900] py-3 font-tech text-xs font-bold uppercase tracking-[0.14em] text-[#000000] hover:bg-[#A5DE15] cursor-pointer"
            >
              Eliminate Convention →
            </button>
          </div>
        )}
      </header>
    </>
  );
}
