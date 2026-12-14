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
      <div className="flex flex-col justify-between bg-[#F5F0E8] p-8 md:p-14 lg:p-16 lg:border-r border-[#0A0A0A]">
        <div className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#CC2200] font-bold">
          ✦ 01 // ANTI-CONVENTION MANIFESTO
        </div>

        <div className="my-auto py-8 space-y-6">
          <h2 className="font-editorial font-black uppercase text-4xl md:text-5xl xl:text-6xl leading-[0.95] tracking-tight text-[#0A0A0A]">
            WE DON&apos;T POLISH THE STATUS QUO.{' '}
            <span className="text-[#CC2200] italic">WE ELIMINATE IT.</span>
          </h2>
          <p className="max-w-lg text-base md:text-lg leading-relaxed text-[#3A3A3A] font-ui">
            Every category settles into polite boredom—identical hero layouts, timid copy,
            bloated SaaS stacks. We break the pattern deliberately so your product owns the
            room before a single word is read.
          </p>

          {/* Hexagonal Tech Pills */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {REBEL_PILLS.map((pill) => (
              <span
                key={pill}
                className="hex-pill bg-[#0A0A0A] text-[#F5F0E8] px-5 py-2 font-tech text-[10px] font-bold uppercase tracking-[0.16em]"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        <div className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#3A3A3A]">
          SCROLL TO WIPE CURTAIN → REVEAL ARCHITECTURE
        </div>
      </div>

      {/* Right Crisp White Pane with Dark Terminal Card */}
      <div className="flex items-center justify-center bg-white p-8 md:p-14 lg:p-16">
        <div className="w-full max-w-lg rounded-2xl border border-[#0A0A0A] bg-[#0A0A0A] text-[#F5F0E8] p-6 md:p-8 brutal-shadow-red">
          <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#CC2200]" />
              <span className="h-3 w-3 rounded-full bg-[#F5F0E8]/40" />
              <span className="h-3 w-3 rounded-full bg-[#F5F0E8]/20" />
            </div>
            <div className="flex items-center gap-1.5 font-tech text-[11px] text-white/60">
              <Terminal className="h-3.5 w-3.5 text-[#CC2200]" />
              <span>ohs-cli // convention-purge</span>
            </div>
          </div>

          <div className="space-y-3 font-tech text-xs md:text-sm leading-relaxed">
            <p className="text-white/60">
              <span className="text-[#CC2200]">$</span> ohs audit --target=&quot;industry-standard&quot;
            </p>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3.5 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-white/70">GENERIC_SAAS_GRID</span>
                <span className="text-[#CC2200] font-bold">[DELETED]</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">COMMITTEE_BUZZWORDS</span>
                <span className="text-[#CC2200] font-bold">[PURGED]</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">SIX_WEEK_DISCOVERY_DECK</span>
                <span className="text-[#CC2200] font-bold">[SKIPPED]</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 mt-2">
                <span className="text-white">OVERHYPED_HUMAN_ENGINE</span>
                <span className="text-emerald-400 font-bold">[ACTIVE // 60FPS]</span>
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
