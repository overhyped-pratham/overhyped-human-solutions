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
  const headlineRef = useRef<HTMLHeadingElement>(null);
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

  // Kinetic Scroll-to-Roll Canvas Sculpture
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
      ctx.strokeStyle = 'rgba(10, 10, 10, 0.25)';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([5, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 1.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Bold brutalist orbital rings
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle * (i % 2 === 0 ? 1 : -1.35) + i * 0.9);
        const rx = baseR * (1 - i * 0.14);
        const ry = rx * (0.48 + 0.16 * Math.sin(angle * 0.8 + i));

        ctx.strokeStyle = i === 1 ? '#CC2200' : '#0A0A0A';
        ctx.lineWidth = i === 1 ? 3 : 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Orbiting kinetic node
        const nodeAngle = angle * 1.6 + i * 2.1;
        const nx = Math.cos(nodeAngle) * rx;
        const ny = Math.sin(nodeAngle) * ry;
        ctx.fillStyle = i === 1 ? '#0A0A0A' : '#CC2200';
        ctx.beginPath();
        ctx.arc(nx, ny, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Central kinetic core with anti-convention slash
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle * 0.7);
      ctx.fillStyle = '#0A0A0A';
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.34, 0, Math.PI * 2);
      ctx.fill();

      // Vermilion inner ring
      ctx.strokeStyle = '#CC2200';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.24, 0, Math.PI * 2);
      ctx.stroke();

      // Convention-eliminator slash
      ctx.strokeStyle = '#F5F0E8';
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
        const outer = t % 6 === 0 ? baseR * 1.12 : baseR * 1.07;
        ctx.strokeStyle = t % 6 === 0 ? '#CC2200' : 'rgba(10,10,10,0.4)';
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
      className="relative min-h-screen w-full bg-[#F5F0E8] paper-grid pt-24 pb-12 px-4 sm:pt-28 sm:pb-16 sm:px-6 md:px-12 flex items-center border-b border-[#0A0A0A] overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
        {/* Left Editorial Column */}
        <div ref={headlineRef} className="lg:col-span-7 space-y-5 sm:space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#0A0A0A] bg-white px-3 py-1.5 font-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.16em] max-w-full">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#CC2200] animate-pulse" />
            <span className="truncate">OVERHYPED HUMAN SOLUTIONS // EST. 2026</span>
          </div>

          <h1 className="hero-stagger font-editorial font-black uppercase text-[#0A0A0A] text-[clamp(2.05rem,8.4vw,5.2rem)] leading-[0.94] tracking-tight">
            YOUR INDUSTRY RUNS ON{' '}
            <span className="relative inline-block text-[#CC2200]">
              90% RECYCLED
              {/* Hand-drawn Vermilion Brush Underline */}
              <svg
                className="pointer-events-none absolute -bottom-2 left-0 w-full h-4"
                viewBox="0 0 360 18"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 12C82 4 210 2 356 9"
                  stroke="#CC2200"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="animate-draw"
                />
                <path
                  d="M18 16C115 11 245 10 340 14"
                  stroke="#CC2200"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </span>{' '}
            PLAYBOOKS.
          </h1>

          {/* Rotating Typewriter Motto */}
          <div className="hero-stagger flex flex-wrap items-center gap-3 font-tech text-sm md:text-base">
            <span className="bg-[#0A0A0A] text-[#F5F0E8] px-2.5 py-1 text-xs uppercase tracking-[0.16em]">
              MOTTO
            </span>
            <span className="font-bold text-[#CC2200] tracking-tight">
              {typedText}
              <span className="animate-caret inline-block w-[2px] h-4 bg-[#0A0A0A] ml-0.5 align-middle" />
            </span>
          </div>

          <p className="hero-stagger max-w-xl text-base md:text-lg leading-relaxed text-[#3A3A3A] font-ui">
            Most startups hire safe agencies and end up looking identical to the competitor
            they tried to beat.{' '}
            <strong className="text-[#0A0A0A]">Overhyped Human Solutions</strong> kills the
            template—engineering radical websites, custom AI pipelines, and unfair product
            architecture built to{' '}
            <span className="underline decoration-[#CC2200] decoration-2 underline-offset-4 font-semibold text-[#0A0A0A]">
              eliminate the convention
            </span>
            .
          </p>

          {/* Stamp + Dual CTAs */}
          <div className="hero-stagger pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenModal}
              className="group inline-flex items-center gap-3 rounded-full bg-[#CC2200] px-7 py-3.5 font-tech text-xs md:text-sm font-bold uppercase tracking-[0.12em] text-white border border-[#0A0A0A] brutal-shadow transition-all hover:-translate-y-0.5 hover:bg-[#0A0A0A] cursor-pointer"
            >
              <span>Start a Rebellion</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onScrollTo('#manifesto')}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-tech text-xs md:text-sm font-bold uppercase tracking-[0.12em] text-[#0A0A0A] border border-[#0A0A0A] transition-all hover:bg-[#0A0A0A] hover:text-white cursor-pointer"
            >
              <span>Scroll to Roll</span>
              <ArrowDownRight className="h-4 w-4 text-[#CC2200] transition-transform group-hover:translate-y-0.5" />
            </button>

            {/* Tilted Slots Open Stamp */}
            <div className="ml-1 -rotate-3 border-2 border-dashed border-[#CC2200] bg-[#CC2200]/10 px-3 py-1.5 font-tech text-[10px] font-bold uppercase tracking-[0.18em] text-[#CC2200]">
              Q1 SLOTS: 2 LEFT
            </div>
          </div>

          <div className="hero-stagger pt-1 flex items-center gap-2 font-tech text-xs text-[#3A3A3A]">
            <Sparkles className="h-3.5 w-3.5 text-[#CC2200]" />
            <span>
              Still skeptical?{' '}
              <button
                type="button"
                onClick={() => onScrollTo('#capabilities')}
                className="underline decoration-[#CC2200] underline-offset-4 text-[#0A0A0A] font-semibold hover:text-[#CC2200] cursor-pointer"
              >
                Roll down to watch convention get erased →
              </button>
            </span>
          </div>
        </div>

        {/* Right Kinetic Core Column */}
        <div
          className="lg:col-span-5 flex flex-col items-center justify-center"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            pointerTiltRef.current = { x: 0, y: 0 };
          }}
        >
          <div className="relative w-full max-w-[440px] aspect-square rounded-3xl border border-[#0A0A0A] bg-white p-4 brutal-shadow overflow-hidden">
            {/* Top Telemetry Strip */}
            <div className="flex items-center justify-between gap-2 border-b border-[#0A0A0A]/15 pb-2.5 font-tech text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.16em]">
              <span className="flex items-center gap-1.5 font-bold text-[#0A0A0A]">
                <span className="h-2 w-2 rounded-full bg-[#CC2200]" />
                KINETIC_CORE.01
              </span>
              <span className="text-[#3A3A3A]">
                VELOCITY: <strong className="text-[#CC2200]">{liveRpm} RPM</strong>
              </span>
            </div>

            <canvas
              ref={canvasRef}
              className="w-full h-[calc(100%-58px)] block"
              aria-label="Interactive kinetic anti-convention sculpture"
            />

            {/* Bottom Telemetry Strip */}
            <div className="flex items-center justify-between gap-2 border-t border-[#0A0A0A]/15 pt-2.5 font-tech text-[9px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#3A3A3A]">
              <span className="truncate">STATUS: ELIMINATING_DEFAULTS</span>
              <span className="text-[#0A0A0A] font-bold shrink-0">Y: {Math.round(scrollY)}PX</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
