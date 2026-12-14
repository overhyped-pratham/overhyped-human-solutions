import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Briefcase, Check, Layers, Sliders, User } from 'lucide-react';
import {
  ADVISOR_CADENCES,
  ADVISOR_DELIVERY_MODES,
  ADVISOR_PRODUCTS,
  ADVISOR_TRACK_META,
  computeAdvisorSpec,
  type AdvisorBroBrief,
  type AdvisorCadence,
  type AdvisorConfiguredSpec,
  type AdvisorDeliveryMode,
  type AdvisorProduct,
  type AdvisorTrack,
} from '../data/siteData';

interface AdvisorBroSectionProps {
  onDeployProduct: (brief: AdvisorBroBrief) => void;
}

export function AdvisorBroSection({ onDeployProduct }: AdvisorBroSectionProps) {
  const [products, setProducts] = useState<AdvisorProduct[]>(ADVISOR_PRODUCTS);
  const [trackMetaMap, setTrackMetaMap] = useState(ADVISOR_TRACK_META);
  const [activeTrack, setActiveTrack] = useState<AdvisorTrack>('B2P');

  const trackProducts = useMemo(
    () => products.filter((p) => p.track === activeTrack),
    [products, activeTrack]
  );

  const [selectedProductId, setSelectedProductId] = useState<string>(
    ADVISOR_PRODUCTS[0].id
  );
  const [selectedModules, setSelectedModules] = useState<string[]>(
    ADVISOR_PRODUCTS[0].customModules.slice(0, 2)
  );
  const [cadence, setCadence] = useState<AdvisorCadence>('Standard Sprint');
  const [deliveryMode, setDeliveryMode] =
    useState<AdvisorDeliveryMode>('Done-For-You');

  const selectedProduct: AdvisorProduct = useMemo(() => {
    return (
      trackProducts.find((p) => p.id === selectedProductId) ?? trackProducts[0]
    );
  }, [trackProducts, selectedProductId]);

  const [liveSpec, setLiveSpec] = useState<AdvisorConfiguredSpec>(() =>
    computeAdvisorSpec({
      product: ADVISOR_PRODUCTS[0],
      selectedModules: ADVISOR_PRODUCTS[0].customModules.slice(0, 2),
      cadence: 'Standard Sprint',
      deliveryMode: 'Done-For-You',
    })
  );
  const [isSyncingSpec, setIsSyncingSpec] = useState(false);

  // Sync catalog from backend API on mount
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/advisor-bro/products', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        }
        if (data && data.tracks) {
          setTrackMetaMap(data.tracks);
        }
      })
      .catch(() => {
        // Keep initial bundled catalog on abort/offline
      });
    return () => controller.abort();
  }, []);

  // Recompute authoritative spec sheet via backend endpoint
  useEffect(() => {
    if (!selectedProduct) return;

    const controller = new AbortController();
    setIsSyncingSpec(true);

    fetch('/api/advisor-bro/configure', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        track: activeTrack,
        productId: selectedProduct.id,
        selectedModules,
        cadence,
        deliveryMode,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.spec) {
          setLiveSpec(data.spec);
        }
      })
      .catch(() => {
        setLiveSpec(
          computeAdvisorSpec({
            product: selectedProduct,
            selectedModules,
            cadence,
            deliveryMode,
          })
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsSyncingSpec(false);
        }
      });

    return () => controller.abort();
  }, [activeTrack, selectedProduct, selectedModules, cadence, deliveryMode]);

  const trackMeta = trackMetaMap[activeTrack];

  const handleTrackChange = (track: AdvisorTrack) => {
    setActiveTrack(track);
    const firstInTrack = products.find((p) => p.track === track);
    if (firstInTrack) {
      setSelectedProductId(firstInTrack.id);
      setSelectedModules(firstInTrack.customModules.slice(0, 2));
    }
  };

  const handleSelectProduct = (product: AdvisorProduct) => {
    setSelectedProductId(product.id);
    setSelectedModules(product.customModules.slice(0, 2));
  };

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) => {
      if (prev.includes(mod)) {
        return prev.length > 1 ? prev.filter((m) => m !== mod) : prev;
      }
      return [...prev, mod];
    });
  };

  const handleDeploy = () => {
    onDeployProduct({
      track: activeTrack,
      product: selectedProduct,
      selectedModules,
      cadence,
      deliveryMode,
      spec: liveSpec,
    });
  };

  return (
    <section
      id="advisor-bro"
      className="relative z-20 bg-[#0A0A0A] text-[#F5F0E8] dot-grid-dark border-t border-[#0A0A0A] px-4 py-16 sm:px-6 md:py-24 md:px-12 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Section Header */}
        <div className="mb-10 md:mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="font-tech text-xs font-bold uppercase tracking-[0.2em] text-[#CC2200] mb-4">
              ADVISOR BRO · B2P &amp; B2B PRODUCT SUITE
            </div>
            <h2 className="font-editorial font-black uppercase text-[2rem] sm:text-5xl md:text-6xl leading-[0.94] tracking-tight text-[#F5F0E8] text-balance">
              CUSTOM BUSINESS SERVICES,{' '}
              <span className="text-[#CC2200] italic">PACKAGED AS A PRODUCT.</span>
            </h2>
          </div>

          <p className="max-w-md font-ui text-sm md:text-base leading-relaxed text-white/75">
            Stop buying vague advisory hours and 90-slide decks. Advisor Bro turns tailored
            strategy, GTM architecture, and AI operations into fixed-scope products built
            for individuals (B2P) and teams (B2B).
          </p>
        </div>

        {/* Interactive B2P vs B2B Segmented Switcher + Track Summary */}
        <div className="mb-8 rounded-2xl border border-white/20 bg-[#141414] p-4 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            {/* Segmented Mode Buttons */}
            <div
              role="tablist"
              aria-label="Advisor Bro service track"
              className="inline-flex w-full sm:w-auto rounded-xl border border-white/20 bg-[#0A0A0A] p-1.5 gap-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTrack === 'B2P'}
                onClick={() => handleTrackChange('B2P')}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-tech text-xs font-bold uppercase tracking-[0.12em] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTrack === 'B2P'
                    ? 'bg-[#CC2200] text-white'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <User className="h-3.5 w-3.5 shrink-0" />
                <span>B2P · Business to Person</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTrack === 'B2B'}
                onClick={() => handleTrackChange('B2B')}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-tech text-xs font-bold uppercase tracking-[0.12em] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTrack === 'B2B'
                    ? 'bg-[#CC2200] text-white'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Briefcase className="h-3.5 w-3.5 shrink-0" />
                <span>B2B · Business to Business</span>
              </button>
            </div>

            {/* Track Context Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 flex-1 lg:max-w-2xl font-tech text-xs">
              <div className="border-t sm:border-t-0 sm:border-l border-white/15 pt-3 sm:pt-0 sm:pl-4">
                <div className="text-[10px] uppercase tracking-[0.16em] text-white/45 mb-1">
                  TARGET BUYER
                </div>
                <div className="text-[#F5F0E8] font-medium">{trackMeta.fullName}</div>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-white/15 pt-3 sm:pt-0 sm:pl-4">
                <div className="text-[10px] uppercase tracking-[0.16em] text-white/45 mb-1">
                  DELIVERY FORMAT
                </div>
                <div className="text-[#F5F0E8] font-medium">{trackMeta.format}</div>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-white/15 pt-3 sm:pt-0 sm:pl-4">
                <div className="text-[10px] uppercase tracking-[0.16em] text-white/45 mb-1">
                  IP &amp; OWNERSHIP
                </div>
                <div className="text-[#CC2200] font-bold">{trackMeta.ownership}</div>
              </div>
            </div>
          </div>

          <p className="mt-4 pt-4 border-t border-white/10 font-ui text-xs sm:text-sm text-white/70 max-w-4xl">
            {trackMeta.description}
          </p>
        </div>

        {/* 3 Productized Service Cards for Active Track */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {trackProducts.map((product) => {
            const isSelected = selectedProduct.id === product.id;
            return (
              <article
                key={product.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 ${
                  isSelected
                    ? 'border-[#CC2200] bg-[#F5F0E8] text-[#0A0A0A] brutal-shadow-red -translate-y-1'
                    : 'border-white/20 bg-[#141414] text-[#F5F0E8] hover:border-white/45'
                }`}
              >
                <div>
                  {/* Card Top Metadata (Zero-pill clean text) */}
                  <div
                    className={`flex items-center justify-between gap-2 font-tech text-[11px] uppercase tracking-[0.14em] tabular-nums pb-4 border-b ${
                      isSelected
                        ? 'border-[#0A0A0A]/15 text-[#0A0A0A]'
                        : 'border-white/10 text-white/70'
                    }`}
                  >
                    <span className="font-bold text-[#CC2200]">{product.sku}</span>
                    <span>{product.cadence}</span>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    <div
                      className={`font-tech text-[10px] uppercase tracking-[0.14em] ${
                        isSelected ? 'text-[#3A3A3A]' : 'text-white/55'
                      }`}
                    >
                      {product.audience}
                    </div>
                    <h3 className="font-editorial font-black uppercase text-2xl leading-[1.02] tracking-tight">
                      {product.name}
                    </h3>
                    <p
                      className={`font-ui text-sm leading-relaxed ${
                        isSelected ? 'text-[#3A3A3A]' : 'text-white/75'
                      }`}
                    >
                      {product.summary}
                    </p>
                  </div>

                  {/* Included Deliverables */}
                  <div
                    className={`mt-5 pt-4 border-t ${
                      isSelected ? 'border-[#0A0A0A]/15' : 'border-white/10'
                    }`}
                  >
                    <div
                      className={`font-tech text-[10px] font-bold uppercase tracking-[0.18em] mb-2.5 ${
                        isSelected ? 'text-[#0A0A0A]' : 'text-white/60'
                      }`}
                    >
                      SHIPPED ARTIFACTS
                    </div>
                    <ul className="space-y-2">
                      {product.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 font-ui text-xs sm:text-sm"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CC2200]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action */}
                <div
                  className={`mt-6 pt-4 border-t flex items-center justify-between gap-3 ${
                    isSelected ? 'border-[#0A0A0A]/15' : 'border-white/10'
                  }`}
                >
                  <span
                    className={`font-tech text-[10px] leading-snug ${
                      isSelected ? 'text-[#3A3A3A]' : 'text-white/55'
                    }`}
                  >
                    {product.outcome}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleSelectProduct(product)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-tech text-[11px] font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#0A0A0A] text-white'
                        : 'border border-white/25 bg-white/5 text-white hover:bg-[#CC2200] hover:border-[#CC2200]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#CC2200]" />
                        <span>Configured</span>
                      </>
                    ) : (
                      <span>Customize</span>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Advisor Bro Product Configurator */}
        <div className="rounded-2xl sm:rounded-3xl border-2 border-[#0A0A0A] bg-[#F5F0E8] text-[#0A0A0A] p-6 sm:p-8 md:p-10 brutal-shadow-red">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Customization Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0A0A0A]/15 pb-4">
                <div className="flex items-center gap-2 font-tech text-xs font-bold uppercase tracking-[0.18em] text-[#CC2200]">
                  <Sliders className="h-4 w-4" />
                  <span>CONFIGURE YOUR ADVISOR BRO PRODUCT</span>
                </div>
                <span className="font-tech text-xs font-bold uppercase tracking-[0.14em] text-[#3A3A3A] tabular-nums">
                  {liveSpec.signatureCode}
                </span>
              </div>

              <div>
                <div className="font-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                  1. SELECT CUSTOMIZATION MODULES ({selectedModules.length} ACTIVE)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProduct.customModules.map((mod) => {
                    const active = selectedModules.includes(mod);
                    return (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => toggleModule(mod)}
                        aria-pressed={active}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left font-tech text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white brutal-shadow-sm'
                            : 'border-[#0A0A0A]/25 bg-white text-[#0A0A0A] hover:border-[#CC2200]'
                        }`}
                      >
                        <span className="truncate">{mod}</span>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            active
                              ? 'border-[#CC2200] bg-[#CC2200] text-white'
                              : 'border-[#0A0A0A]/30 bg-transparent'
                          }`}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="font-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-2.5">
                    2. DELIVERY PACE
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ADVISOR_CADENCES.map((option) => {
                      const active = cadence === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setCadence(option)}
                          className={`rounded-lg border px-3 py-2 font-tech text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'border-[#0A0A0A] bg-[#CC2200] text-white'
                              : 'border-[#0A0A0A]/25 bg-white text-[#0A0A0A] hover:border-[#0A0A0A]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="font-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-2.5">
                    3. EXECUTION MODE
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ADVISOR_DELIVERY_MODES.map((mode) => {
                      const active = deliveryMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setDeliveryMode(mode)}
                          className={`rounded-lg border px-3 py-2 font-tech text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                              : 'border-[#0A0A0A]/25 bg-white text-[#0A0A0A] hover:border-[#0A0A0A]'
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Live Tailored Spec Sheet & Deploy CTA */}
            <div className="lg:col-span-5 rounded-2xl border border-[#0A0A0A] bg-white p-6 brutal-shadow flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#0A0A0A]/15 pb-3">
                  <div className="flex items-center gap-2 font-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                    <Layers className="h-4 w-4 text-[#CC2200]" />
                    <span>PRODUCT SPEC SHEET</span>
                  </div>
                  <span className="font-tech text-[11px] font-bold text-[#CC2200] tabular-nums">
                    {activeTrack} TRACK
                  </span>
                </div>

                <div>
                  <div className="font-editorial font-black uppercase text-2xl leading-tight text-[#0A0A0A]">
                    {liveSpec.productName}
                  </div>
                  <div className="mt-1 font-tech text-xs text-[#3A3A3A]">
                    {liveSpec.scopeTier} · {liveSpec.deliveryMode}
                  </div>
                </div>

                {/* Live Calculated Metrics */}
                <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#0A0A0A]/15 bg-[#F5F0E8] p-3.5 font-tech tabular-nums">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.14em] text-[#3A3A3A]">
                      EST. TURNAROUND
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#0A0A0A] mt-0.5">
                      {isSyncingSpec ? '...' : `${liveSpec.estimatedDays} Days`}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.14em] text-[#3A3A3A]">
                      FIXED-SCOPE EST.
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#CC2200] mt-0.5">
                      {isSyncingSpec ? '...' : liveSpec.investmentRange}
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#0A0A0A]/10 pt-3">
                  <div className="font-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[#3A3A3A] mb-2">
                    INCLUDED CUSTOM MODULES
                  </div>
                  <ul className="space-y-1.5">
                    {liveSpec.selectedModules.map((mod) => (
                      <li
                        key={mod}
                        className="flex items-center gap-2 font-ui text-xs sm:text-sm font-medium text-[#0A0A0A]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#CC2200]" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleDeploy}
                  className="group w-full inline-flex items-center justify-center gap-2.5 rounded-full border border-[#0A0A0A] bg-[#CC2200] px-6 py-3.5 font-tech text-xs font-bold uppercase tracking-[0.14em] text-white brutal-shadow-sm hover:bg-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Deploy This Product</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <p className="text-center font-tech text-[10px] uppercase tracking-[0.12em] text-[#3A3A3A]">
                  FIXED SCOPE · ZERO RETAINER LOCK-IN · FOUNDER-DIRECT
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
