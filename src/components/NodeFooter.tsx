import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Github,
  Globe,
  GripVertical,
  Linkedin,
  Mail,
  RotateCcw,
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
  hasPacket?: boolean;
  packetDur?: string;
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
  { id: 'advisor-bro', label: 'Advisor Bro', target: '#advisor-bro' },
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
  { id: 'srv-4', label: 'Advisor Bro (B2P & B2B)', target: '#advisor-bro' },
];

/** Maps any hovered node to the full connected upstream/downstream circuit of wire IDs */
function getActiveCircuit(activeNode: string | null): Set<string> {
  const set = new Set<string>();
  if (!activeNode) return set;

  set.add(activeNode);

  if (activeNode === 'core') {
    NAV_ITEMS.forEach((n) => set.add(`nav-${n.id}`));
    SOCIAL_NODES.forEach((s) => set.add(`social-${s.id}`));
  }
  if (activeNode === 'nav-capabilities') {
    SERVICE_ITEMS.forEach((s) => set.add(`srv-${s.id}`));
  }
  if (activeNode.startsWith('srv-')) {
    set.add('nav-capabilities');
  }
  if (activeNode === 'nav-founder' || activeNode === 'wire-contact') {
    set.add('nav-founder');
    set.add('wire-contact');
  }
  if (activeNode === 'nav-contact' || activeNode === 'wire-stay') {
    set.add('nav-contact');
    set.add('wire-stay');
  }
  return set;
}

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
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [pulseBurst, setPulseBurst] = useState(false);

  // Draggable Core Hub offset state
  const [hubOffset, setHubOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ mx: number; my: number; ox: number; oy: number } | null>(
    null
  );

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
      };
    };

    const nextWires: WirePath[] = [];

    // 1. Core Hub Bottom Port -> Social Circular Nodes
    const coreBottom = centerOf(coreBottomRef.current);
    if (coreBottom) {
      SOCIAL_NODES.forEach((node, idx) => {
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
          hasPacket: idx % 2 === 0,
          packetDur: `${2.2 + idx * 0.35}s`,
        });
      });
    }

    // 2. Core Hub Right Port -> Navigation Red Dot Ports
    const coreRight = centerOf(coreRightRef.current);
    if (coreRight) {
      NAV_ITEMS.forEach((item, idx) => {
        const target = centerOf(navDotRefs.current[item.id]);
        if (!target) return;
        const dx = target.x - coreRight.x;
        nextWires.push({
          id: `nav-${item.id}`,
          d: `M ${coreRight.x} ${coreRight.y} C ${coreRight.x + dx * 0.48} ${coreRight.y}, ${target.x - dx * 0.42} ${target.y}, ${target.x} ${target.y}`,
          stroke: '#CC2200',
          dashed: true,
          group: 'nav',
          hasPacket: idx === 2 || idx === 5 || idx === 7,
          packetDur: `${2.1 + idx * 0.25}s`,
        });
      });
    }

    // 3. Navigation "Capabilities" -> Services Dots
    const capTail = centerOf(navTailRefs.current['capabilities']);
    if (capTail) {
      SERVICE_ITEMS.forEach((srv, idx) => {
        const target = centerOf(serviceDotRefs.current[srv.id]);
        if (!target) return;
        const dx = target.x - capTail.x;
        nextWires.push({
          id: `srv-${srv.id}`,
          d: `M ${capTail.x} ${capTail.y} C ${capTail.x + dx * 0.5} ${capTail.y}, ${target.x - dx * 0.45} ${target.y}, ${target.x} ${target.y}`,
          stroke: 'rgba(255,255,255,0.28)',
          dashed: false,
          group: 'service',
          hasPacket: idx === 1,
          packetDur: '2.6s',
        });
      });
    }

    // 4. Navigation "Founder" -> Contact Dot (routed low under Capabilities column into gutter)
    const founderTail = centerOf(navTailRefs.current['founder']);
    const contactDot = centerOf(contactDotRef.current);
    if (founderTail && contactDot) {
      const dx = contactDot.x - founderTail.x;
      nextWires.push({
        id: 'wire-contact',
        d: `M ${founderTail.x} ${founderTail.y} C ${founderTail.x + dx * 0.72} ${founderTail.y}, ${contactDot.x - dx * 0.16} ${contactDot.y + 40}, ${contactDot.x} ${contactDot.y}`,
        stroke: 'rgba(255,255,255,0.26)',
        dashed: false,
        group: 'contact',
        hasPacket: true,
        packetDur: '3.2s',
      });
    }

    // 5. Navigation "Start Rebellion" -> Stay Updated Dot
    const contactTail = centerOf(navTailRefs.current['contact']);
    const stayDot = centerOf(stayDotRef.current);
    if (contactTail && stayDot) {
      const dx = stayDot.x - contactTail.x;
      nextWires.push({
        id: 'wire-stay',
        d: `M ${contactTail.x} ${contactTail.y} C ${contactTail.x + dx * 0.52} ${contactTail.y}, ${stayDot.x - dx * 0.45} ${stayDot.y}, ${stayDot.x} ${stayDot.y}`,
        stroke: 'rgba(255,255,255,0.26)',
        dashed: false,
        group: 'contact',
        hasPacket: true,
        packetDur: '2.9s',
      });
    }

    setWires(nextWires);
  }, []);

  useLayoutEffect(() => {
    computeWires();
    const ro = new ResizeObserver(() => computeWires());
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', computeWires);
    const timer = setTimeout(computeWires, 180);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computeWires);
      clearTimeout(timer);
    };
  }, [computeWires, hubOffset]);

  // Drag handlers for interactive Core Hub node
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    if ((e.target as HTMLElement).closest('button, a, input')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    setHoveredNode('core');
    dragStartRef.current = {
      mx: e.clientX,
      my: e.clientY,
      ox: hubOffset.x,
      oy: hubOffset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.mx;
    const dy = e.clientY - dragStartRef.current.my;
    setHubOffset({
      x: Math.max(-70, Math.min(90, dragStartRef.current.ox + dx)),
      y: Math.max(-45, Math.min(55, dragStartRef.current.oy + dy)),
    });
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    setHoveredNode(null);
    dragStartRef.current = null;
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!res.ok) return;
      setSubscribed(true);
      setPulseBurst(true);
      setEmail('');
      setTimeout(() => setPulseBurst(false), 1800);
    } catch {
      // Ignore transient network errors
    }
  };

  const handleAction = (target: string) => {
    if (target === '#modal') {
      onOpenModal();
    } else {
      onScrollTo(target);
    }
  };

  const activeCircuit = getActiveCircuit(hoveredNode);
  const isHubMoved = hubOffset.x !== 0 || hubOffset.y !== 0;

  return (
    <footer
      id="contact"
      className="relative z-20 bg-[#0A0A0A] text-[#F5F0E8] dot-grid-dark border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Ambient Vermilion Glow */}
      <div
        className={`pointer-events-none absolute -top-28 left-1/4 h-64 w-[520px] rounded-full blur-[120px] transition-opacity duration-500 ${
          hoveredNode || isDragging ? 'bg-[#CC2200]/28 opacity-100' : 'bg-[#CC2200]/15 opacity-85'
        }`}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 pt-14 pb-24 sm:px-6 md:pt-16 md:pb-10 md:px-12">
        {/* Interactive Canvas Header Hint */}
        <div className="hidden lg:flex items-center justify-between mb-5 font-tech text-[10px] uppercase tracking-[0.18em] text-white/40">
          <span>WORKFLOW_GRAPH // DRAG CORE HUB TO FLEX WIRES · HOVER NODES TO TRACE CIRCUITS</span>
          <span className="text-white/55">
            {hoveredNode
              ? `TRACING: ${hoveredNode.toUpperCase()}`
              : `HUB_OFFSET: (${Math.round(hubOffset.x)}, ${Math.round(hubOffset.y)})`}
          </span>
        </div>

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
              <filter id="node-wire-glow" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="2.8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {wires.map((wire) => {
              const isHot =
                activeCircuit.has(wire.id) ||
                (pulseBurst && (wire.id === 'wire-stay' || wire.id === 'nav-contact'));
              const activeStroke =
                pulseBurst && (wire.id === 'wire-stay' || wire.id === 'nav-contact')
                  ? '#10B981'
                  : isHot
                    ? '#CC2200'
                    : wire.stroke;

              return (
                <g key={wire.id}>
                  <path
                    d={wire.d}
                    stroke={activeStroke}
                    strokeWidth={
                      isHot
                        ? 2.5
                        : wire.group === 'nav' || wire.group === 'social'
                          ? 1.65
                          : 1.25
                    }
                    strokeDasharray={wire.dashed ? '5 5' : isHot ? '6 4' : undefined}
                    strokeOpacity={isHot ? 1 : wire.group === 'nav' ? 0.85 : 0.85}
                    filter={
                      isHot || wire.group === 'nav' ? 'url(#node-wire-glow)' : undefined
                    }
                    className={
                      isHot
                        ? 'animate-wire-flow-fast'
                        : wire.dashed
                          ? 'animate-wire-flow'
                          : undefined
                    }
                  />

                  {/* Traveling Signal Packet */}
                  {(wire.hasPacket || isHot) && (
                    <circle
                      r={isHot ? '3.4' : '2.3'}
                      fill={
                        pulseBurst && (wire.id === 'wire-stay' || wire.id === 'nav-contact')
                          ? '#34D399'
                          : wire.group === 'social'
                            ? wire.stroke
                            : '#FF4422'
                      }
                      filter="url(#node-wire-glow)"
                    >
                      <animateMotion
                        dur={isHot ? '0.95s' : wire.packetDur || '2.8s'}
                        repeatCount="indefinite"
                        path={wire.d}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Column 1: Draggable CORE HUB Node + Bottom Social Nodes */}
          <div className="lg:col-span-4 relative z-10 flex flex-col items-center">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onMouseEnter={() => !isDragging && setHoveredNode('core')}
              onMouseLeave={() => !isDragging && setHoveredNode(null)}
              style={{
                transform: `translate3d(${hubOffset.x}px, ${hubOffset.y}px, 0)`,
              }}
              className={`relative w-full select-none rounded-2xl border bg-[#121212]/95 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-shadow ${
                isDragging
                  ? 'cursor-grabbing border-[#CC2200] shadow-[0_0_32px_rgba(204,34,0,0.35)]'
                  : 'lg:cursor-grab border-white/15 hover:border-white/35'
              }`}
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between font-tech text-[10px] uppercase tracking-[0.2em] text-white/50 mb-5">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#CC2200] animate-pulse" />
                  <span>CORE HUB</span>
                </span>
                <div className="flex items-center gap-2">
                  {isHubMoved && (
                    <button
                      type="button"
                      onClick={() => setHubOffset({ x: 0, y: 0 })}
                      className="inline-flex items-center gap-1 rounded border border-white/20 px-1.5 py-0.5 text-[9px] text-white/70 hover:border-[#CC2200] hover:text-white cursor-pointer"
                      title="Reset node position"
                    >
                      <RotateCcw className="h-2.5 w-2.5" />
                      RESET
                    </button>
                  )}
                  <span>V2.6.0</span>
                  <GripVertical className="hidden lg:inline h-3.5 w-3.5 text-white/30" />
                </div>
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
                className={`hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full border transition-colors ${
                  hoveredNode === 'core'
                    ? 'border-[#CC2200] bg-[#CC2200]'
                    : 'border-white/40 bg-[#1A1A1A]'
                }`}
              />

              {/* Bottom Edge Output Port */}
              <span
                ref={coreBottomRef}
                className={`hidden lg:block absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full border transition-colors ${
                  hoveredNode === 'core'
                    ? 'border-[#CC2200] bg-[#CC2200]'
                    : 'border-white/40 bg-[#1A1A1A]'
                }`}
              />
            </div>

            {/* Mobile Mini Wire Fan connecting Core Hub to Social Nodes */}
            <svg
              viewBox="0 0 280 34"
              className="lg:hidden w-full max-w-[280px] h-8 -mb-1"
              fill="none"
            >
              {SOCIAL_NODES.map((node, idx) => {
                const tx = 24 + idx * 46;
                return (
                  <path
                    key={node.id}
                    d={`M 140 0 C 140 16, ${tx} 16, ${tx} 34`}
                    stroke={node.wireColor}
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    className="animate-wire-flow"
                  />
                );
              })}
            </svg>

            {/* Circular Social / Channel Nodes Row */}
            <div className="mt-2 lg:mt-10 flex flex-wrap items-center justify-center gap-2.5">
              {SOCIAL_NODES.map((node) => {
                const Icon = node.icon;
                const wireId = `social-${node.id}`;
                const isHot = activeCircuit.has(wireId);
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
                    onMouseEnter={() => setHoveredNode(wireId)}
                    onMouseLeave={() => setHoveredNode(null)}
                    title={node.label}
                    aria-label={node.label}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ${
                      isHot
                        ? 'border-[#CC2200] bg-[#CC2200] text-white -translate-y-1 shadow-[0_0_18px_rgba(204,34,0,0.7)]'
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
                const isHot = activeCircuit.has(wireId);
                return (
                  <li key={item.id} className="relative flex items-center">
                    <span
                      ref={(el) => {
                        navDotRefs.current[item.id] = el;
                      }}
                      className={`mr-3 h-2 w-2 shrink-0 rounded-full transition-transform duration-200 ${
                        isHot
                          ? 'bg-[#FF4422] scale-125 shadow-[0_0_8px_#CC2200]'
                          : 'bg-[#CC2200]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => handleAction(item.target)}
                      onMouseEnter={() => setHoveredNode(wireId)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className={`text-left transition-colors cursor-pointer whitespace-nowrap ${
                        isHot ? 'text-white font-bold' : 'text-white/75 hover:text-white'
                      }`}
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

          {/* Column 3: CAPABILITIES Nodes */}
          <div className="lg:col-span-3 lg:pl-4 relative z-10">
            <div className="font-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#CC2200] mb-4">
              CAPABILITIES
            </div>
            <ul className="space-y-3 font-tech text-xs">
              {SERVICE_ITEMS.map((srv) => {
                const wireId = `srv-${srv.id}`;
                const isHot = activeCircuit.has(wireId);
                return (
                  <li key={srv.id} className="flex items-center">
                    <span
                      ref={(el) => {
                        serviceDotRefs.current[srv.id] = el;
                      }}
                      className={`mr-3 h-2 w-2 shrink-0 rounded-full transition-colors ${
                        isHot ? 'bg-[#CC2200] shadow-[0_0_8px_#CC2200]' : 'bg-white/30'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => onScrollTo(srv.target)}
                      onMouseEnter={() => setHoveredNode(wireId)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className={`text-left transition-colors cursor-pointer ${
                        isHot ? 'text-white font-bold' : 'text-white/75 hover:text-[#CC2200]'
                      }`}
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
                  className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                    activeCircuit.has('wire-contact')
                      ? 'bg-[#CC2200] shadow-[0_0_8px_#CC2200]'
                      : 'bg-white/30'
                  }`}
                />
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#CC2200]" />
                <a
                  href={`mailto:${FOUNDER.email}`}
                  onMouseEnter={() => setHoveredNode('wire-contact')}
                  onMouseLeave={() => setHoveredNode(null)}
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
                  <span>SIGNAL LOCKED // DISPATCH CONFIRMED.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  onMouseEnter={() => setHoveredNode('wire-stay')}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="relative flex items-center"
                >
                  <span
                    ref={stayDotRef}
                    className={`mr-3 h-2 w-2 shrink-0 rounded-full transition-colors ${
                      activeCircuit.has('wire-stay')
                        ? 'bg-[#CC2200] shadow-[0_0_8px_#CC2200]'
                        : 'bg-white/30'
                    }`}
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
