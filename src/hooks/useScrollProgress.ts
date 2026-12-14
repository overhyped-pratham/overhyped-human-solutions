import { useEffect, useState, type RefObject } from 'react';

/**
 * Tracks normalized vertical scroll progress [0, 1] through a tall sticky runway element.
 * Progress is 0 when the container top hits the viewport top, and 1 when the container
 * bottom reaches the viewport bottom.
 */
export function useRunwayProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) {
        setProgress(0);
        return;
      }
      const raw = -rect.top / totalScrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress((prev) => (Math.abs(prev - clamped) > 0.0005 ? clamped : prev));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref]);

  return progress;
}

/**
 * Tracks current vertical scroll position and normalized velocity for kinetic visuals.
 */
export function useScrollKinematics() {
  const [kinematics, setKinematics] = useState({ y: 0, velocity: 0 });

  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = performance.now();
    let rafId = 0;
    let decayId = 0;

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const now = performance.now();
        const y = window.scrollY;
        const dt = Math.max(16, now - lastT);
        const vel = Math.min(40, Math.abs(y - lastY) / (dt / 16));
        lastY = y;
        lastT = now;
        setKinematics({ y, velocity: vel });
      });
    };

    const decay = () => {
      setKinematics((prev) =>
        prev.velocity > 0.08
          ? { ...prev, velocity: prev.velocity * 0.9 }
          : prev.velocity === 0
            ? prev
            : { ...prev, velocity: 0 }
      );
      decayId = requestAnimationFrame(decay);
    };

    decayId = requestAnimationFrame(decay);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(decayId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return kinematics;
}
