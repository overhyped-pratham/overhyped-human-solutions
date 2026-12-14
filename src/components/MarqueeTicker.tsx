import { MARQUEE_ITEMS } from '../data/siteData';

export function MarqueeTicker() {
  const track = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative z-30 w-full overflow-hidden border-b border-[#0A0A0A] bg-white py-4">
      <div className="animate-ohs-marquee flex items-center gap-8 whitespace-nowrap">
        {track.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-tech text-xs md:text-sm font-bold uppercase tracking-[0.22em] text-[#0A0A0A]">
              {item}
            </span>
            <span className="text-[#CC2200] text-sm" aria-hidden="true">
              ◆
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
