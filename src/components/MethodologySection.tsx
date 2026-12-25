import { useRef } from 'react';
import { METHODOLOGY_STAGES } from '../data/siteData';
import { useRunwayProgress } from '../hooks/useScrollProgress';

export function MethodologySection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const progress = useRunwayProgress(runwayRef);

  const stageFloat = progress * (METHODOLOGY_STAGES.length - 1);
  const activeIdx = Math.min(
    METHODOLOGY_STAGES.length - 1,
    Math.round(stageFloat)
  );

  return (
    <section
      id="method"
      className="relative z-20 border-t-2 border-[#000000] bg-[#F7F7F7]"
    >
      {/* Desktop 50/50 Sticky Split Crossfade Runway */}
      <div ref={runwayRef} className="hidden lg:block h-[420vh] relative">
        <div className="sticky top-0 h-screen w-full grid grid-cols-2 overflow-hidden">
          {/* Left Light Editorial Narrative Pane */}
          <div className="relative flex flex-col justify-between bg-[#F7F7F7] border-r-2 border-[#000000] p-14 xl:p-20 overflow-hidden">
            <div className="pointer-events-none absolute right-6 bottom-12 font-display text-[10rem] leading-none text-stroke-subtle select-none">
              04
            </div>

            <div className="relative z-10 pt-8 flex items-center justify-between font-tech text-[11px] uppercase tracking-[0.2em]">
              <span className="text-[#549A00] font-bold">
                ✦ 04 // ANTI-CONVENTION METHODOLOGY
              </span>
              <span className="text-[#636363]">4 STAGES</span>
            </div>

            <div className="relative z-10 h-[340px] flex items-center">
              {METHODOLOGY_STAGES.map((stage, idx) => {
                const dist = Math.abs(stageFloat - idx);
                // Crisp non-overlapping crossfade: stage fades completely out before next fades in
                const opacity = Math.max(0, 1 - dist * 2.35);
                const translateY = (stageFloat - idx) * -56;
                const isActive = idx === activeIdx;

                return (
                  <div
                    key={stage.numeral}
                    className={`absolute inset-0 flex flex-col justify-center space-y-5 transition-none ${
                      isActive ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                    style={{
                      opacity,
                      transform: `translate3d(0, ${translateY}px, 0)`,
                      visibility: opacity <= 0.01 ? 'hidden' : 'visible',
                    }}
                  >
                    <div className="inline-flex w-fit items-center gap-2 bg-[#000000] text-[#76B900] px-3 py-1 font-tech text-xs uppercase tracking-[0.2em] font-bold">
                      {stage.title}
                    </div>
                    <h2 className="font-display uppercase text-5xl xl:text-6xl leading-[0.92] tracking-tight text-[#000000]">
                      {stage.headline}
                    </h2>
                    <p className="max-w-lg text-base xl:text-lg leading-relaxed text-[#4B4B4B] font-ui">
                      {stage.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="relative z-10 flex items-center justify-between border-t-2 border-black/15 pt-5 font-tech text-xs uppercase tracking-[0.18em]">
              <span className="font-bold text-[#000000]">
                {METHODOLOGY_STAGES[activeIdx].tag}
              </span>
              <div className="flex gap-1.5">
                {METHODOLOGY_STAGES.map((s, idx) => (
                  <span
                    key={s.numeral}
                    className={`h-2 w-7 transition-colors ${
                      idx === activeIdx ? 'bg-[#76B900]' : 'bg-black/15'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Dark Obsidian Giant Blur-Crossfade Numerals Pane */}
          <div className="relative flex flex-col justify-between bg-[#0C0C0C] dark-tech-grid p-14 xl:p-20 overflow-hidden">
            <div className="pt-8 flex items-center justify-between font-tech text-[11px] uppercase tracking-[0.2em] text-[#898989]">
              <span>PHASE_TELEMETRY</span>
              <span className="text-[#76B900] font-bold">
                {Math.round(progress * 100)}% ROLLED
              </span>
            </div>

            <div className="relative flex-1 flex items-center justify-center">
              {METHODOLOGY_STAGES.map((stage, idx) => {
                const dist = Math.abs(stageFloat - idx);
                const opacity = Math.max(0, 1 - dist * 1.45);
                const blurPx = Math.min(18, dist * 16);
                const scale = 1 - Math.min(0.18, dist * 0.14);

                return (
                  <div
                    key={stage.numeral}
                    className="absolute select-none font-display text-[#76B900] leading-none tracking-tighter drop-shadow-[0_0_32px_rgba(118,185,0,0.28)]"
                    style={{
                      fontSize: 'clamp(12rem, 23vw, 24rem)',
                      opacity,
                      filter: `blur(${blurPx}px)`,
                      transform: `scale(${scale})`,
                    }}
                  >
                    {stage.numeral}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-5 font-tech text-xs text-[#898989]">
              <span className="text-[#A5DE15] font-bold">
                {'>'} {METHODOLOGY_STAGES[activeIdx].signal}
              </span>
              <span>NO RETAINERS // FULL OWNERSHIP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Fallback */}
      <div className="lg:hidden px-4 sm:px-6 py-14 space-y-5">
        <div className="flex items-center justify-between font-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
          <span className="text-[#549A00] font-bold">
            ✦ 04 // ANTI-CONVENTION METHODOLOGY
          </span>
          <span className="text-[#636363]">4 STAGES</span>
        </div>
        {METHODOLOGY_STAGES.map((stage) => (
          <div
            key={stage.numeral}
            className="chamfer-panel border-2 border-[#000000] bg-white p-5 sm:p-6 space-y-3 brutal-shadow-sm"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-display text-5xl text-[#76B900]">
                {stage.numeral}
              </span>
              <span className="bg-[#000000] text-white px-2 py-0.5 font-tech text-[10px] uppercase tracking-[0.16em]">
                {stage.title}
              </span>
            </div>
            <h3 className="font-display uppercase text-3xl text-[#000000]">
              {stage.headline}
            </h3>
            <p className="text-sm text-[#4B4B4B] leading-relaxed font-ui">
              {stage.description}
            </p>
            <div className="border-t border-black/15 pt-2.5 font-tech text-[10px] text-[#549A00] font-bold">
              {'>'} {stage.signal}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
