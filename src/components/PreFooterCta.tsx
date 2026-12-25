import { ArrowRight } from 'lucide-react';

export function PreFooterCta({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="relative z-20 bg-[#FFFFFF] px-4 py-14 sm:px-6 md:py-20 md:px-12 border-t-2 border-[#000000]">
      <div className="mx-auto max-w-[1260px] chamfer-panel border-2 border-[#000000] bg-[#76B900] px-5 py-12 sm:px-8 sm:py-16 md:px-16 md:py-24 text-center brutal-shadow relative overflow-hidden">
        {/* Subtle grid + GTC triangle wireframe accent */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, #000000 1px, transparent 1px), linear-gradient(to bottom, #000000 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative z-10 flex flex-col items-center space-y-6 sm:space-y-8">
          <span className="border-2 border-[#000000] bg-[#000000] px-3.5 py-1.5 font-tech text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#A5DE15]">
            OVERHYPED HUMAN SOLUTIONS // FINAL CALL
          </span>

          <h2 className="max-w-4xl font-display uppercase text-[2.4rem] sm:text-6xl md:text-7xl lg:text-8xl leading-[0.88] tracking-tight text-[#000000]">
            READY TO ELIMINATE THE CONVENTION?
          </h2>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <span className="-rotate-6 border-2 border-[#000000] bg-white px-3 py-1 font-tech text-[10px] font-bold uppercase tracking-[0.18em] text-[#000000]">
              NO SAFE DECKS
            </span>

            <button
              type="button"
              onClick={onOpenModal}
              className="chamfer-btn group inline-flex items-center gap-3 bg-[#000000] px-8 py-4 font-tech text-xs md:text-sm font-bold uppercase tracking-[0.14em] text-[#FFFFFF] transition-all hover:-translate-y-0.5 hover:bg-[#161616] hover:text-[#A5DE15] cursor-pointer"
            >
              <span>Start Your Rebellion</span>
              <ArrowRight className="h-4 w-4 text-[#76B900] group-hover:text-[#A5DE15] transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="pt-2 font-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#000000]/85">
            48-HOUR PROTOTYPE · FOUNDER-LED · 100% CODE OWNERSHIP
          </div>
        </div>
      </div>
    </section>
  );
}
