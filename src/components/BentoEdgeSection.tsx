export function BentoEdgeSection() {
  return (
    <section
      id="edge"
      className="relative z-20 bg-[#FFFFFF] border-t-2 border-[#000000] px-4 py-16 sm:px-6 md:py-24 md:px-12 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Header */}
        <div className="relative mb-10 md:mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="pointer-events-none absolute -top-6 right-0 font-display text-[9rem] md:text-[12rem] leading-none text-stroke-subtle select-none hidden md:block">
            05
          </div>

          <div className="relative z-10">
            <div className="font-tech text-xs font-bold uppercase tracking-[0.2em] text-[#549A00] mb-4">
              ✦ 05 // UNFAIR_ADVANTAGE
            </div>
            <h2 className="font-display uppercase text-[2.4rem] sm:text-5xl md:text-6xl lg:text-7xl leading-[0.9] tracking-tight text-[#000000]">
              ENGINEERED TO BREAK RULES.{' '}
              <span className="relative inline-block">
                BUILT FOR REBELS.
                {/* Hand-drawn NVIDIA Green SVG Loop */}
                <svg
                  className="pointer-events-none absolute -inset-x-3 -inset-y-2 w-[calc(100%+24px)] h-[calc(100%+16px)]"
                  viewBox="0 0 360 90"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M14 48C10 18 98 6 196 9C298 12 350 26 346 50C342 74 268 83 176 81C84 79 18 68 20 44"
                    stroke="#76B900"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>

          <p className="relative z-10 max-w-md font-tech text-xs md:text-sm leading-relaxed text-[#636363]">
            // WHY FOUNDERS DITCH LEGACY AGENCIES FOR OVERHYPED HUMAN SOLUTIONS. NO SLIDE
            THEATER. PURE SHIPPING VELOCITY.
          </p>
        </div>

        {/* Top 3-Column Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 01: Anti-Template Node Graph */}
          <div className="flex flex-col justify-between chamfer-panel border-2 border-[#000000] bg-[#F7F7F7] p-6 brutal-shadow-sm transition-transform hover:-translate-y-1">
            <div className="flex items-center justify-between font-tech text-[11px] font-bold text-[#549A00] mb-4">
              <span>01 / 05</span>
              <span className="text-[#636363]">ARCHITECTURE</span>
            </div>

            <div className="border-2 border-[#000000] bg-white p-4 mb-5">
              <svg viewBox="0 0 280 110" className="w-full h-28" fill="none">
                <line x1="58" y1="30" x2="132" y2="55" stroke="#000000" strokeOpacity="0.25" strokeDasharray="4 4" />
                <line x1="58" y1="80" x2="132" y2="55" stroke="#76B900" strokeWidth="2.5" />
                <line x1="148" y1="55" x2="222" y2="55" stroke="#76B900" strokeWidth="2.5" />

                <rect x="8" y="16" width="54" height="26" rx="3" fill="#F7F7F7" stroke="#000000" />
                <text x="35" y="33" textAnchor="middle" fill="#636363" fontSize="8" fontFamily="JetBrains Mono">
                  CLONE ✕
                </text>

                <rect x="8" y="67" width="54" height="26" rx="3" fill="#000000" />
                <text x="35" y="84" textAnchor="middle" fill="#A5DE15" fontSize="8" fontFamily="JetBrains Mono">
                  TRUTH
                </text>

                <circle cx="140" cy="55" r="22" fill="#76B900" stroke="#000000" strokeWidth="2" />
                <text x="140" y="58" textAnchor="middle" fill="#000000" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">
                  OHS
                </text>

                <rect x="212" y="40" width="60" height="30" rx="3" fill="#000000" />
                <text x="242" y="58" textAnchor="middle" fill="#76B900" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono">
                  OUTLIER
                </text>
              </svg>
            </div>

            <div>
              <h3 className="font-display uppercase text-2xl text-[#000000] mb-2">
                First-Principles Thinking
              </h3>
              <p className="text-sm text-[#4B4B4B] font-ui leading-relaxed">
                We discard category norms at the door and architect from raw user intent—not
                someone else&apos;s Figma kit.
              </p>
            </div>
          </div>

          {/* Card 02: Custom Code, Not No-Code */}
          <div className="flex flex-col justify-between chamfer-panel border-2 border-[#000000] bg-[#F7F7F7] p-6 brutal-shadow-sm transition-transform hover:-translate-y-1">
            <div className="flex items-center justify-between font-tech text-[11px] font-bold text-[#549A00] mb-4">
              <span>02 / 05</span>
              <span className="text-[#636363]">ENGINEERING</span>
            </div>

            <div className="border-2 border-[#000000] bg-[#0C0C0C] p-4 mb-5 font-tech text-[11px] text-white">
              <div className="flex items-center gap-1.5 mb-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#76B900]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#A5DE15]" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                <span className="ml-auto text-[9px] text-[#898989]">zsh</span>
              </div>
              <p className="text-white/85">
                <span className="text-[#76B900] font-bold">&gt;</span> ohs init --no-boilerplate
              </p>
              <p className="text-[#A5DE15] mt-1">✔ Zero page-builder bloat</p>
              <p className="text-[#A5DE15]">✔ Custom TypeScript + GSAP</p>
              <p className="text-[#898989] mt-1">bundle: 48kb gzipped</p>
            </div>

            <div>
              <h3 className="font-display uppercase text-2xl text-[#000000] mb-2">
                Hand-Crafted Codebase
              </h3>
              <p className="text-sm text-[#4B4B4B] font-ui leading-relaxed">
                No fragile Webflow spaghetti or bloated no-code wrappers. Clean, extensible,
                production-grade repositories you own outright.
              </p>
            </div>
          </div>

          {/* Card 03: Lean & Fast Radial Telemetry Gauge */}
          <div className="flex flex-col justify-between chamfer-panel border-2 border-[#000000] bg-[#F7F7F7] p-6 brutal-shadow-sm transition-transform hover:-translate-y-1">
            <div className="flex items-center justify-between font-tech text-[11px] font-bold text-[#549A00] mb-4">
              <span>03 / 05</span>
              <span className="text-[#636363]">VELOCITY</span>
            </div>

            <div className="border-2 border-[#000000] bg-white p-4 mb-5 flex items-center justify-between gap-4">
              <svg viewBox="0 0 100 100" className="w-24 h-24 shrink-0">
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="#000000"
                  strokeOpacity="0.1"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="#76B900"
                  strokeWidth="8"
                  strokeDasharray="238"
                  strokeDashoffset="12"
                  strokeLinecap="square"
                  transform="rotate(-90 50 50)"
                />
                <text
                  x="50"
                  y="54"
                  textAnchor="middle"
                  fill="#000000"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="JetBrains Mono"
                >
                  100%
                </text>
              </svg>
              <div className="font-tech text-[11px] space-y-2 w-full">
                <div className="flex justify-between border-b border-black/10 pb-1">
                  <span className="text-[#636363]">CRAFT</span>
                  <span className="font-bold text-[#000000]">100%</span>
                </div>
                <div className="flex justify-between border-b border-black/10 pb-1">
                  <span className="text-[#636363]">BUREAUCRACY</span>
                  <span className="font-bold text-[#549A00]">0%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#636363]">1ST PROTOTYPE</span>
                  <span className="font-bold text-[#000000]">48H</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display uppercase text-2xl text-[#000000] mb-2">
                Obsessive Speed
              </h3>
              <p className="text-sm text-[#4B4B4B] font-ui leading-relaxed">
                Senior builders talk directly to founders. Zero account-manager telephone
                games, zero wasted sprints.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 2-Column Wide Bento Row */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 04: Asymmetric Outcomes + Area Sparkline */}
          <div className="flex flex-col justify-between chamfer-panel border-2 border-[#000000] bg-[#F7F7F7] p-6 md:p-8 brutal-shadow-sm transition-transform hover:-translate-y-1">
            <div className="flex items-center justify-between font-tech text-[11px] font-bold text-[#549A00] mb-4">
              <span>04 / 05</span>
              <span className="text-[#636363]">ASYMMETRIC OUTCOMES</span>
            </div>

            <div className="border-2 border-[#000000] bg-white p-4 sm:p-5 mb-6">
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
                <div className="border border-black/15 bg-[#F7F7F7] p-2.5 sm:p-3">
                  <div className="font-tech text-base sm:text-lg md:text-2xl font-bold text-[#549A00]">
                    3.8x
                  </div>
                  <div className="font-tech text-[9px] sm:text-[10px] uppercase text-[#636363] leading-tight">
                    Brand Recall
                  </div>
                </div>
                <div className="border border-black/15 bg-[#F7F7F7] p-2.5 sm:p-3">
                  <div className="font-tech text-base sm:text-lg md:text-2xl font-bold text-[#000000]">
                    74%
                  </div>
                  <div className="font-tech text-[9px] sm:text-[10px] uppercase text-[#636363] leading-tight">
                    Ops Automated
                  </div>
                </div>
                <div className="border border-black/15 bg-[#F7F7F7] p-2.5 sm:p-3">
                  <div className="font-tech text-base sm:text-lg md:text-2xl font-bold text-[#000000]">
                    0
                  </div>
                  <div className="font-tech text-[9px] sm:text-[10px] uppercase text-[#636363] leading-tight">
                    Templates
                  </div>
                </div>
              </div>

              <svg viewBox="0 0 400 72" className="w-full h-16" fill="none">
                <defs>
                  <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#76B900" stopOpacity="0.38" />
                    <stop offset="100%" stopColor="#A5DE15" stopOpacity="0.04" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 64 L52 56 L104 59 L156 42 L212 45 L268 24 L330 16 L400 6 L400 72 L0 72 Z"
                  fill="url(#sparkFill)"
                />
                <path
                  d="M0 64 L52 56 L104 59 L156 42 L212 45 L268 24 L330 16 L400 6"
                  stroke="#76B900"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="400" cy="6" r="4.5" fill="#000000" stroke="#76B900" strokeWidth="2" />
              </svg>
            </div>

            <div>
              <h3 className="font-display uppercase text-2xl sm:text-3xl text-[#000000] mb-2">
                Measurable Rebellion, Not Art-School Vanity
              </h3>
              <p className="text-sm md:text-base text-[#4B4B4B] font-ui leading-relaxed">
                Eliminating convention only matters if it sharpens conversion, slashes
                operational drag, and makes your startup impossible to ignore. Every kinetic
                surface is wired to real revenue metrics.
              </p>
            </div>
          </div>

          {/* Card 05: Global Human Network Map */}
          <div className="flex flex-col justify-between chamfer-panel border-2 border-[#000000] bg-[#F7F7F7] p-6 md:p-8 brutal-shadow-sm transition-transform hover:-translate-y-1">
            <div className="flex items-center justify-between font-tech text-[11px] font-bold text-[#549A00] mb-4">
              <span>05 / 05</span>
              <span className="text-[#636363]">GLOBAL COLLECTIVE</span>
            </div>

            <div className="border-2 border-[#000000] bg-[#0C0C0C] p-5 mb-6 relative overflow-hidden">
              <svg viewBox="0 0 420 155" className="w-full h-36" fill="none">
                {/* Dotted matrix backdrop */}
                {Array.from({ length: 18 }).map((_, col) =>
                  Array.from({ length: 7 }).map((__, row) => (
                    <circle
                      key={`${col}-${row}`}
                      cx={16 + col * 23}
                      cy={14 + row * 21}
                      r="1.4"
                      fill="rgba(118,185,0,0.22)"
                    />
                  ))
                )}

                {/* Curved global delivery arcs */}
                <path
                  d="M64 78 Q 145 12 215 62"
                  stroke="#A5DE15"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <path
                  d="M215 62 Q 290 22 356 88"
                  stroke="#76B900"
                  strokeWidth="2.5"
                />
                <path
                  d="M64 78 Q 210 142 356 88"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.5"
                />

                {/* Hub Nodes */}
                {[
                  { x: 64, y: 78, label: 'SF / NYC', color: '#FFFFFF' },
                  { x: 215, y: 62, label: 'LDN / BER', color: '#76B900' },
                  { x: 356, y: 88, label: 'BLR / TOK', color: '#A5DE15' },
                ].map((hub) => (
                  <g key={hub.label}>
                    <circle cx={hub.x} cy={hub.y} r="7" fill={hub.color} />
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r="12"
                      stroke={hub.color}
                      strokeOpacity="0.45"
                    />
                    <text
                      x={hub.x}
                      y={hub.y + 24}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9"
                      fontFamily="JetBrains Mono"
                    >
                      {hub.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div>
              <h3 className="font-display uppercase text-2xl sm:text-3xl text-[#000000] mb-2">
                Follow-the-Sun Human Craft
              </h3>
              <p className="text-sm md:text-base text-[#4B4B4B] font-ui leading-relaxed">
                Small senior cells spanning North America, Europe, and India—shipping around
                the clock for ambitious startups who refuse to wait on legacy timelines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
