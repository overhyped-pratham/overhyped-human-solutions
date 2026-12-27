import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowRight, Cpu, Sparkles } from 'lucide-react';
import { HERO_TAGLINES } from '../data/siteData';
import { useScrollKinematics } from '../hooks/useScrollProgress';

interface HeroSectionProps {
  onOpenModal: () => void;
  onScrollTo: (id: string) => void;
}

export function HeroSection({ onOpenModal, onScrollTo }: HeroSectionProps) {
  const headlineRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerTiltRef = useRef({ x: 0, y: 0 });
  const { y: scrollY, velocity } = useScrollKinematics();
  const velocityRef = useRef(0);
  velocityRef.current = velocity;

  const [taglineIndex, setTaglineIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // GSAP Headline Entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.15,
      });
    }, headlineRef);
    return () => ctx.revert();
  }, []);

  // Typewriter Effect
  useEffect(() => {
    const current = HERO_TAGLINES[taglineIndex];
    const speed = isDeleting ? 35 : 65;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText.length < current.length) {
        setTypedText(current.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === current.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(current.slice(0, typedText.length - 1));
      } else if (isDeleting && typedText.length === 0) {
        setIsDeleting(false);
        setTaglineIndex((prev) => (prev + 1) % HERO_TAGLINES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, taglineIndex]);

  // Kinetic System Index Canvas (Skyline Signal Bars + Dashed Target Crosshair + Scroll Reactivity)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let angle = 0;
    let phase = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) {
        animId = requestAnimationFrame(render);
        return;
      }
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const boost = velocityRef.current * 0.012;
      angle += 0.008 + boost;
      phase += 0.025 + boost * 1.4;

      const tiltX = pointerTiltRef.current.x * 10;
      const tiltY = pointerTiltRef.current.y * 8;
      const cx = w / 2 + tiltX;
      const cy = h * 0.48 + tiltY;
      const baseLineY = h * 0.78;

      // Baseline horizontal telemetry tracks
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w * 0.08, baseLineY);
      ctx.lineTo(w * 0.92, baseLineY);
      ctx.moveTo(w * 0.08, baseLineY + 10);
      ctx.lineTo(w * 0.92, baseLineY + 10);
      ctx.stroke();

      // Animated skyline signal bars (left & right clusters)
      const bars = [
        { x: 0.13, bw: 0.055, baseH: 0.22, waveOffset: 0.0 },
        { x: 0.21, bw: 0.068, baseH: 0.34, waveOffset: 1.1 },
        { x: 0.30, bw: 0.052, baseH: 0.16, waveOffset: 2.3 },
        { x: 0.64, bw: 0.060, baseH: 0.28, waveOffset: 3.2 },
        { x: 0.73, bw: 0.072, baseH: 0.38, waveOffset: 4.4 },
        { x: 0.83, bw: 0.048, baseH: 0.19, waveOffset: 5.1 },
      ];

      const peakPoints: { x: number; y: number }[] = [];
      bars.forEach((bar) => {
        const pulse = Math.sin(phase + bar.waveOffset) * 0.035 + Math.min(0.08, velocityRef.current * 0.004);
        const bh = Math.max(0.08, bar.baseH + pulse) * h;
        const bx = bar.x * w;
        const bw = bar.bw * w;
        const by = baseLineY - bh;

        // Dark charcoal bar body with subtle top highlight
        const grad = ctx.createLinearGradient(bx, by, bx, baseLineY);
        grad.addColorStop(0, 'rgba(118, 185, 0, 0.24)');
        grad.addColorStop(0.25, 'rgba(255, 255, 255, 0.10)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.03)');
        ctx.fillStyle = grad;
        ctx.fillRect(bx, by, bw, bh);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx, by, bw, bh);

        peakPoints.push({ x: bx, y: by });
      });

      // Signal connector lines from tall left & right peaks to crosshair core
      const leftPeak = peakPoints[1];
      const rightPeak = peakPoints[4];
      const outerR = Math.min(w, h) * 0.22;

      if (leftPeak && rightPeak) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(leftPeak.x, leftPeak.y);
        ctx.lineTo(cx - outerR, cy - outerR * 0.06);
        ctx.moveTo(rightPeak.x, rightPeak.y);
        ctx.lineTo(cx + outerR, cy - outerR * 0.04);
        ctx.stroke();

        // Glowing endpoint nodes on bar peaks
        ctx.fillStyle = '#76B900';
        ctx.beginPath();
        ctx.arc(leftPeak.x, leftPeak.y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(rightPeak.x, rightPeak.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Vertical NVIDIA green stem from crosshair bottom to baseline
      ctx.strokeStyle = '#76B900';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy + outerR);
      ctx.lineTo(cx, baseLineY + 18);
      ctx.stroke();

      // Subtle ambient radial green glow behind core
      const coreGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, outerR * 1.4);
      coreGlow.addColorStop(0, 'rgba(118, 185, 0, 0.22)');
      coreGlow.addColorStop(1, 'rgba(118, 185, 0, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR * 1.4, 0, Math.PI * 2);
      ctx.fill();

      // Outer dashed NVIDIA green ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle * 0.55);
      ctx.strokeStyle = '#76B900';
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, outerR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Inner counter-rotating dashed white ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-angle * 0.85);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, outerR * 0.62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Central solid pulsing NVIDIA green core dot
      const pulseR = outerR * (0.28 + Math.sin(phase * 1.6) * 0.025);
      ctx.fillStyle = '#76B900';
      ctx.shadowColor = '#76B900';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerTiltRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  const liveRpm = Math.round(24 + velocity * 14);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-[#FFFFFF] paper-grid pt-24 pb-16 px-4 sm:pt-28 sm:pb-20 sm:px-6 md:px-12 flex items-center border-b-2 border-[#000000] overflow-x-clip"
    >
      {/* Subtle NVIDIA GTC-style Geometric Wireframe Accent (Top-Right) */}
      <svg
        className="pointer-events-none absolute right-0 top-14 h-[380px] w-[420px] opacity-25 hidden md:block"
        viewBox="0 0 420 380"
        fill="none"
        aria-hidden="true"
      >
        <path d="M120 0L240 200L0 200Z" stroke="#000000" strokeOpacity="0.18" />
        <path d="M240 200L360 0L120 0Z" stroke="#000000" strokeOpacity="0.18" />
        <path d="M360 0L420 100L240 200Z" stroke="#000000" strokeOpacity="0.18" />
        <path d="M240 200L420 200L330 350Z" stroke="#000000" strokeOpacity="0.18" />
        <line x1="90" y1="0" x2="290" y2="340" stroke="#76B900" strokeWidth="2.5" />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Editorial Manga Column */}
        <div ref={headlineRef} className="lg:col-span-7 space-y-5 sm:space-y-6">
          {/* Chapter Eyebrow */}
          <div className="hero-stagger flex flex-wrap items-center gap-3 font-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
            <span className="bg-[#000000] text-[#FFFFFF] px-2.5 py-1 font-bold">
              CHAPTER 01
            </span>
            <span className="h-[2px] w-8 bg-[#76B900]" />
            <span className="text-[#636363] font-medium">
              OVERHYPED HUMAN SOLUTIONS // EST. 2026
            </span>
            <span className="inline-flex items-center gap-1.5 border border-[#000000] bg-[#F7F7F7] px-2.5 py-0.5 text-[10px] font-bold text-[#000000]">
              <span className="h-2 w-2 rounded-full bg-[#76B900] animate-pulse" />
              Q1 SLOTS: 2 LEFT
            </span>
          </div>

          {/* Massive Layered Display Headline with Diagonal NVIDIA Green Brush Slash */}
          <div className="hero-stagger relative py-1">
            {/* Jagged NVIDIA Green Brushstroke Slash behind Outlined Text */}
            <svg
              className="pointer-events-none absolute left-[-4%] top-[34%] w-[104%] h-14 sm:h-20 -rotate-2 z-0"
              viewBox="0 0 800 90"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M6 52 L140 34 L290 42 L480 24 L670 30 L794 14 L782 58 L610 66 L420 62 L210 76 L18 78 Z"
                fill="#76B900"
              />
              <path
                d="M32 62 L260 48 L540 36 L770 22"
                stroke="#BFF230"
                strokeWidth="3"
                strokeOpacity="0.7"
              />
            </svg>

            <h1 className="relative z-10 font-display uppercase text-[clamp(2.85rem,8.4vw,6.2rem)] leading-[0.88] tracking-tight text-[#000000]">
              <span className="block">YOUR INDUSTRY RUNS ON</span>
              <span className="block text-stroke-ink drop-shadow-[2px_2px_0px_rgba(0,0,0,0.08)]">
                90% RECYCLED
              </span>
              <span className="block">PLAYBOOKS.</span>
            </h1>
          </div>

          {/* Rotating Typewriter Motto */}
          <div className="hero-stagger flex flex-wrap items-center gap-3 font-tech text-xs sm:text-sm md:text-base">
            <span className="bg-[#000000] text-[#76B900] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em]">
              MOTTO
            </span>
            <span className="font-bold text-[#000000] tracking-tight">
              {typedText}
              <span className="animate-caret inline-block w-[2px] h-4 bg-[#76B900] ml-0.5 align-middle" />
            </span>
          </div>

          {/* Editorial Subheadline with Instrument Serif Italic Accent */}
          <p className="hero-stagger max-w-xl text-base md:text-lg leading-relaxed text-[#4B4B4B] font-ui">
            Most startups hire safe agencies and look identical to the competitor they tried
            to beat. <strong className="text-[#000000]">Overhyped Human Solutions</strong>{' '}
            kills the template—building radical interfaces and custom AI pipelines to{' '}
            <span className="font-serif-italic italic text-xl md:text-2xl text-[#549A00] font-normal underline decoration-[#76B900] decoration-2 underline-offset-4">
              eliminate the convention.
            </span>
          </p>

          {/* Chamfered Dual CTAs (Manga + NVIDIA Style) */}
          <div className="hero-stagger pt-1 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenModal}
              className="chamfer-btn group inline-flex items-center gap-3 bg-[#76B900] px-7 py-3.5 font-tech text-xs md:text-sm font-bold uppercase tracking-[0.12em] text-[#000000] transition-all hover:-translate-y-0.5 hover:bg-[#A5DE15] cursor-pointer"
            >
              <span>Start a Rebellion</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onScrollTo('#manifesto')}
              className="group inline-flex items-center gap-2 border-2 border-[#000000] bg-white px-6 py-3 font-tech text-xs md:text-sm font-bold uppercase tracking-[0.12em] text-[#000000] transition-all hover:bg-[#000000] hover:text-[#76B900] cursor-pointer"
            >
              <span>Scroll to Roll</span>
              <ArrowDownRight className="h-4 w-4 text-[#76B900] transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>

          {/* Spec Metadata Strip (Inspired by divyanshu-kubde.vercel.app) */}
          <div className="hero-stagger pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-black/15 max-w-xl font-tech text-[11px]">
            <div>
              <span className="block text-[#898989] uppercase tracking-[0.16em] text-[9px]">
                FOCUS
              </span>
              <span className="font-bold text-[#000000]">Anti-Template Systems</span>
            </div>
            <div>
              <span className="block text-[#898989] uppercase tracking-[0.16em] text-[9px]">
                ENGINE
              </span>
              <span className="font-bold text-[#000000]">GSAP · Lenis · Custom AI</span>
            </div>
            <div>
              <span className="block text-[#898989] uppercase tracking-[0.16em] text-[9px]">
                STATUS
              </span>
              <span className="inline-flex items-center gap-1.5 font-bold text-[#000000]">
                <span className="h-2 w-2 rounded-full bg-[#76B900] animate-pulse" />
                Shipping in 48h
              </span>
            </div>
          </div>

          <div className="hero-stagger flex items-center gap-2 font-tech text-xs text-[#636363]">
            <Sparkles className="h-3.5 w-3.5 text-[#76B900]" />
            <span>
              Still skeptical?{' '}
              <button
                type="button"
                onClick={() => onScrollTo('#capabilities')}
                className="underline decoration-[#76B900] decoration-2 underline-offset-4 text-[#000000] font-semibold hover:text-[#549A00] cursor-pointer"
              >
                Roll down to watch convention get erased →
              </button>
            </span>
          </div>
        </div>

        {/* Right Column — SYSTEM_INDEX.LOG Telemetry Card (NVIDIA Obsidian + #76B900) */}
        <div
          className="lg:col-span-5 flex flex-col items-center justify-center"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            pointerTiltRef.current = { x: 0, y: 0 };
          }}
        >
          <div className="relative w-full max-w-[470px] border-2 border-[#000000] bg-[#0B0B0B] text-white p-5 sm:p-6 shadow-[8px_8px_0px_#000000] overflow-hidden group">
            {/* Subtle Dark Tech Grid Backdrop */}
            <div
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
            />

            {/* Top Terminal Header */}
            <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/15 pb-3.5 mb-4 font-tech text-[11px] uppercase tracking-[0.16em]">
              <span className="flex items-center gap-1.5 font-bold text-[#76B900]">
                <span className="text-[#A5DE15]">&gt;_</span>
                <span>SYSTEM_INDEX.LOG</span>
              </span>
              <span className="text-white/85 font-medium tabular-nums">
                OHS // 2026
              </span>
            </div>

            {/* Recessed Radar & Signal Viewport */}
            <div className="relative z-10 border border-white/15 bg-[#101010] h-[230px] sm:h-[250px] mb-4 overflow-hidden">
              {/* Top-right CPU Chip Icon */}
              <div className="absolute right-3.5 top-3.5 z-20 flex items-center gap-2 font-tech text-[9px] uppercase tracking-[0.16em] text-[#898989]">
                <span className="hidden sm:inline text-[#A5DE15] tabular-nums">
                  {liveRpm} RPM
                </span>
                <Cpu className="h-5 w-5 text-[#76B900] drop-shadow-[0_0_8px_rgba(118,185,0,0.65)] transition-transform duration-300 group-hover:scale-110" />
              </div>

              <canvas
                ref={canvasRef}
                className="relative z-10 w-full h-full block"
                aria-label="Interactive AI systems telemetry radar and signal chart"
              />

              {/* Bottom Viewport Label Row */}
              <div className="pointer-events-none absolute inset-x-3.5 bottom-3 z-20 flex items-center justify-between font-tech text-[10px] uppercase tracking-[0.18em]">
                <span className="flex items-center gap-1.5 text-white/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#76B900] animate-pulse" />
                  APPLIED AI · SYSTEMS
                </span>
                <span className="text-[#76B900] font-bold tabular-nums">
                  Y: {Math.round(scrollY)}PX
                </span>
              </div>
            </div>

            {/* Bottom 3 Stat Tiles */}
            <div className="relative z-10 grid grid-cols-3 gap-2.5 sm:gap-3">
              <div className="border border-white/15 bg-[#111111] px-2.5 py-3.5 text-center transition-colors hover:border-[#76B900]">
                <div className="font-tech text-2xl sm:text-3xl font-bold text-[#76B900] tabular-nums leading-none">
                  03
                </div>
                <div className="mt-2 font-tech text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#898989]">
                  LIVE APPS
                </div>
              </div>

              <div className="border border-white/15 bg-[#111111] px-2.5 py-3.5 text-center transition-colors hover:border-[#76B900]">
                <div className="font-tech text-2xl sm:text-3xl font-bold text-white tabular-nums leading-none">
                  48H
                </div>
                <div className="mt-2 font-tech text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#898989]">
                  PROTOTYPE
                </div>
              </div>

              <div className="border border-white/15 bg-[#111111] px-2.5 py-3.5 text-center transition-colors hover:border-[#76B900]">
                <div className="font-tech text-2xl sm:text-3xl font-bold text-white tabular-nums leading-none">
                  0%
                </div>
                <div className="mt-2 font-tech text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#898989]">
                  TEMPLATES
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
