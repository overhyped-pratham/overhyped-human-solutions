import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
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
    wireColor: '#FFFFFF',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: Linkedin,
    href: FOUNDER.linkedin,
    external: true,
    wireColor: '#76B900',
  },
  {
    id: 'mail',
    label: 'Email',
    icon: Mail,
    href: `mailto:${FOUNDER.email}`,
    external: false,
    wireColor: '#A5DE15',
  },
  {
    id: 'web',
    label: 'Top',
    icon: Globe,
    href: '#hero',
    external: false,
    wireColor: '#76B900',
  },
  {
    id: 'cli',
    label: 'Capabilities',
    icon: Terminal,
    href: '#capabilities',
    external: false,
    wireColor: '#A5DE15',
  },
  {
    id: 'rebel',
    label: 'Start Rebellion',
    icon: Sparkles,
    href: '#modal',
    external: false,
    wireColor: '#BFF230',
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

    // 2. Core Hub Right Port -> Navigation Green Dot Ports
    const coreRight = centerOf(coreRightRef.current);
    if (coreRight) {
      NAV_ITEMS.forEach((item, idx) => {
        const target = centerOf(navDotRefs.current[item.id]);
        if (!target) return;
        const dx = target.x - coreRight.x;
        nextWires.push({
          id: `nav-${item.id}`,
          d: `M ${coreRight.x} ${coreRight.y} C ${coreRight.x + dx * 0.48} ${coreRight.y}, ${target.x - dx * 0.42} ${target.y}, ${target.x} ${target.y}`,
          stroke: '#76B900',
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
          stroke: 'rgba(118,185,0,0.4)',
          dashed: false,
          group: 'service',
          hasPacket: idx === 1,
          packetDur: '2.6s',
        });
      });
    }

    // 4. Navigation "Founder" -> Contact Dot
    const founderTail = centerOf(navTailRefs.current['founder']);
    const contactDot = centerOf(contactDotRef.current);
    if (founderTail && contactDot) {
      const dx = contactDot.x - founderTail.x;
      nextWires.push({
        id: 'wire-contact',
        d: `M ${founderTail.x} ${founderTail.y} C ${founderTail.x + dx * 0.72} ${founderTail.y}, ${contactDot.x - dx * 0.16} ${contactDot.y + 40}, ${contactDot.x} ${contactDot.y}`,
        stroke: 'rgba(118,185,0,0.38)',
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
        stroke: 'rgba(118,185,0,0.38)',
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
      className="relative z-20 bg-[#000000] text-[#FFFFFF] dot-grid-dark border-t-2 border-[#76B900] overflow-hidden"
    >
      {/* Subtle Ambient NVIDIA Green Glow */}
      <div
        className={`pointer-events-none absolute -top-28 left-1/4 h-64 w-[520px] rounded-full blur-[120px] transition-opacity duration-500 ${
          hoveredNode || isDragging ? 'bg-[#76B900]/30 opacity-100' : 'bg-[#76B900]/15 opacity-85'
        }`}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 pt-14 pb-10 sm:px-6 md:pt-16 md:px-12">
        {/* Interactive Canvas Header Hint */}
        <div className="hidden lg:flex items-center justify-between mb-5 font-tech text-[10px] uppercase tracking-[0.18em] text-[#898989]">
          <span>08 // WORKFLOW_GRAPH — DRAG CORE HUB TO FLEX WIRES · HOVER NODES TO TRACE CIRCUITS</span>
          <span className="text-[#76B900]">
            {hoveredNode
              ? `TRACING: ${hoveredNode.toUpperCase()}`
              : `HUB_OFFSET: (${Math.round(hubOffset.x)}, ${Math.round(hubOffset.y)})`}
          </span>
        </div>

        {/* n8n Node Graph Canvas */}
        <div
          ref={containerRef}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-8 items-start pb-14 border-b border-white/15"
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
                  ? '#BFF230'
                  : isHot
                    ? '#A5DE15'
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
                    strokeOpacity={isHot ? 1 : 0.85}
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
                          ? '#BFF230'
                          : wire.group === 'social'
                            ? wire.stroke
                            : '#A5DE15'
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
              className={`relative w-full select-none chamfer-panel border-2 bg-[#161616]/95 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-shadow ${
                isDragging
                  ? 'cursor-grabbing border-[#A5DE15] shadow-[0_0_32px_rgba(118,185,0,0.45)]'
                  : 'lg:cursor-grab border-white/25 hover:border-[#76B900]'
              }`}
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between font-tech text-[10px] uppercase tracking-[0.2em] text-[#898989] mb-5">
                <span className="flex items-center gap-2 text-white">
                  <span className="h-2 w-2 bg-[#76B900] animate-pulse" />
                  <span>CORE HUB</span>
                </span>
                <div className="flex items-center gap-2">
                  {isHubMoved && (
                    <button
                      type="button"
                      onClick={() => setHubOffset({ x: 0, y: 0 })}
                      className="inline-flex items-center gap-1 border border-[#76B900]/40 px-1.5 py-0.5 text-[9px] text-[#A5DE15] hover:border-[#76B900] hover:text-white cursor-pointer"
                      title="Reset node position"
                    >
                      <RotateCcw className="h-2.5 w-2.5" />
                      RESET
                    </button>
                  )}
                  <span>VOL. 01</span>
                  <GripVertical className="hidden lg:inline h-3.5 w-3.5 text-white/35" />
                </div>
              </div>

              {/* Brand Mark */}
              <div className="flex items-center gap-2.5 mb-4">
                <span className="font-display text-3xl md:text-4xl uppercase tracking-wide text-white">
                  OVERHYPED
                </span>
                <span className="bg-[#76B900] px-2 py-0.5 font-tech text-[9px] font-bold uppercase tracking-[0.18em] text-[#000000]">
                  HUMANS
                </span>
              </div>

              <p className="font-ui text-xs md:text-sm leading-relaxed text-[#EEEEEE]/75">
                Eliminate the convention. Custom product systems, kinetic interfaces &amp;
                bespoke AI built by{' '}
                <span className="text-white font-semibold">{FOUNDER.name}</span>.
              </p>

              {/* Right Edge Output Port */}
              <span
                ref={coreRightRef}
                className={`hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full border transition-colors ${
                  hoveredNode === 'core'
                    ? 'border-[#A5DE15] bg-[#76B900]'
                    : 'border-[#76B900]/60 bg-[#0C0C0C]'
                }`}
              />

              {/* Bottom Edge Output Port */}
              <span
                ref={coreBottomRef}
                className={`hidden lg:block absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full border transition-colors ${
                  hoveredNode === 'core'
                    ? 'border-[#A5DE15] bg-[#76B900]'
                    : 'border-[#76B900]/60 bg-[#0C0C0C]'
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
                        ? 'border-[#A5DE15] bg-[#76B900] text-[#000000] -translate-y-1 shadow-[0_0_18px_rgba(118,185,0,0.85)]'
                        : 'border-white/25 bg-[#161616] text-[#76B900] hover:text-white'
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
            <div className="font-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#76B900] mb-4">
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
                          ? 'bg-[#A5DE15] scale-125 shadow-[0_0_8px_#A5DE15]'
                          : 'bg-[#76B900]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => handleAction(item.target)}
                      onMouseEnter={() => setHoveredNode(wireId)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className={`text-left transition-colors cursor-pointer whitespace-nowrap ${
                        isHot ? 'text-[#A5DE15] font-bold' : 'text-white/75 hover:text-[#76B900]'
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
            <div className="font-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#76B900] mb-4">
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
                        isHot ? 'bg-[#A5DE15] shadow-[0_0_8px_#A5DE15]' : 'bg-white/30'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => onScrollTo(srv.target)}
                      onMouseEnter={() => setHoveredNode(wireId)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className={`text-left transition-colors cursor-pointer ${
                        isHot ? 'text-[#A5DE15] font-bold' : 'text-white/75 hover:text-[#76B900]'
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
              <div className="font-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#76B900]">
                CONTACT
              </div>
              <div className="flex items-center gap-2.5 font-tech text-xs">
                <span
                  ref={contactDotRef}
                  className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                    activeCircuit.has('wire-contact')
                      ? 'bg-[#A5DE15] shadow-[0_0_8px_#A5DE15]'
                      : 'bg-white/30'
                  }`}
                />
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#76B900]" />
                <a
                  href={`mailto:${FOUNDER.email}`}
                  onMouseEnter={() => setHoveredNode('wire-contact')}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="font-bold text-white hover:text-[#76B900] transition-colors break-all"
                >
                  {FOUNDER.email}
                </a>
              </div>
              <div className="pl-5 space-y-1 font-tech text-[11px] text-[#898989]">
                <div className="flex items-center gap-2">
                  <Globe className="h-3 w-3 text-[#76B900]/75" />
                  <span>Founder: {FOUNDER.name}</span>
                </div>
                <div className="flex items-center gap-3 pt-0.5">
                  <a
                    href={FOUNDER.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#76B900] hover:text-[#A5DE15] transition-colors"
                  >
                    GitHub ↗
                  </a>
                  <span>·</span>
                  <a
                    href={FOUNDER.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#76B900] hover:text-[#A5DE15] transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Stay Updated Node (NVIDIA Newsletter style) */}
            <div className="space-y-3">
              <div className="font-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#76B900]">
                STAY UPDATED
              </div>

              {subscribed ? (
                <div className="flex items-center gap-2 border border-[#76B900]/60 bg-[#76B900]/15 px-4 py-3 font-tech text-xs text-[#A5DE15]">
                  <Check className="h-4 w-4 shrink-0 text-[#76B900]" />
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
                        ? 'bg-[#A5DE15] shadow-[0_0_8px_#A5DE15]'
                        : 'bg-white/30'
                    }`}
                  />
                  <div className="flex flex-1 items-center border border-white/25 bg-[#161616] p-1.5 pl-4 focus-within:border-[#76B900]">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address..."
                      className="w-full bg-transparent font-tech text-xs text-white placeholder:text-[#898989] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#76B900] text-[#000000] hover:bg-[#A5DE15] transition-colors cursor-pointer"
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

        {/* Bottom Colophon & Telemetry Bar */}
        <div className="pt-8 md:pr-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-tech text-[11px] text-[#898989]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-[#76B900] text-[#000000] px-2 py-0.5 font-bold">
              完 END OF VOL. 01
            </span>
            <span>© 2026 OVERHYPED HUMAN SOLUTIONS.</span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1.5 text-[#A5DE15]">
              <span className="h-2 w-2 rounded-full bg-[#76B900] animate-pulse" />
              ALL SYSTEMS REBELLING
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-[#76B900]">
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
            <span className="hidden sm:inline text-white/20">|</span>
            <button
              type="button"
              onClick={() => onScrollTo('#hero')}
              className="inline-flex items-center gap-1 text-white underline decoration-[#76B900] decoration-2 underline-offset-4 hover:text-[#A5DE15] cursor-pointer"
            >
              <span>Read it again</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
