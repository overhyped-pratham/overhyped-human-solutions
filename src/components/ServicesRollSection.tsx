import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceCardData } from '../data/siteData';
import { useRunwayProgress } from '../hooks/useScrollProgress';

interface ServicesRollSectionProps {
  onSelectService: (service: ServiceCardData) => void;
}

function ServiceIcon({ type }: { type: ServiceCardData['iconType'] }) {
  if (type === 'prism') {
    return (
      <svg width="48" height="48" viewBox="0 0 56 56" fill="none" className="sm:w-14 sm:h-14">
        <polygon
          points="28,4 52,46 4,46"
          stroke="#76B900"
          strokeWidth="2.2"
          fill="#76B900"
          fillOpacity="0.14"
        />
        <line x1="28" y1="4" x2="28" y2="46" stroke="#A5DE15" strokeWidth="1.5" />
        <circle cx="28" cy="30" r="6" stroke="#FFFFFF" strokeWidth="2" fill="#0C0C0C" />
      </svg>
    );
  }
  if (type === 'circuit') {
    return (
      <svg width="48" height="48" viewBox="0 0 56 56" fill="none" className="sm:w-14 sm:h-14">
        <rect
          x="14"
          y="14"
          width="28"
          height="28"
          rx="4"
          stroke="#76B900"
          strokeWidth="2.2"
          fill="#76B900"
          fillOpacity="0.14"
        />
        <circle cx="28" cy="28" r="5" fill="#A5DE15" />
        <path
          d="M28 4V14M28 42V52M4 28H14M42 28H52M11 11L17 17M39 39L45 45"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg width="48" height="48" viewBox="0 0 56 56" fill="none" className="sm:w-14 sm:h-14">
      <ellipse
        cx="28"
        cy="28"
        rx="22"
        ry="10"
        transform="rotate(-25 28 28)"
        stroke="#76B900"
        strokeWidth="2.2"
      />
      <ellipse
        cx="28"
        cy="28"
        rx="22"
        ry="10"
        transform="rotate(25 28 28)"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <circle cx="28" cy="28" r="5" fill="#A5DE15" />
    </svg>
  );
}

function ServiceCard({
  service,
  onSelect,
}: {
  service: ServiceCardData;
  onSelect: (s: ServiceCardData) => void;
}) {
  return (
    <article className="relative flex w-full shrink-0 snap-center overflow-hidden chamfer-panel border-2 border-white/25 bg-[#161616] text-white brutal-shadow-green transition-colors hover:border-[#76B900] lg:w-[760px] xl:w-[820px]">
      {/* Halftone Manga Texture Accent */}
      <div className="pointer-events-none absolute right-0 top-0 h-44 w-56 halftone-dark opacity-45" />

      {/* Solid NVIDIA Green Corner Panel Index (Manga Style) */}
      <div className="absolute right-0 top-0 bg-[#76B900] px-3 py-1.5 font-display text-xl leading-none text-[#000000]">
        {service.index}
      </div>

      {/* Rotated Vertical Left Spine Label */}
      <div className="hidden sm:flex w-12 shrink-0 items-center justify-center border-r-2 border-white/15 bg-[#0C0C0C]">
        <span className="-rotate-90 whitespace-nowrap font-tech text-[10px] font-bold uppercase tracking-[0.24em] text-[#76B900]">
          {service.spineLabel}
        </span>
      </div>

      {/* Main Card Body */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-7 md:p-10">
        <div className="flex items-start justify-between gap-3 pr-10">
          <ServiceIcon type={service.iconType} />
          <div className="text-right">
            <span className="inline-block bg-[#76B900]/15 border border-[#76B900]/50 px-2.5 py-0.5 font-tech text-[10px] font-bold tracking-[0.18em] text-[#A5DE15]">
              {service.index} / {service.total} // CORE
            </span>
            <div className="mt-1.5 font-tech text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[#898989] max-w-[180px] sm:max-w-none">
              {service.outcomeMetric}
            </div>
          </div>
        </div>

        <div className="my-5 sm:my-6 space-y-3 sm:space-y-4">
          <h3 className="font-display uppercase text-2xl sm:text-4xl md:text-5xl leading-[0.94] tracking-tight text-[#FFFFFF]">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm md:text-base leading-relaxed text-[#EEEEEE]/80 font-ui max-w-xl">
            {service.tagline}
          </p>
        </div>

        <div className="border-t border-white/15 pt-4 sm:pt-5">
          <div className="font-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#76B900] mb-3">
            PRACTICE OFFERINGS
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
            {service.offerings.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs md:text-sm text-[#EEEEEE] font-ui"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 bg-[#76B900]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onSelect(service)}
              className="chamfer-btn group inline-flex items-center gap-2 bg-[#76B900] px-4 py-2 font-tech text-xs font-bold uppercase tracking-[0.14em] text-[#000000] hover:bg-[#A5DE15] transition-colors cursor-pointer"
            >
              <span>INSPECT BLUEPRINT</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <span className="font-tech text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#898989]">
              CUSTOM BUILT // ZERO TEMPLATE
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ServicesRollSection({ onSelectService }: ServicesRollSectionProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const progress = useRunwayProgress(runwayRef);

  // Horizontal roll across the 3 cards: starts slightly right (12vw) and rolls to -114vw
  const translateX = 12 - progress * 126;
  const activeIndex = Math.min(
    SERVICES.length - 1,
    Math.floor(progress * SERVICES.length * 0.99)
  );
  const activeService = SERVICES[activeIndex];
  const mobileActiveService = SERVICES[mobileIndex];

  const handleMobileScroll = () => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const stepWidth = el.clientWidth * 0.88;
    if (stepWidth <= 0) return;
    const idx = Math.round(el.scrollLeft / stepWidth);
    setMobileIndex(Math.max(0, Math.min(SERVICES.length - 1, idx)));
  };

  const scrollToMobileCard = (idx: number) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll('article');
    cards[idx]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setMobileIndex(idx);
  };

  return (
    <section
      id="capabilities"
      className="relative z-20 bg-[#000000] text-white border-t-2 border-[#76B900] dark-tech-grid"
    >
      {/* Desktop Horizontal Card Roll Runway */}
      <div ref={runwayRef} className="hidden lg:block h-[330vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-12">
          <div className="mx-auto w-full max-w-[1360px] px-12 flex items-center justify-between pt-8">
            <span className="font-tech text-xs uppercase tracking-[0.2em] text-[#76B900] font-bold">
              ✦ 03 // CAPABILITY_ROLL
            </span>
            <span className="font-tech text-xs uppercase tracking-[0.18em] text-[#898989]">
              SCROLL VERTICALLY TO ROLL CARDS HORIZONTALLY →
            </span>
          </div>

          {/* Rolling Track */}
          <div className="flex items-center overflow-visible">
            <div
              className="flex items-stretch gap-10 px-12 will-change-transform"
              style={{
                transform: `translate3d(${translateX}vw, 0, 0)`,
              }}
            >
              {SERVICES.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onSelect={onSelectService}
                />
              ))}
            </div>
          </div>

          {/* Floating Bottom Pill Pagination Bar */}
          <div className="mx-auto flex items-center gap-4 border border-[#76B900]/60 bg-[#161616] px-5 py-2.5 shadow-[4px_4px_0px_#76B900]">
            <span className="font-tech text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              <span className="text-[#76B900]">{activeService.index} / {activeService.total}</span> — {activeService.shortTitle}
            </span>
            <div className="flex items-center gap-1.5">
              {SERVICES.map((s, idx) => (
                <span
                  key={s.id}
                  className={`h-2 transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-7 bg-[#76B900] shadow-[0_0_8px_#76B900]'
                      : 'w-2 bg-white/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Horizontal Swipe-to-Roll Carousel */}
      <div className="lg:hidden py-14 space-y-6">
        <div className="px-4 sm:px-6 flex items-center justify-between gap-2">
          <span className="font-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#76B900] font-bold">
            ✦ 03 // CAPABILITY_ROLL
          </span>
          <span className="font-tech text-[10px] uppercase tracking-[0.14em] text-[#898989]">
            SWIPE CARDS →
          </span>
        </div>

        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-4 sm:px-6 pb-2 no-scrollbar"
        >
          {SERVICES.map((service) => (
            <div key={service.id} className="w-[88vw] sm:w-[82vw] shrink-0 snap-center">
              <ServiceCard
                service={service}
                onSelect={onSelectService}
              />
            </div>
          ))}
        </div>

        {/* Mobile Synced Pill Pagination */}
        <div className="px-4 flex justify-center">
          <div className="inline-flex items-center gap-3 border border-[#76B900]/60 bg-[#161616] px-4 py-2 shadow-[3px_3px_0px_#76B900] max-w-full">
            <span className="font-tech text-[10px] font-bold uppercase tracking-[0.12em] text-white truncate">
              <span className="text-[#76B900]">{mobileActiveService.index} / {mobileActiveService.total}</span> — {mobileActiveService.shortTitle}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              {SERVICES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToMobileCard(idx)}
                  aria-label={`View ${s.shortTitle}`}
                  className={`h-2 transition-all duration-300 cursor-pointer ${
                    idx === mobileIndex
                      ? 'w-5 bg-[#76B900]'
                      : 'w-2 bg-white/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
