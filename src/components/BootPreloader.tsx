import { useEffect, useState } from 'react';

const BOOT_LOGS = [
  'PURGING CORPORATE BOILERPLATE...',
  'DISMANTLING SAFE TEMPLATES...',
  'MOUNTING SCROLL-TO-ROLL ENGINE...',
  'OVERHYPED HUMAN SOLUTIONS // READY.',
];

export function BootPreloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let pct = 0;
    const interval = setInterval(() => {
      pct += Math.random() * 24 + 16;
      if (pct >= 100) {
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setExiting(true), 180);
        setTimeout(() => onDone(), 650);
      } else {
        setProgress(Math.min(99, Math.floor(pct)));
      }
    }, 95);

    return () => clearInterval(interval);
  }, [onDone]);

  const activeLogIndex = Math.min(
    BOOT_LOGS.length - 1,
    Math.floor((progress / 100) * BOOT_LOGS.length)
  );

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#F5F0E8] px-6 py-8 md:px-12 md:py-10 border-b border-[#0A0A0A] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="flex items-center justify-between font-tech text-[11px] uppercase tracking-[0.2em] text-[#0A0A0A]">
        <span>OVERHYPED HUMAN SOLUTIONS // BOOT SEQUENCE</span>
        <span className="text-[#CC2200]">REV 2.6.0</span>
      </div>

      <div className="max-w-3xl">
        <p className="font-tech text-xs uppercase tracking-[0.18em] text-[#CC2200] mb-3">
          {'>'} {BOOT_LOGS[activeLogIndex]}
        </p>
        <div className="font-editorial text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-[0.95] text-[#0A0A0A]">
          ELIMINATE THE <span className="text-[#CC2200] italic">CONVENTION.</span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between font-tech text-xs text-[#0A0A0A]">
          <span>CONVENTION_PURGE</span>
          <span className="text-[#CC2200] font-bold">{progress}%</span>
        </div>
        <div className="h-[3px] w-full bg-[#0A0A0A]/15 overflow-hidden">
          <div
            className="h-full bg-[#CC2200] transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
