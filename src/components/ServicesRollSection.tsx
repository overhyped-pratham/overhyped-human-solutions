import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceCardData } from '../data/siteData';
import { useRunwayProgress } from '../hooks/useScrollProgress';

interface ServicesRollSectionProps {
  onSelectService: (service: ServiceCardData) => void;
}

function ServiceIcon({ type }: { type: ServiceCardData['iconType'] }) {
  if (type === 'prism') {
    return (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <polygon
          points="28,4 52,46 4,46"
          stroke="#CC2200"
          strokeWidth="2"
          fill="#CC2200"
          fillOpacity="0.06"
        />
        <line x1="28" y1="4" x2="28" y2="46" stroke="#CC2200" strokeWidth="1.5" />
        <circle cx="28" cy="30" r="6" stroke="#0A0A0A" strokeWidth="2" fill="#F5F0E8" />
      </svg>
    );
  }
  if (type === 'circuit') {
    return (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <rect
          x="14"
          y="14"
          width="28"
          height="28"
          rx="4"
          stroke="#CC2200"
          strokeWidth="2"
          fill="#CC2200"
          fillOpacity="0.06"
        />
        <circle cx="28" cy="28" r="5" fill="#CC2200" />
        <path
          d="M28 4V14M28 42V52M4 28H14M42 28H52M11 11L17 17M39 39L45 45"
          stroke="#0A0A0A"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <ellipse
        cx="28"
        cy="28"
        rx="22"
        ry="10"
        transform="rotate(-25 28 28)"
        stroke="#CC2200"
        strokeWidth="2"
      />
      <ellipse
        cx="28"
        cy="28"
        rx="22"
        ry="10"
        transform="rotate(25 28 28)"
        stroke="#0A0A0A"
        strokeWidth="2"
      />
      <circle cx="28" cy="28" r="5" fill="#CC2200" />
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
    <article className="relative flex w-full shrink-0 overflow-hidden rounded-3xl border border-[#0A0A0A] bg-white brutal-shadow lg:w-[760px] xl:w-[820px]">
      {/* Rotated Vertical Left Spine Label */}
      <div className="hidden sm:flex w-12 shrink-0 items-center justify-center border-r border-[#0A0A0A] bg-[#F5F0E8]">
        <span className="-rotate-90 whitespace-nowrap font-tech text-[10px] font-bold uppercase tracking-[0.24em] text-[#0A0A0A]">
          {service.spineLabel}
        </span>
      </div>

      {/* Main Card Body */}
      <div className="flex flex-1 flex-col justify-between p-7 md:p-10">
        <div className="flex items-start justify-between gap-4">
          <ServiceIcon type={service.iconType} />
          <div className="text-right">
            <span className="font-tech text-xs font-bold tracking-[0.18em] text-[#CC2200]">
              {service.index} / {service.total}
            </span>
            <div className="mt-1 font-tech text-[10px] uppercase tracking-[0.14em] text-[#3A3A3A]">
              {service.outcomeMetric}
            </div>
          </div>
        </div>

        <div className="my-6 space-y-4">
          <h3 className="font-editorial font-black uppercase text-2xl sm:text-3xl md:text-4xl leading-[0.98] tracking-tight text-[#0A0A0A]">
            {service.title}
          </h3>
          <p className="text-sm md:text-base leading-relaxed text-[#3A3A3A] font-ui max-w-xl">
            {service.tagline}
          </p>
        </div>

        <div className="border-t border-[#0A0A0A]/15 pt-5">
          <div className="font-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#0A0A0A] mb-3">
            PRACTICE OFFERINGS
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
            {service.offerings.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs md:text-sm text-[#0A0A0A] font-ui"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#CC2200]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onSelect(service)}
              className="group inline-flex items-center gap-2 font-tech text-xs font-bold uppercase tracking-[0.16em] text-[#CC2200] hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <span>INSPECT BLUEPRINT</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <span className="font-tech text-[10px] uppercase tracking-[0.14em] text-[#3A3A3A]">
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
  const progress = useRunwayProgress(runwayRef);

  // Horizontal roll across the 3 cards: starts slightly right (12vw) and rolls to -118vw
  const translateX = 12 - progress * 126;
  const activeIndex = Math.min(
    SERVICES.length - 1,
    Math.floor(progress * SERVICES.length * 0.99)
  );
  const activeService = SERVICES[activeIndex];

  return (
    <section
      id="capabilities"
      className="relative z-20 bg-white border-t border-[#0A0A0A]"
    >
      {/* Desktop Horizontal Card Roll Runway */}
      <div ref={runwayRef} className="hidden lg:block h-[330vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-12">
          <div className="mx-auto w-full max-w-[1360px] px-12 flex items-center justify-between pt-8">
            <span className="font-tech text-xs uppercase tracking-[0.2em] text-[#CC2200] font-bold">
              ✦ // CAPABILITY_ROLL
            </span>
            <span className="font-tech text-xs uppercase tracking-[0.18em] text-[#3A3A3A]">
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
          <div className="mx-auto flex items-center gap-4 rounded-full border border-[#0A0A0A] bg-[#F5F0E8] px-5 py-2.5 brutal-shadow-sm">
            <span className="font-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]">
              {activeService.index} / {activeService.total} — {activeService.shortTitle}
            </span>
            <div className="flex items-center gap-1.5">
              {SERVICES.map((s, idx) => (
                <span
                  key={s.id}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-6 bg-[#CC2200]'
                      : 'w-2 bg-[#0A0A0A]/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Vertical Stack */}
      <div className="lg:hidden px-6 py-16 space-y-8">
        <div className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#CC2200] font-bold">
          ✦ // CAPABILITY_ROLL
        </div>
        {SERVICES.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onSelect={onSelectService}
          />
        ))}
      </div>
    </section>
  );
}
