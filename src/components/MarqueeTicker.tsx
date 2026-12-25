import { MARQUEE_ITEMS } from '../data/siteData';

export function MarqueeTicker() {
  const track = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative z-30 w-full overflow-hidden bg-[#F7F7F7] py-6 sm:py-8 border-b-2 border-[#000000]">
      {/* Tape 1: Dark Obsidian ribbon slanted -1.6deg */}
      <div className="-rotate-[1.6deg] scale-105 bg-[#000000] border-y-2 border-[#000000] py-3 shadow-[0_6px_18px_rgba(0,0,0,0.18)]">
        <div className="animate-ohs-marquee flex items-center gap-8 whitespace-nowrap">
          {track.map((item, idx) => (
            <div key={`dark-${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-display text-lg md:text-xl uppercase tracking-[0.1em] text-[#FFFFFF]">
                {item}
              </span>
              <span className="text-[#76B900] text-sm" aria-hidden="true">
                ◆
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tape 2: Electric NVIDIA Green ribbon slanted +1.4deg */}
      <div className="-mt-3 rotate-[1.4deg] scale-105 bg-[#76B900] border-y-2 border-[#000000] py-2.5 shadow-[0_6px_18px_rgba(0,0,0,0.14)]">
        <div className="animate-ohs-marquee-reverse flex items-center gap-8 whitespace-nowrap">
          {track.map((item, idx) => (
            <div key={`green-${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-tech text-xs md:text-sm font-bold uppercase tracking-[0.22em] text-[#000000]">
                {item}
              </span>
              <span className="text-[#000000] text-xs font-bold" aria-hidden="true">
                //
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
