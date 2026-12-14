import { useRef } from 'react';
import { useRunwayProgress } from '../hooks/useScrollProgress';

export function HeadlineRunwaySection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const progress = useRunwayProgress(runwayRef);

  // Slide horizontally from right (95vw) into center (0vw) as user scrolls
  const slideProgress = Math.max(0, Math.min(1, (progress - 0.15) / 0.65));
  const eased = 1 - Math.pow(1 - slideProgress, 3);
  const translateX = (1 - eased) * 85;

  return (
    <section className="relative z-0 bg-[#F5F0E8]">
      {/* Desktop Horizontal Headline Runway (sits beneath CurtainWipeSection via -mt-[100vh]) */}
      <div ref={runwayRef} className="hidden lg:block h-[220vh] -mt-[100vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center px-12">
          <div className="mx-auto w-full max-w-[1360px]">
            <div className="font-tech text-xs uppercase tracking-[0.22em] text-[#3A3A3A] mb-6">
              ✦ // THE REBELLION BLUEPRINT
            </div>

            <div
              className="will-change-transform"
              style={{
                transform: `translate3d(${translateX}vw, 0, 0)`,
              }}
            >
              <h2 className="font-editorial font-black uppercase text-[clamp(3.6rem,7.2vw,7.4rem)] leading-[0.9] tracking-tight text-[#0A0A0A]">
                WHAT WE BUILD TO{' '}
                <span className="relative inline-block text-[#CC2200]">
                  ELIMINATE
                  <svg
                    className="pointer-events-none absolute -bottom-3 left-0 w-full h-5"
                    viewBox="0 0 420 20"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M4 13C115 3 275 4 416 12"
                      stroke="#CC2200"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M28 18C145 12 280 12 396 16"
                      stroke="#CC2200"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  </svg>
                </span>{' '}
                THE CONVENTION
              </h2>
            </div>

            <div className="mt-12 flex items-center justify-between border-t border-[#0A0A0A]/20 pt-5 font-tech text-xs uppercase tracking-[0.18em] text-[#3A3A3A]">
              <span>OVERHYPED HUMAN SOLUTIONS // CAPABILITY ROLL</span>
              <span className="text-[#CC2200] font-bold">KEEP SCROLLING ↓</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Fallback */}
      <div className="lg:hidden px-4 sm:px-6 py-16 border-b border-[#0A0A0A]">
        <div className="font-tech text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#3A3A3A] mb-4">
          ✦ // THE REBELLION BLUEPRINT
        </div>
        <h2 className="font-editorial font-black uppercase text-[2.15rem] sm:text-5xl leading-[0.94] tracking-tight text-[#0A0A0A]">
          WHAT WE BUILD TO{' '}
          <span className="text-[#CC2200] underline decoration-[#CC2200] decoration-4 underline-offset-4">
            ELIMINATE
          </span>{' '}
          THE CONVENTION
        </h2>
      </div>
    </section>
  );
}
