import { ArrowRight } from 'lucide-react';

export function PreFooterCta({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="relative z-20 bg-[#F5F0E8] px-4 pb-16 pt-4 sm:px-6 md:pb-24 md:pt-6 md:px-12">
      <div className="mx-auto max-w-[1260px] rounded-3xl sm:rounded-[2rem] border border-[#0A0A0A] bg-[#CC2200] px-5 py-12 sm:px-8 sm:py-16 md:px-16 md:py-24 text-center brutal-shadow relative overflow-hidden">
        {/* Subtle grid accent */}
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(to right, #0A0A0A 1px, transparent 1px), linear-gradient(to bottom, #0A0A0A 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative z-10 flex flex-col items-center space-y-6 sm:space-y-8">
          <span className="rounded-full border border-[#0A0A0A] bg-[#F5F0E8] px-3.5 py-1.5 font-tech text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#0A0A0A]">
            OVERHYPED HUMAN SOLUTIONS // FINAL CALL
          </span>

          <h2 className="max-w-4xl font-editorial font-black uppercase text-[2rem] sm:text-6xl md:text-7xl leading-[0.94] tracking-tight text-white">
            READY TO ELIMINATE THE CONVENTION?
          </h2>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <span className="-rotate-6 border border-white/60 bg-[#0A0A0A] px-3 py-1 font-tech text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5F0E8]">
              NO SAFE DECKS
            </span>

            <button
              type="button"
              onClick={onOpenModal}
              className="group inline-flex items-center gap-3 rounded-full border border-[#0A0A0A] bg-white px-8 py-4 font-tech text-xs md:text-sm font-bold uppercase tracking-[0.14em] text-[#0A0A0A] brutal-shadow transition-all hover:-translate-y-0.5 hover:bg-[#0A0A0A] hover:text-white cursor-pointer"
            >
              <span>Start Your Rebellion</span>
              <ArrowRight className="h-4 w-4 text-[#CC2200] transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="pt-2 font-tech text-[11px] uppercase tracking-[0.18em] text-white/90">
            48-HOUR PROTOTYPE · FOUNDER-LED · 100% CODE OWNERSHIP
          </div>
        </div>
      </div>
    </section>
  );
}
