import { useState } from 'react';
import { ArrowUpRight, Check, Github, Globe, Linkedin, Mail, Radio, Terminal } from 'lucide-react';
import { FOUNDER } from '../data/siteData';

interface NodeFooterProps {
  onScrollTo: (id: string) => void;
  onOpenModal: () => void;
}

const SOCIAL_NODES = [
  { id: 'github', label: 'GitHub', icon: Github, href: FOUNDER.github, external: true },
  { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, href: FOUNDER.linkedin, external: true },
  { id: 'mail', label: 'Email', icon: Mail, href: `mailto:${FOUNDER.email}`, external: false },
  { id: 'web', label: 'Top', icon: Globe, href: '#hero', external: false },
  { id: 'cli', label: 'Capabilities', icon: Terminal, href: '#capabilities', external: false },
  { id: 'signal', label: 'Method', icon: Radio, href: '#method', external: false },
];

export function NodeFooter({ onScrollTo, onOpenModal }: NodeFooterProps) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="contact"
      className="relative z-20 bg-[#0A0A0A] text-[#F5F0E8] dot-grid-dark border-t border-[#0A0A0A] overflow-hidden"
    >
      {/* Subtle Ambient Vermilion Glow */}
      <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-64 w-[520px] rounded-full bg-[#CC2200]/20 blur-[110px]" />

      <div className="relative mx-auto max-w-[1360px] px-6 pt-16 pb-10 md:px-12">
        {/* n8n-style Node Hub + Cubic Bezier Wires */}
        <div className="mb-14 rounded-2xl border border-white/15 bg-black/50 p-6 md:p-8 backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
            {/* Core Hub Node */}
            <div className="lg:col-span-4 rounded-xl border border-[#CC2200] bg-[#141414] p-4">
              <div className="flex items-center justify-between font-tech text-[10px] uppercase tracking-[0.18em] text-[#CC2200] mb-2">
                <span>CORE HUB v2.6</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  ONLINE
                </span>
              </div>
              <div className="font-editorial font-black text-xl tracking-tight text-white">
                OVERHYPED HUMAN SOLUTIONS
              </div>
              <div className="mt-1 font-tech text-[11px] text-white/60">
                FOUNDER: {FOUNDER.name.toUpperCase()} · {FOUNDER.motto.toUpperCase()}
              </div>
            </div>

            {/* SVG Bezier Connector Wires (Desktop) */}
            <div className="hidden lg:block lg:col-span-3">
              <svg viewBox="0 0 220 90" className="w-full h-20" fill="none">
                <defs>
                  <filter id="wire-glow">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                {[15, 30, 45, 60, 75].map((y, idx) => {
                  const active = hoveredNode !== null && idx % 2 === 0;
                  return (
                    <path
                      key={y}
                      d={`M 0 45 C 85 45, 130 ${y}, 220 ${y}`}
                      stroke={active ? '#CC2200' : 'rgba(245,240,232,0.28)'}
                      strokeWidth={active ? '2.2' : '1.4'}
                      filter={active ? 'url(#wire-glow)' : undefined}
                    />
                  );
                })}
              </svg>
            </div>

            {/* Circular Social / Channel Nodes */}
            <div className="lg:col-span-5 flex flex-wrap items-center justify-start lg:justify-end gap-3">
              {SOCIAL_NODES.map((node) => {
                const Icon = node.icon;
                const isHovered = hoveredNode === node.id;
                return (
                  <a
                    key={node.id}
                    href={node.href}
                    target={node.external ? '_blank' : undefined}
                    rel={node.external ? 'noopener noreferrer' : undefined}
                    onClick={(e) => {
                      if (node.href.startsWith('#')) {
                        e.preventDefault();
                        onScrollTo(node.href);
                      }
                    }}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className={`group flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-200 ${
                      isHovered
                        ? 'border-[#CC2200] bg-[#CC2200] text-white -translate-y-1 shadow-[0_0_18px_rgba(204,34,0,0.6)]'
                        : 'border-white/25 bg-[#141414] text-[#F5F0E8]'
                    }`}
                    title={node.label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4 Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-3 space-y-3">
            <div className="font-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#CC2200]">
              NAVIGATION
            </div>
            <ul className="space-y-2.5 font-tech text-xs text-white/75">
              {[
                ['MANIFESTO', '#manifesto'],
                ['CAPABILITIES', '#capabilities'],
                ['METHODOLOGY', '#method'],
                ['UNFAIR EDGE', '#edge'],
                ['OBJECTIONS (FAQ)', '#faq'],
              ].map(([label, href]) => (
                <li key={href}>
                  <button
                    type="button"
                    onClick={() => onScrollTo(href)}
                    className="hover:text-[#CC2200] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="font-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#CC2200]">
              CAPABILITIES
            </div>
            <ul className="space-y-2.5 font-tech text-xs text-white/75">
              <li>CONVENTION-KILLING BRANDS</li>
              <li>BESPOKE AI PIPELINES</li>
              <li>SCROLL-TO-ROLL INTERFACES</li>
              <li>FIRST-PRINCIPLES AUDITS</li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="font-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#CC2200]">
              CONTACT &amp; FOUNDER
            </div>
            <p className="font-tech text-xs text-white/90 font-bold">
              {FOUNDER.name}
            </p>
            <p className="font-tech text-xs text-white/75">
              <a
                href={`mailto:${FOUNDER.email}`}
                className="inline-flex items-center gap-1 hover:text-[#CC2200] transition-colors break-all"
              >
                {FOUNDER.email}
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </p>
            <div className="flex items-center gap-4 font-tech text-xs text-white/75">
              <a
                href={FOUNDER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#CC2200] transition-colors"
              >
                GITHUB
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={FOUNDER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#CC2200] transition-colors"
              >
                LINKEDIN
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
            <button
              type="button"
              onClick={onOpenModal}
              className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 font-tech text-[11px] uppercase tracking-[0.14em] text-white hover:border-[#CC2200] hover:bg-[#CC2200] transition-colors cursor-pointer"
            >
              BOOK STRATEGY CALL
            </button>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="font-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#CC2200]">
              STAY UPDATED
            </div>
            <p className="font-ui text-xs text-white/65">
              Zero spam. Occasional teardowns of stale industry conventions.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 font-tech text-xs text-emerald-300">
                <Check className="h-4 w-4" />
                <span>YOU&apos;RE ON THE REBEL DISPATCH.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="founder@company.com"
                  className="w-full rounded-xl border border-white/20 bg-white/5 px-3.5 py-2 font-tech text-xs text-white placeholder:text-white/35 focus:border-[#CC2200] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-[#CC2200] px-4 py-2 font-tech text-xs font-bold uppercase text-white hover:bg-white hover:text-[#0A0A0A] transition-colors cursor-pointer"
                >
                  JOIN
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Telemetry Strip */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-tech text-[11px] text-white/60">
          <div className="flex flex-wrap items-center gap-3">
            <span>© 2026 OVERHYPED HUMAN SOLUTIONS.</span>
            <span>|</span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              ALL SYSTEMS REBELLING
            </span>
          </div>

          <div className="flex items-center gap-4">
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
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="hidden sm:inline">ELIMINATE THE CONVENTION</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
