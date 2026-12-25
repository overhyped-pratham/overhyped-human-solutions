import { useRef } from 'react';
import { useRunwayProgress } from '../hooks/useScrollProgress';

export function HeadlineRunwaySection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const progress = useRunwayProgress(runwayRef);

  // Slide horizontally from right (85vw) into center (0vw) as user scrolls
  const slideProgress = Math.max(0, Math.min(1, (progress - 0.15) / 0.65));
  const eased = 1 - Math.pow(1 - slideProgress, 3);
  const translateX = (1 - eased) * 85;

  return (
    <section className="relative z-0 bg-[#FFFFFF] paper-grid">
      {/* Desktop Horizontal Headline Runway (sits beneath CurtainWipeSection via -mt-[100vh]) */}
      <div ref={runwayRef} className="hidden lg:block h-[220vh] -mt-[100vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center px-12">
          <div className="mx-auto w-full max-w-[1360px]">
            <div className="flex items-center gap-3 font-tech text-xs uppercase tracking-[0.22em] text-[#636363] mb-6">
              <span className="bg-[#76B900] text-[#000000] px-2 py-0.5 font-bold">
                03
              </span>
              <span>// THE REBELLION BLUEPRINT</span>
            </div>

            <div
              className="will-change-transform"
              style={{
                transform: `translate3d(${translateX}vw, 0, 0)`,
              }}
            >
              <h2 className="font-display uppercase text-[clamp(4rem,8vw,8.5rem)] leading-[0.88] tracking-tight text-[#000000]">
                WHAT WE BUILD TO{' '}
                <span className="relative inline-block text-[#76B900]">
                  ELIMINATE
                  <svg
                    className="pointer-events-none absolute -bottom-3 left-0 w-full h-5"
                    viewBox="0 0 420 20"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M4 13C115 3 275 4 416 12"
                      stroke="#76B900"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M28 18C145 12 280 12 396 16"
                      stroke="#000000"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                  </svg>
                </span>{' '}
                <span className="text-stroke-ink">THE CONVENTION</span>
              </h2>
            </div>

            <div className="mt-12 flex items-center justify-between border-t-2 border-[#000000] pt-5 font-tech text-xs uppercase tracking-[0.18em] text-[#636363]">
              <span>OVERHYPED HUMAN SOLUTIONS // CAPABILITY ROLL</span>
              <span className="text-[#549A00] font-bold">KEEP SCROLLING ↓</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Fallback */}
      <div className="lg:hidden px-4 sm:px-6 py-16 border-b-2 border-[#000000]">
        <div className="font-tech text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#549A00] font-bold mb-4">
          03 // THE REBELLION BLUEPRINT
        </div>
        <h2 className="font-display uppercase text-[2.5rem] sm:text-5xl leading-[0.9] tracking-tight text-[#000000]">
          WHAT WE BUILD TO{' '}
          <span className="text-[#76B900] underline decoration-[#000000] decoration-4 underline-offset-4">
            ELIMINATE
          </span>{' '}
          THE CONVENTION
        </h2>
      </div>
    </section>
  );
}
