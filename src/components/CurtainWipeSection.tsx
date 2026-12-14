import { useRef } from 'react';
import { Terminal } from 'lucide-react';
import { useRunwayProgress } from '../hooks/useScrollProgress';

const REBEL_PILLS = [
  'ZERO TEMPLATES',
  'FIRST PRINCIPLES',
  'ANTI-AGENCY',
  '60FPS KINETICS',
  'AI-NATIVE',
  'FOUNDER-LED',
];

function ManifestoSplitContent() {
  return (
    <div className="grid h-full w-full grid-cols-1 lg:grid-cols-2 border-b border-[#0A0A0A]">
      {/* Left Warm Paper Pane */}
      <div className="flex flex-col justify-between bg-[#F5F0E8] px-4 py-12 sm:p-8 md:p-14 lg:p-16 lg:border-r border-[#0A0A0A]">
        <div className="font-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#CC2200] font-bold">
          ✦ 01 // ANTI-CONVENTION MANIFESTO
        </div>

        <div className="my-auto py-6 sm:py-8 space-y-5 sm:space-y-6">
          <h2 className="font-editorial font-black uppercase text-[2rem] sm:text-4xl md:text-5xl xl:text-6xl leading-[0.95] tracking-tight text-[#0A0A0A]">
            WE DON&apos;T POLISH THE STATUS QUO.{' '}
            <span className="text-[#CC2200] italic">WE ELIMINATE IT.</span>
          </h2>
          <p className="max-w-lg text-sm sm:text-base md:text-lg leading-relaxed text-[#3A3A3A] font-ui">
            Every category settles into polite boredom—identical hero layouts, timid copy,
            bloated SaaS stacks. We break the pattern deliberately so your product owns the
            room before a single word is read.
          </p>

          {/* Hexagonal Tech Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {REBEL_PILLS.map((pill) => (
              <span
                key={pill}
                className="hex-pill bg-[#0A0A0A] text-[#F5F0E8] px-4 py-1.5 sm:px-5 sm:py-2 font-tech text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em]"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        <div className="font-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#3A3A3A]">
          SCROLL TO WIPE CURTAIN → REVEAL ARCHITECTURE
        </div>
      </div>

      {/* Right Crisp White Pane with Dark Terminal Card */}
      <div className="flex items-center justify-center bg-white px-4 py-10 sm:p-8 md:p-14 lg:p-16 border-t border-[#0A0A0A] lg:border-t-0">
        <div className="w-full max-w-lg rounded-2xl border border-[#0A0A0A] bg-[#0A0A0A] text-[#F5F0E8] p-4 sm:p-6 md:p-8 brutal-shadow-red">
          <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3.5 sm:pb-4 mb-4 sm:mb-5">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#CC2200]" />
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#F5F0E8]/40" />
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#F5F0E8]/20" />
            </div>
            <div className="flex items-center gap-1.5 font-tech text-[10px] sm:text-[11px] text-white/60">
              <Terminal className="h-3.5 w-3.5 text-[#CC2200]" />
              <span>ohs-cli // convention-purge</span>
            </div>
          </div>

          <div className="space-y-3 font-tech text-[11px] sm:text-xs md:text-sm leading-relaxed">
            <p className="text-white/60 break-all">
              <span className="text-[#CC2200]">$</span> ohs audit --target=&quot;industry-standard&quot;
            </p>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3 sm:p-3.5 space-y-1.5 text-[10px] sm:text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-white/70 truncate">GENERIC_SAAS_GRID</span>
                <span className="text-[#CC2200] font-bold shrink-0">[DELETED]</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-white/70 truncate">COMMITTEE_BUZZWORDS</span>
                <span className="text-[#CC2200] font-bold shrink-0">[PURGED]</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-white/70 truncate">SIX_WEEK_DISCOVERY_DECK</span>
                <span className="text-[#CC2200] font-bold shrink-0">[SKIPPED]</span>
              </div>
              <div className="flex justify-between gap-2 border-t border-white/10 pt-2 mt-2">
                <span className="text-white truncate">OVERHYPED_HUMAN_ENGINE</span>
                <span className="text-emerald-400 font-bold shrink-0">[ACTIVE // 60FPS]</span>
              </div>
            </div>
            <p className="pt-2 text-white/80">
              <span className="text-emerald-400">✔</span> Output:{' '}
              <span className="text-white font-semibold">
                Category-of-one interface &amp; autonomous ops ready for roll.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CurtainWipeSection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const progress = useRunwayProgress(runwayRef);

  // Hold briefly at 0..0.18 so user reads the split, then wipe left 0vw -> -105vw
  const wipeProgress = Math.max(0, Math.min(1, (progress - 0.14) / 0.82));
  const eased = 1 - Math.pow(1 - wipeProgress, 2);
  const translateX = -eased * 105;

  return (
    <section id="manifesto" className="relative z-20">
      {/* Desktop Sticky Curtain Wipe Runway */}
      <div ref={runwayRef} className="hidden lg:block h-[210vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none">
          <div
            className="h-full w-full will-change-transform pointer-events-auto"
            style={{
              transform: `translate3d(${translateX}vw, 0, 0)`,
            }}
          >
            <ManifestoSplitContent />
          </div>
        </div>
      </div>

      {/* Mobile Stacked Fallback */}
      <div className="lg:hidden">
        <ManifestoSplitContent />
      </div>
    </section>
  );
}
