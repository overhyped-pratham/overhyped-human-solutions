import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Github,
  Globe,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { FOUNDER } from '../data/siteData';

interface NodeFooterProps {
  onScrollTo: (id: string) => void;
  onOpenModal: () => void;
}

interface WirePath {
  id: string;
  d: string;
  stroke: string;
  dashed?: boolean;
  group: 'social' | 'nav' | 'service' | 'contact';
}

const SOCIAL_NODES = [
  {
    id: 'github',
    label: 'GitHub',
    icon: Github,
    href: FOUNDER.github,
    external: true,
    wireColor: '#E5E7EB',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: Linkedin,
    href: FOUNDER.linkedin,
    external: true,
    wireColor: '#06B6D4',
  },
  {
    id: 'mail',
    label: 'Email',
    icon: Mail,
    href: `mailto:${FOUNDER.email}`,
    external: false,
    wireColor: '#EC4899',
  },
  {
    id: 'web',
    label: 'Top',
    icon: Globe,
    href: '#hero',
    external: false,
    wireColor: '#F5F0E8',
  },
  {
    id: 'cli',
    label: 'Capabilities',
    icon: Terminal,
    href: '#capabilities',
    external: false,
    wireColor: '#3B82F6',
  },
  {
    id: 'rebel',
    label: 'Start Rebellion',
    icon: Sparkles,
    href: '#modal',
    external: false,
    wireColor: '#CC2200',
  },
];

const NAV_ITEMS = [
  { id: 'home', label: 'Home', target: '#hero' },
  { id: 'manifesto', label: 'Manifesto', target: '#manifesto' },
  { id: 'capabilities', label: 'Capabilities', target: '#capabilities' },
  { id: 'method', label: 'Method', target: '#method' },
  { id: 'edge', label: 'Unfair Edge', target: '#edge' },
  { id: 'founder', label: 'Founder', target: '#founder' },
  { id: 'faq', label: 'FAQ', target: '#faq' },
  { id: 'contact', label: 'Start Rebellion', target: '#modal' },
];

const SERVICE_ITEMS = [
  { id: 'srv-1', label: 'Convention-Killing Products', target: '#capabilities' },
  { id: 'srv-2', label: 'Bespoke AI & Pipelines', target: '#capabilities' },
  { id: 'srv-3', label: 'Scroll-to-Roll Interfaces', target: '#capabilities' },
];

export function NodeFooter({ onScrollTo, onOpenModal }: NodeFooterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const coreBottomRef = useRef<HTMLSpanElement>(null);
  const coreRightRef = useRef<HTMLSpanElement>(null);
  const socialRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const navDotRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const navTailRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const serviceDotRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const contactDotRef = useRef<HTMLSpanElement>(null);
  const stayDotRef = useRef<HTMLSpanElement>(null);

  const [wires, setWires] = useState<WirePath[]>([]);
  const [hoveredWire, setHoveredWire] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const computeWires = useCallback(() => {
    const root = containerRef.current;
    if (!root || window.innerWidth < 1024) {
      setWires([]);
      return;
    }

    const rootRect = root.getBoundingClientRect();
    const centerOf = (el: HTMLElement | null) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: r.left - rootRect.left + r.width / 2,
        y: r.top - rootRect.top + r.height / 2,
        top: r.top - rootRect.top,
      };
    };

    const nextWires: WirePath[] = [];

    // 1. Core Hub Bottom Port -> Social Circular Nodes
    const coreBottom = centerOf(coreBottomRef.current);
    if (coreBottom) {
      SOCIAL_NODES.forEach((node) => {
        const el = socialRefs.current[node.id];
        if (!el) return;
        const r = el.getBoundingClientRect();
        const tx = r.left - rootRect.left + r.width / 2;
        const ty = r.top - rootRect.top;
        const midY = coreBottom.y + (ty - coreBottom.y) * 0.55;
        nextWires.push({
          id: `social-${node.id}`,
          d: `M ${coreBottom.x} ${coreBottom.y} C ${coreBottom.x} ${midY}, ${tx} ${midY}, ${tx} ${ty}`,
          stroke: node.wireColor,
          dashed: true,
          group: 'social',
        });
      });
    }

    // 2. Core Hub Right Port -> Navigation Red Dot Ports
    const coreRight = centerOf(coreRightRef.current);
    if (coreRight) {
      NAV_ITEMS.forEach((item) => {
        const target = centerOf(navDotRefs.current[item.id]);
        if (!target) return;
        const dx = target.x - coreRight.x;
        nextWires.push({
          id: `nav-${item.id}`,
          d: `M ${coreRight.x} ${coreRight.y} C ${coreRight.x + dx * 0.48} ${coreRight.y}, ${target.x - dx * 0.42} ${target.y}, ${target.x} ${target.y}`,
          stroke: '#CC2200',
          dashed: true,
          group: 'nav',
        });
      });
    }

    // 3. Navigation "Capabilities" -> Services Dots
    const capTail = centerOf(navTailRefs.current['capabilities']);
    if (capTail) {
      SERVICE_ITEMS.forEach((srv) => {
        const target = centerOf(serviceDotRefs.current[srv.id]);
        if (!target) return;
        const dx = target.x - capTail.x;
        nextWires.push({
          id: `srv-${srv.id}`,
          d: `M ${capTail.x} ${capTail.y} C ${capTail.x + dx * 0.5} ${capTail.y}, ${target.x - dx * 0.45} ${target.y}, ${target.x} ${target.y}`,
          stroke: 'rgba(255,255,255,0.28)',
          dashed: false,
          group: 'service',
        });
      });
    }

    // 4. Navigation "Founder" -> Contact Dot (routed low under Capabilities column into gutter) & "Start Rebellion" -> Stay Updated Dot
    const founderTail = centerOf(navTailRefs.current['founder']);
    const contactDot = centerOf(contactDotRef.current);
    if (founderTail && contactDot) {
      const dx = contactDot.x - founderTail.x;
      nextWires.push({
        id: 'wire-contact',
        d: `M ${founderTail.x} ${founderTail.y} C ${founderTail.x + dx * 0.72} ${founderTail.y}, ${contactDot.x - dx * 0.16} ${contactDot.y + 40}, ${contactDot.x} ${contactDot.y}`,
        stroke: 'rgba(255,255,255,0.24)',
        dashed: false,
        group: 'contact',
      });
    }

    const contactTail = centerOf(navTailRefs.current['contact']);
    const stayDot = centerOf(stayDotRef.current);
    if (contactTail && stayDot) {
      const dx = stayDot.x - contactTail.x;
      nextWires.push({
        id: 'wire-stay',
        d: `M ${contactTail.x} ${contactTail.y} C ${contactTail.x + dx * 0.52} ${contactTail.y}, ${stayDot.x - dx * 0.45} ${stayDot.y}, ${stayDot.x} ${stayDot.y}`,
        stroke: 'rgba(255,255,255,0.24)',
        dashed: false,
        group: 'contact',
      });
    }

    setWires(nextWires);
  }, []);

  useLayoutEffect(() => {
    computeWires();
    const ro = new ResizeObserver(() => computeWires());
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', computeWires);
    const timer = setTimeout(computeWires, 200);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computeWires);
      clearTimeout(timer);
    };
  }, [computeWires]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleAction = (target: string) => {
    if (target === '#modal') {
      onOpenModal();
    } else {
      onScrollTo(target);
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-20 bg-[#0A0A0A] text-[#F5F0E8] dot-grid-dark border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Ambient Vermilion Glow */}
      <div className="pointer-events-none absolute -top-28 left-1/4 h-64 w-[520px] rounded-full bg-[#CC2200]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 pt-16 pb-10 md:px-12">
        {/* n8n Node Graph Canvas */}
        <div
          ref={containerRef}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-8 items-start pb-14 border-b border-white/10"
        >
          {/* Dynamic SVG Connector Layer (Desktop) */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full hidden lg:block overflow-visible"
            fill="none"
          >
            <defs>
              <filter id="node-wire-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {wires.map((wire) => {
              const isHot = hoveredWire === wire.id;
              return (
                <path
                  key={wire.id}
                  d={wire.d}
                  stroke={isHot ? '#CC2200' : wire.stroke}
                  strokeWidth={isHot ? 2.4 : wire.group === 'nav' || wire.group === 'social' ? 1.65 : 1.25}
                  strokeDasharray={wire.dashed ? '4 4' : undefined}
                  strokeOpacity={isHot ? 1 : wire.group === 'nav' ? 0.85 : 0.9}
                  filter={isHot || wire.group === 'nav' ? 'url(#node-wire-glow)' : undefined}
                />
              );
            })}
          </svg>

          {/* Column 1: CORE HUB Node + Bottom Social Nodes */}
          <div className="lg:col-span-4 relative z-10 flex flex-col items-center">
            <div className="relative w-full rounded-2xl border border-white/15 bg-[#121212]/95 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
              {/* Top Bar */}
              <div className="flex items-center justify-between font-tech text-[10px] uppercase tracking-[0.2em] text-white/50 mb-5">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#CC2200]" />
                  <span>CORE HUB</span>
                </span>
                <span>V2.6.0</span>
              </div>

              {/* Brand Mark */}
              <div className="flex items-center gap-2.5 mb-4">
                <span className="font-editorial font-black text-2xl md:text-3xl tracking-tight text-white">
                  Overhyped
                </span>
                <span className="rounded border border-[#CC2200]/70 bg-[#CC2200]/10 px-2 py-0.5 font-tech text-[9px] font-bold uppercase tracking-[0.18em] text-[#CC2200]">
                  HUMANS
                </span>
              </div>

              <p className="font-ui text-xs md:text-sm leading-relaxed text-white/60">
                Eliminate the convention. Custom product systems, kinetic interfaces &amp;
                bespoke AI built by{' '}
                <span className="text-white/90 font-medium">{FOUNDER.name}</span>.
              </p>

              {/* Right Edge Output Port */}
              <span
                ref={coreRightRef}
                className="hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full border border-white/40 bg-[#1A1A1A]"
              />

              {/* Bottom Edge Output Port */}
              <span
                ref={coreBottomRef}
                className="hidden lg:block absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full border border-white/40 bg-[#1A1A1A]"
              />
            </div>

            {/* Circular Social / Channel Nodes Row */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
              {SOCIAL_NODES.map((node) => {
                const Icon = node.icon;
                const wireId = `social-${node.id}`;
                const isHot = hoveredWire === wireId;
                return (
                  <a
                    key={node.id}
                    ref={(el) => {
                      socialRefs.current[node.id] = el;
                    }}
                    href={node.href}
                    target={node.external ? '_blank' : undefined}
                    rel={node.external ? 'noopener noreferrer' : undefined}
                    onClick={(e) => {
                      if (node.href.startsWith('#')) {
                        e.preventDefault();
                        handleAction(node.href);
                      }
                    }}
                    onMouseEnter={() => setHoveredWire(wireId)}
                    onMouseLeave={() => setHoveredWire(null)}
                    title={node.label}
                    aria-label={node.label}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ${
                      isHot
                        ? 'border-[#CC2200] bg-[#CC2200] text-white -translate-y-0.5 shadow-[0_0_16px_rgba(204,34,0,0.65)]'
                        : 'border-white/20 bg-[#141414] text-white/75 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: NAVIGATION Nodes */}
          <div className="lg:col-span-2 lg:pl-6 relative z-10">
            <div className="font-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#CC2200] mb-4">
              NAVIGATION
            </div>
            <ul className="space-y-3 font-tech text-xs">
              {NAV_ITEMS.map((item) => {
                const wireId = `nav-${item.id}`;
                return (
                  <li key={item.id} className="relative flex items-center">
                    <span
                      ref={(el) => {
                        navDotRefs.current[item.id] = el;
                      }}
                      className="mr-3 h-2 w-2 shrink-0 rounded-full bg-[#CC2200]"
                    />
                    <button
                      type="button"
                      onClick={() => handleAction(item.target)}
                      onMouseEnter={() => setHoveredWire(wireId)}
                      onMouseLeave={() => setHoveredWire(null)}
                      className="text-left text-white/80 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {item.label}
                    </button>
                    <span
                      ref={(el) => {
                        navTailRefs.current[item.id] = el;
                      }}
                      className="ml-2 h-1.5 w-1.5 shrink-0 opacity-0"
                      aria-hidden="true"
                    />
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: CAPABILITIES / SERVICES Nodes */}
          <div className="lg:col-span-3 lg:pl-4 relative z-10">
            <div className="font-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#CC2200] mb-4">
              CAPABILITIES
            </div>
            <ul className="space-y-3 font-tech text-xs">
              {SERVICE_ITEMS.map((srv) => {
                const wireId = `srv-${srv.id}`;
                return (
                  <li key={srv.id} className="flex items-center">
                    <span
                      ref={(el) => {
                        serviceDotRefs.current[srv.id] = el;
                      }}
                      className="mr-3 h-2 w-2 shrink-0 rounded-full bg-white/30"
                    />
                    <button
                      type="button"
                      onClick={() => onScrollTo(srv.target)}
                      onMouseEnter={() => setHoveredWire(wireId)}
                      onMouseLeave={() => setHoveredWire(null)}
                      className="text-left text-white/75 hover:text-[#CC2200] transition-colors cursor-pointer"
                    >
                      {srv.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: CONTACT & STAY UPDATED Nodes */}
          <div className="lg:col-span-3 relative z-10 space-y-8">
            {/* Contact Node */}
            <div className="space-y-2.5">
              <div className="font-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#CC2200]">
                CONTACT
              </div>
              <div className="flex items-center gap-2.5 font-tech text-xs">
                <span
                  ref={contactDotRef}
                  className="h-2 w-2 shrink-0 rounded-full bg-white/30"
                />
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#CC2200]" />
                <a
                  href={`mailto:${FOUNDER.email}`}
                  onMouseEnter={() => setHoveredWire('wire-contact')}
                  onMouseLeave={() => setHoveredWire(null)}
                  className="font-bold text-white hover:text-[#CC2200] transition-colors break-all"
                >
                  {FOUNDER.email}
                </a>
              </div>
              <div className="pl-5 space-y-1 font-tech text-[11px] text-white/55">
                <div className="flex items-center gap-2">
                  <Globe className="h-3 w-3 text-white/40" />
                  <span>Founder: {FOUNDER.name}</span>
                </div>
                <div className="flex items-center gap-3 pt-0.5">
                  <a
                    href={FOUNDER.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#CC2200] transition-colors"
                  >
                    GitHub ↗
                  </a>
                  <span>·</span>
                  <a
                    href={FOUNDER.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#CC2200] transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Stay Updated Node */}
            <div className="space-y-3">
              <div className="font-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#CC2200]">
                STAY UPDATED
              </div>

              {subscribed ? (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 font-tech text-xs text-emerald-300">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>YOU&apos;RE ON THE REBEL DISPATCH.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  onMouseEnter={() => setHoveredWire('wire-stay')}
                  onMouseLeave={() => setHoveredWire(null)}
                  className="relative flex items-center"
                >
                  <span
                    ref={stayDotRef}
                    className="mr-3 h-2 w-2 shrink-0 rounded-full bg-white/30"
                  />
                  <div className="flex flex-1 items-center rounded-xl border border-white/15 bg-[#121212] p-1.5 pl-4 focus-within:border-[#CC2200]">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address..."
                      className="w-full bg-transparent font-tech text-xs text-white placeholder:text-white/40 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#CC2200] text-white hover:bg-white hover:text-[#0A0A0A] transition-colors cursor-pointer"
                      aria-label="Subscribe"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Telemetry Bar */}
        <div className="pt-8 md:pr-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-tech text-[11px] text-white/55">
          <div className="flex flex-wrap items-center gap-3">
            <span>© 2026 OVERHYPED HUMAN SOLUTIONS.</span>
            <span>|</span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              ALL SYSTEMS REBELLING
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-emerald-400">
              <svg width="56" height="16" viewBox="0 0 56 16" fill="none">
                <path
                  d="M1 10 L9 10 L13 3 L19 14 L25 6 L31 10 L39 10 L43 4 L49 12 L55 8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>CONVENTION_INDEX: 0%</span>
            </div>
            <span className="hidden sm:inline text-white/25">|</span>
            <span>FOUNDER: {FOUNDER.name.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
