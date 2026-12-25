import { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'hero', num: '01', label: 'OPENING' },
  { id: 'manifesto', num: '02', label: 'MANIFESTO' },
  { id: 'capabilities', num: '03', label: 'CAPABILITIES' },
  { id: 'method', num: '04', label: 'METHOD' },
  { id: 'edge', num: '05', label: 'UNFAIR EDGE' },
  { id: 'faq', num: '06', label: 'OBJECTIONS' },
  { id: 'founder', num: '07', label: 'ARCHITECT' },
  { id: 'contact', num: '08', label: 'NODE GRAPH' },
];

export function ChapterRail({ onScrollTo }: { onScrollTo: (id: string) => void }) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.42;
      let current = 0;
      CHAPTERS.forEach((ch, idx) => {
        const el = document.getElementById(ch.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid) {
          current = idx;
        }
      });
      setActiveIdx(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentChapter = CHAPTERS[activeIdx];

  return (
    <aside
      aria-label="Chapter progress rail"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 pointer-events-none"
    >
      <div className="pointer-events-auto flex flex-col items-end gap-2 bg-[#0C0C0C]/90 border border-[#76B900]/40 px-2.5 py-3 backdrop-blur-md shadow-[3px_3px_0px_#76B900]">
        <div className="font-tech text-[9px] font-bold uppercase tracking-[0.18em] text-[#76B900] pb-1 border-b border-white/10">
          {currentChapter.num} / 08
        </div>

        <div className="flex flex-col items-center gap-1.5 py-1">
          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onScrollTo(`#${ch.id}`)}
                title={`${ch.num} — ${ch.label}`}
                aria-label={`Jump to chapter ${ch.num} ${ch.label}`}
                className="group relative flex items-center justify-center p-0.5 cursor-pointer"
              >
                <span
                  className={`block transition-all duration-300 ${
                    isActive
                      ? 'h-5 w-1.5 bg-[#76B900] shadow-[0_0_8px_#76B900]'
                      : 'h-2 w-1.5 bg-white/25 group-hover:bg-[#A5DE15]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="[writing-mode:vertical-rl] rotate-180 font-tech text-[9px] uppercase tracking-[0.2em] text-white/75 pt-1">
          {currentChapter.label}
        </div>
      </div>
    </aside>
  );
}
