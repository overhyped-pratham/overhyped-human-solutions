export type AdvisorTrack = 'B2P' | 'B2B';
export type AdvisorCadence = '48H Flash' | 'Standard Sprint' | 'Full System';
export type AdvisorDeliveryMode = 'Done-For-You' | 'Co-Build Sprint';

export interface AdvisorProduct {
  id: string;
  sku: string;
  track: AdvisorTrack;
  name: string;
  shortName: string;
  cadence: string;
  baseDays: number;
  basePriceUsd: number;
  audience: string;
  summary: string;
  deliverables: string[];
  customModules: string[];
  outcome: string;
}

export interface AdvisorConfiguredSpec {
  track: AdvisorTrack;
  productId: string;
  sku: string;
  productName: string;
  selectedModules: string[];
  cadence: AdvisorCadence;
  deliveryMode: AdvisorDeliveryMode;
  estimatedDays: number;
  scopeTier: string;
  investmentRange: string;
  signatureCode: string;
  deliverables: string[];
}

export interface AdvisorBroBrief {
  track: AdvisorTrack;
  product: AdvisorProduct;
  selectedModules: string[];
  cadence: AdvisorCadence;
  deliveryMode: AdvisorDeliveryMode;
  spec?: AdvisorConfiguredSpec;
}

export const ADVISOR_CADENCES: AdvisorCadence[] = [
  '48H Flash',
  'Standard Sprint',
  'Full System',
];

export const ADVISOR_DELIVERY_MODES: AdvisorDeliveryMode[] = [
  'Done-For-You',
  'Co-Build Sprint',
];

export const ADVISOR_TRACK_META: Record<
  AdvisorTrack,
  {
    label: string;
    fullName: string;
    subtitle: string;
    format: string;
    ownership: string;
    description: string;
  }
> = {
  B2P: {
    label: 'B2P // BUSINESS TO PERSON',
    fullName: 'For Solo Founders, Operators & Execs',
    subtitle: 'One human. Maximum leverage. Zero fluff.',
    format: 'Direct 1:1 Productized Sprints',
    ownership: '100% Personal IP & Systems',
    description:
      'Built for individual builders, creators, and executives who want their personal brand, offer architecture, and AI workflows packaged into an unfair personal operating system.',
  },
  B2B: {
    label: 'B2B // BUSINESS TO BUSINESS',
    fullName: 'For Startups, Growth Teams & Enterprises',
    subtitle: 'Category-breaking systems built for revenue.',
    format: 'Embedded Cross-Functional Pods',
    ownership: 'Full Code, Pipelines & Playbooks',
    description:
      'Built for ambitious companies replacing bloated agencies and slow consulting retainers with fixed-scope, custom-engineered GTM, web, and AI revenue products.',
  },
};

export const ADVISOR_PRODUCTS: AdvisorProduct[] = [
  {
    id: 'b2p-offer-engine',
    sku: 'B2P-01',
    track: 'B2P',
    name: 'Personal Category & Offer Engine',
    shortName: 'Offer Engine',
    cadence: '5-Day Sprint',
    baseDays: 5,
    basePriceUsd: 2400,
    audience: 'Founders, Consultants & Independent Creators',
    summary:
      'Turn scattered expertise into a razor-sharp productized offer, anti-generic positioning, and a conversion-ready flagship page.',
    deliverables: [
      'Positioning & Anti-Playbook Messaging Matrix',
      'Flagship Offer Pricing & Packaging Architecture',
      'Bespoke Personal Storefront & Booking Flow',
    ],
    customModules: [
      'Offer & Pricing Surgery',
      'Flagship Personal Site',
      'Inbound Lead Magnet Flow',
      'Pitch & Narrative Script',
    ],
    outcome: 'Launch a category-of-one personal product in 5 days',
  },
  {
    id: 'b2p-solo-ai-stack',
    sku: 'B2P-02',
    track: 'B2P',
    name: 'Solo Operator AI Copilot Stack',
    shortName: 'Solo AI Stack',
    cadence: '72-Hour Build',
    baseDays: 3,
    basePriceUsd: 1900,
    audience: 'High-Output Operators & One-Person Businesses',
    summary:
      'Eliminate manual inbox, research, and content glue-work with deterministic AI workflows wired directly into your daily tools.',
    deliverables: [
      'Personal Workflow Bottleneck Audit',
      'Custom Research, Triage & Drafting Agents',
      'Private Prompt & Automation Command Center',
    ],
    customModules: [
      'Inbox & CRM Auto-Triage',
      'Research & Brief Synthesizer',
      'Content Distribution Pipeline',
      'Voice-to-Task Capture',
    ],
    outcome: '12+ hours reclaimed per week without hiring headcount',
  },
  {
    id: 'b2p-war-room',
    sku: 'B2P-03',
    track: 'B2P',
    name: '1:1 Founder War-Room Advisory',
    shortName: 'War-Room Sprint',
    cadence: '48-Hour Turnaround',
    baseDays: 2,
    basePriceUsd: 1400,
    audience: 'Pre-Seed to Series A Founders & Builders',
    summary:
      'Direct architectural, GTM, and product teardown with Pratham—skipping months of expensive trial-and-error.',
    deliverables: [
      '90-Minute Live Product & Pitch Interrogation',
      'Annotated UX / Stack / Distribution Teardown',
      'Executable 30-Day Build & Launch Roadmap',
    ],
    customModules: [
      'Landing & Conversion Audit',
      'AI Architecture Review',
      'Fundraising Narrative Polish',
      '30-Day Execution Blueprint',
    ],
    outcome: 'Crystal-clear execution plan in 48 hours flat',
  },
  {
    id: 'b2b-gtm-machine',
    sku: 'B2B-01',
    track: 'B2B',
    name: 'Category-of-One GTM & Web Machine',
    shortName: 'GTM & Web Machine',
    cadence: '2-Week System',
    baseDays: 14,
    basePriceUsd: 6800,
    audience: 'B2B SaaS, AI Startups & Challenger Brands',
    summary:
      'Replace forgettable corporate templates with a scroll-driven flagship web product and conversion architecture built to win enterprise buyers.',
    deliverables: [
      'Competitor Convention Teardown & GTM Angle',
      'Custom Kinetic React Web Experience',
      'Lead Qualification & CRM Routing Pipeline',
    ],
    customModules: [
      'Kinetic Scroll-to-Roll UI',
      'Interactive ROI / Scope Calculator',
      'CRM & Attribution Wiring',
      'Sales Enablement Micro-Site',
    ],
    outcome: 'Unmistakable brand differentiation & faster deal velocity',
  },
  {
    id: 'b2b-revops-agents',
    sku: 'B2B-02',
    track: 'B2B',
    name: 'Revenue Ops & Multi-Agent Suite',
    shortName: 'RevOps AI Suite',
    cadence: '3-Week Build',
    baseDays: 21,
    basePriceUsd: 8400,
    audience: 'Scaling Operations, Sales & Delivery Teams',
    summary:
      'Custom multi-agent pipelines that connect your ERP, CRM, support, and billing—eliminating brittle manual handoffs across departments.',
    deliverables: [
      'Cross-Team Operational Bottleneck X-Ray',
      'Deterministic AI Agents with Audit Trails',
      'Live Exception & Telemetry Control Plane',
    ],
    customModules: [
      'Automated Client Onboarding',
      'Support & Ticket Resolution Bot',
      'Outbound Signal Enrichment',
      'Executive Telemetry Digest',
    ],
    outcome: 'Up to 74% manual ops overhead eliminated in 30 days',
  },
  {
    id: 'b2b-product-lab',
    sku: 'B2B-03',
    track: 'B2B',
    name: 'Embedded Fractional Product Lab',
    shortName: 'Fractional Lab',
    cadence: '4-Week Pod',
    baseDays: 28,
    basePriceUsd: 11500,
    audience: 'Product Leaders & Innovation Teams',
    summary:
      'A senior design-and-engineering strike pod embedded directly into your company to ship new AI products, client portals, or internal tools.',
    deliverables: [
      '48-Hour Clickable Interactive Prototype',
      'Production Full-Stack TypeScript Codebase',
      'Team Handover, Docs & CI/CD Ownership',
    ],
    customModules: [
      'Custom Client Portal UI',
      'Internal Ops Workbench',
      'LLM Evaluation & Guardrails',
      'Design System Token Kit',
    ],
    outcome: 'Ship an entire v1 business product in 4 weeks with zero bloat',
  },
];

export function computeAdvisorSpec(params: {
  product: AdvisorProduct;
  selectedModules: string[];
  cadence: AdvisorCadence;
  deliveryMode: AdvisorDeliveryMode;
}): AdvisorConfiguredSpec {
  const { product, selectedModules, cadence, deliveryMode } = params;

  const validModules = selectedModules.filter((m) =>
    product.customModules.includes(m)
  );
  const activeModules =
    validModules.length > 0 ? validModules : [product.customModules[0]];

  const extraModulesCount = Math.max(0, activeModules.length - 1);

  let daysMultiplier = 1;
  let priceMultiplier = 1;
  let scopeTier = 'Focused Sprint';

  if (cadence === '48H Flash') {
    daysMultiplier = 0.55;
    priceMultiplier = 1.15;
    scopeTier = 'Rapid Flash';
  } else if (cadence === 'Full System') {
    daysMultiplier = 1.45;
    priceMultiplier = 1.4;
    scopeTier = 'Full Architecture';
  }

  const modeFactor = deliveryMode === 'Co-Build Sprint' ? 0.9 : 1;
  const moduleDaysAdd = cadence === '48H Flash' ? 0 : extraModulesCount * 1;
  const estimatedDays = Math.max(
    2,
    Math.round(product.baseDays * daysMultiplier + moduleDaysAdd)
  );

  const moduleIncrement = product.track === 'B2B' ? 950 : 350;
  const rawBase =
    (product.basePriceUsd + extraModulesCount * moduleIncrement) *
    priceMultiplier *
    modeFactor;

  const lowEstimate = Math.round(rawBase / 100) * 100;
  const highEstimate = Math.round((rawBase * 1.2) / 100) * 100;

  const cadenceCode =
    cadence === '48H Flash'
      ? 'FLASH'
      : cadence === 'Full System'
        ? 'SYS'
        : 'SPRINT';
  const modeCode = deliveryMode === 'Done-For-You' ? 'DFY' : 'COB';
  const signatureCode = `${product.sku}-${cadenceCode}-${modeCode}-${activeModules.length}M`;

  return {
    track: product.track,
    productId: product.id,
    sku: product.sku,
    productName: product.name,
    selectedModules: activeModules,
    cadence,
    deliveryMode,
    estimatedDays,
    scopeTier,
    investmentRange: `$${lowEstimate.toLocaleString('en-US')} – $${highEstimate.toLocaleString('en-US')}`,
    signatureCode,
    deliverables: [
      ...product.deliverables,
      ...activeModules.map((mod) => `Custom Module: ${mod}`),
    ],
  };
}
