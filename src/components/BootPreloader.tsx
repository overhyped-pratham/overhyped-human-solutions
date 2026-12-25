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
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#000000] px-6 py-8 md:px-12 md:py-10 border-b-2 border-[#76B900] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] dark-tech-grid ${
        exiting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="flex items-center justify-between font-tech text-[11px] uppercase tracking-[0.2em] text-[#FFFFFF]/80">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 bg-[#76B900] animate-pulse" />
          OVERHYPED HUMAN SOLUTIONS // VOL. 01
        </span>
        <span className="text-[#76B900] font-bold">REV 2.6.0</span>
      </div>

      <div className="max-w-4xl">
        <p className="font-tech text-xs uppercase tracking-[0.18em] text-[#A5DE15] mb-3">
          {'>'} {BOOT_LOGS[activeLogIndex]}
        </p>
        <div className="font-display text-5xl sm:text-7xl md:text-8xl uppercase tracking-tight leading-[0.9] text-[#FFFFFF]">
          ELIMINATE THE{' '}
          <span className="font-serif-italic italic text-[#76B900] lowercase tracking-normal">
            convention.
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between font-tech text-xs text-[#FFFFFF]/80">
          <span>CONVENTION_PURGE</span>
          <span className="text-[#76B900] font-bold">{progress}%</span>
        </div>
        <div className="h-[4px] w-full bg-[#222222] overflow-hidden">
          <div
            className="h-full bg-[#76B900] shadow-[0_0_16px_#76B900] transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
