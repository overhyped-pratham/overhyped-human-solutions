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
      className="relative z-20 border-t border-[#0A0A0A] bg-[#F5F0E8]"
    >
      {/* Desktop 50/50 Sticky Split Crossfade Runway */}
      <div ref={runwayRef} className="hidden lg:block h-[420vh] relative">
        <div className="sticky top-0 h-screen w-full grid grid-cols-2 overflow-hidden">
          {/* Left Cream Narrative Pane */}
          <div className="relative flex flex-col justify-between bg-[#F5F0E8] border-r border-[#0A0A0A] p-14 xl:p-20">
            <div className="pt-8 flex items-center justify-between font-tech text-[11px] uppercase tracking-[0.2em]">
              <span className="text-[#CC2200] font-bold">
                ✦ // ANTI-CONVENTION METHODOLOGY
              </span>
              <span className="text-[#3A3A3A]">4 STAGES</span>
            </div>

            <div className="relative h-[340px] flex items-center">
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
                    <div className="font-tech text-xs uppercase tracking-[0.2em] text-[#CC2200] font-bold">
                      {stage.title}
                    </div>
                    <h2 className="font-editorial font-black uppercase text-5xl xl:text-6xl leading-[0.94] tracking-tight text-[#0A0A0A]">
                      {stage.headline}
                    </h2>
                    <p className="max-w-lg text-base xl:text-lg leading-relaxed text-[#3A3A3A] font-ui">
                      {stage.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-[#0A0A0A]/20 pt-5 font-tech text-xs uppercase tracking-[0.18em]">
              <span className="font-bold text-[#0A0A0A]">
                {METHODOLOGY_STAGES[activeIdx].tag}
              </span>
              <div className="flex gap-1.5">
                {METHODOLOGY_STAGES.map((s, idx) => (
                  <span
                    key={s.numeral}
                    className={`h-2 w-6 transition-colors ${
                      idx === activeIdx ? 'bg-[#CC2200]' : 'bg-[#0A0A0A]/15'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right White Giant Blur-Crossfade Numerals Pane */}
          <div className="relative flex flex-col justify-between bg-white p-14 xl:p-20 overflow-hidden">
            <div className="pt-8 flex items-center justify-between font-tech text-[11px] uppercase tracking-[0.2em] text-[#3A3A3A]">
              <span>PHASE_TELEMETRY</span>
              <span className="text-[#0A0A0A] font-bold">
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
                    className="absolute select-none font-tech font-bold text-[#CC2200] leading-none tracking-tighter"
                    style={{
                      fontSize: 'clamp(11rem, 21vw, 22rem)',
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

            <div className="flex items-center justify-between border-t border-[#0A0A0A]/20 pt-5 font-tech text-xs text-[#3A3A3A]">
              <span className="text-[#CC2200] font-bold">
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
          <span className="text-[#CC2200] font-bold">
            ✦ // ANTI-CONVENTION METHODOLOGY
          </span>
          <span className="text-[#3A3A3A]">4 STAGES</span>
        </div>
        {METHODOLOGY_STAGES.map((stage) => (
          <div
            key={stage.numeral}
            className="rounded-2xl border border-[#0A0A0A] bg-white p-5 sm:p-6 space-y-3 brutal-shadow-sm"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-tech text-4xl font-bold text-[#CC2200]">
                {stage.numeral}
              </span>
              <span className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#3A3A3A]">
                {stage.title}
              </span>
            </div>
            <h3 className="font-editorial font-black uppercase text-2xl text-[#0A0A0A]">
              {stage.headline}
            </h3>
            <p className="text-sm text-[#3A3A3A] leading-relaxed font-ui">
              {stage.description}
            </p>
            <div className="border-t border-[#0A0A0A]/10 pt-2.5 font-tech text-[10px] text-[#CC2200] font-bold">
              {'>'} {stage.signal}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
