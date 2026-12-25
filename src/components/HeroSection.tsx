import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';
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

  // Kinetic Scroll-to-Roll Canvas Sculpture (NVIDIA Obsidian + #76B900 Green)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let angle = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = canvas.clientWidth;
      if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2 + pointerTiltRef.current.x * 14;
      const cy = size / 2 + pointerTiltRef.current.y * 14;
      const baseR = size * 0.36;

      // Speed reacts to scroll velocity ("scroll to roll")
      const boost = velocityRef.current * 0.012;
      angle += 0.008 + boost;

      // Outer dashed coordinate ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-angle * 0.45);
      ctx.strokeStyle = 'rgba(118, 185, 0, 0.38)';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([5, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 1.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Bold orbital rings (NVIDIA Green + Crisp White + Neon Lime)
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle * (i % 2 === 0 ? 1 : -1.35) + i * 0.9);
        const rx = baseR * (1 - i * 0.14);
        const ry = rx * (0.48 + 0.16 * Math.sin(angle * 0.8 + i));

        ctx.strokeStyle = i === 1 ? '#76B900' : i === 2 ? '#A5DE15' : 'rgba(255,255,255,0.75)';
        ctx.lineWidth = i === 1 ? 3 : 1.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Orbiting kinetic node
        const nodeAngle = angle * 1.6 + i * 2.1;
        const nx = Math.cos(nodeAngle) * rx;
        const ny = Math.sin(nodeAngle) * ry;
        ctx.fillStyle = i === 1 ? '#FFFFFF' : i === 2 ? '#A5DE15' : '#76B900';
        ctx.beginPath();
        ctx.arc(nx, ny, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Central kinetic core with anti-convention slash
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle * 0.7);
      ctx.fillStyle = '#161616';
      ctx.strokeStyle = '#76B900';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Electric Green inner ring
      ctx.strokeStyle = '#76B900';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.24, 0, Math.PI * 2);
      ctx.stroke();

      // Convention-eliminator slash
      ctx.strokeStyle = '#A5DE15';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-baseR * 0.2, baseR * 0.2);
      ctx.lineTo(baseR * 0.2, -baseR * 0.2);
      ctx.stroke();
      ctx.restore();

      // Mechanical ticks around perimeter
      ctx.save();
      ctx.translate(cx, cy);
      for (let t = 0; t < 24; t++) {
        const theta = (t / 24) * Math.PI * 2 + angle * 0.25;
        const inner = baseR * 1.03;
        const outer = t % 6 === 0 ? baseR * 1.13 : baseR * 1.07;
        ctx.strokeStyle = t % 6 === 0 ? '#76B900' : 'rgba(255,255,255,0.28)';
        ctx.lineWidth = t % 6 === 0 ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(theta) * inner, Math.sin(theta) * inner);
        ctx.lineTo(Math.cos(theta) * outer, Math.sin(theta) * outer);
        ctx.stroke();
      }
      ctx.restore();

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

        {/* Right Kinetic Core Column — Dark Obsidian NVIDIA Telemetry Panel */}
        <div
          className="lg:col-span-5 flex flex-col items-center justify-center"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            pointerTiltRef.current = { x: 0, y: 0 };
          }}
        >
          <div className="relative w-full max-w-[440px] aspect-square chamfer-panel border-2 border-[#000000] bg-[#0C0C0C] text-white p-4 brutal-shadow-green overflow-hidden">
            {/* Subtle Halftone Corner Overlay */}
            <div className="pointer-events-none absolute inset-0 halftone-dark opacity-45" />

            {/* Top Telemetry Strip */}
            <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/15 pb-2.5 font-tech text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.16em]">
              <span className="flex items-center gap-1.5 font-bold text-white">
                <span className="h-2 w-2 bg-[#76B900] animate-pulse" />
                KINETIC_CORE.01
              </span>
              <span className="text-[#898989]">
                VELOCITY: <strong className="text-[#A5DE15]">{liveRpm} RPM</strong>
              </span>
            </div>

            <canvas
              ref={canvasRef}
              className="relative z-10 w-full h-[calc(100%-58px)] block"
              aria-label="Interactive kinetic anti-convention sculpture"
            />

            {/* Bottom Telemetry Strip */}
            <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/15 pt-2.5 font-tech text-[9px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#898989]">
              <span className="truncate">STATUS: ELIMINATING_DEFAULTS</span>
              <span className="text-[#76B900] font-bold shrink-0">
                Y: {Math.round(scrollY)}PX
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
