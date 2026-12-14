export interface FounderProfile {
  name: string;
  role: string;
  motto: string;
  bio: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  linkedinHandle: string;
  email: string;
}

export const FOUNDER: FounderProfile = {
  name: 'Pratham Shaliya',
  role: 'Founder & Lead Architect',
  motto: 'Eliminate the Convention',
  bio: 'Building Overhyped Human Solutions for founders tired of cookie-cutter templates, committee decks, and slow agencies. Every project ships direct from first principles.',
  github: 'https://github.com/overhyped-pratham',
  githubHandle: '@overhyped-pratham',
  linkedin: 'https://www.linkedin.com/in/pratham-shaliya',
  linkedinHandle: 'in/pratham-shaliya',
  email: 'ssudhirasha@gmail.com',
};

export interface ServiceCardData {
  id: string;
  index: string;
  total: string;
  spineLabel: string;
  title: string;
  shortTitle: string;
  tagline: string;
  offerings: string[];
  outcomeMetric: string;
  blueprintSummary: string;
  deliverables: string[];
  iconType: 'orbit' | 'circuit' | 'prism';
}

export interface MethodologyStage {
  numeral: string;
  tag: string;
  title: string;
  headline: string;
  description: string;
  signal: string;
}

export interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

export const HERO_TAGLINES = [
  'Eliminate the Convention_',
  'Kill Recycled Playbooks_',
  'Engineer Unfair Advantage_',
  'Human-First Rebellion_',
];

export const MARQUEE_ITEMS = [
  'ELIMINATE THE CONVENTION',
  'RADICAL PRODUCT SYSTEMS',
  'BESPOKE AI ENGINEERING',
  'ZERO BOILERPLATE',
  'SCROLL-TO-ROLL INTERFACES',
  'UNFAIR COMPETITIVE EDGE',
  'ANTI-TEMPLATE LAB',
];

export const SERVICES: ServiceCardData[] = [
  {
    id: 'convention-killing-products',
    index: '01',
    total: '03',
    spineLabel: 'OVERHYPED // 01 — ANTI-TEMPLATE ARCHITECTURE',
    title: 'CONVENTION-KILLING PRODUCT & BRAND SYSTEMS',
    shortTitle: 'Convention-Killing Products',
    tagline:
      'Your competitors all bought the same SaaS grid and the same agency deck. We strip the industry script to the studs and build an unforgettable category-of-one.',
    offerings: [
      'First-principles positioning & anti-playbook identity',
      'Bespoke design systems with editorial & kinetic soul',
      'High-conviction landing architectures that convert skeptics',
      'Zero-template component libraries built for speed',
    ],
    outcomeMetric: '3.8x Brand Recall vs. Category Baseline',
    blueprintSummary:
      'We audit every sacred cow in your category, deliberately invert the predictable UX patterns, and ship a custom product identity people actually remember.',
    deliverables: [
      'Category Convention Teardown Audit',
      'Custom Design Token & Typography System',
      'Interactive Prototype + Production React Code',
    ],
    iconType: 'prism',
  },
  {
    id: 'bespoke-ai-workflows',
    index: '02',
    total: '03',
    spineLabel: 'OVERHYPED // 02 — AUTONOMOUS SYSTEMS',
    title: 'BESPOKE AI AGENTS & AUTONOMOUS PIPELINES',
    shortTitle: 'Bespoke AI & Pipelines',
    tagline:
      'Forget brittle zap-chains and generic chatbot wrappers. We architect deterministic, human-in-the-loop AI systems that swallow operational bottlenecks whole.',
    offerings: [
      'Custom multi-agent orchestration & internal copilots',
      'Zero-hallucination retrieval & domain-tuned evaluation',
      'Legacy ERP / CRM / API surgery without downtime',
      'Telemetry-first workflows with full audit trails',
    ],
    outcomeMetric: '74% Manual Overhead Eliminated in 30 Days',
    blueprintSummary:
      'Every repetitive workflow inside your company is an artifact of outdated software conventions. We replace manual glue work with resilient, observable pipelines.',
    deliverables: [
      'Operational Bottleneck X-Ray',
      'Production Agent & API Orchestration Layer',
      'Live Observability & Latency Telemetry Dashboard',
    ],
    iconType: 'circuit',
  },
  {
    id: 'kinetic-web-experiences',
    index: '03',
    total: '03',
    spineLabel: 'OVERHYPED // 03 — KINETIC INTERFACES',
    title: 'SCROLL-TO-ROLL WEB & KINETIC INTERFACES',
    shortTitle: 'Scroll-to-Roll Experiences',
    tagline:
      'Static brochures put buyers to sleep in 4 seconds. We turn every scroll wheel tick into choreographed physics, curtain reveals, and tactile storytelling.',
    offerings: [
      '60fps Lenis + GSAP scroll-driven narrative runways',
      'Custom HTML5 Canvas & WebGL interactive centerpieces',
      'Micro-interactions, liquid glass & brutalist typography',
      'Sub-second Lighthouse performance on real devices',
    ],
    outcomeMetric: '4m 12s Avg. Session Engagement on Launch',
    blueprintSummary:
      'We fuse editorial print discipline with video-game frame pacing so your flagship web presence feels tactile, rebellious, and impossible to close.',
    deliverables: [
      'Choreographed Storyboard & Motion Spec',
      'Custom Canvas / Scroll-Linked Engine',
      'Responsive Mobile Fallback + Edge Deployment',
    ],
    iconType: 'orbit',
  },
];

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    numeral: '01',
    tag: '01 QUESTION // INTERROGATE THE STATUS QUO',
    title: 'QUESTION',
    headline: 'TEAR UP THE DEFAULT SCRIPT.',
    description:
      'Before writing a line of code, we interrogate every assumption your industry treats as gospel. Why does onboarding take six screens? Why does every competitor sound identical? Convention is just unexamined habit.',
    signal: 'CONVENTION_DETECTED -> MARKED FOR REMOVAL',
  },
  {
    numeral: '02',
    tag: '02 DISMANTLE // FIRST-PRINCIPLES SURGERY',
    title: 'DISMANTLE',
    headline: 'STRIP AWAY THE DEAD WEIGHT.',
    description:
      'We isolate the 20% of mechanics that actually move revenue, trust, and human delight—and ruthlessly delete the 80% built purely to look "enterprise." Less friction, sharper edges, zero performative bloat.',
    signal: 'BLOAT_PURGED -> 82% COMPLEXITY REDUCED',
  },
  {
    numeral: '03',
    tag: '03 ARCHITECT // REBEL ENGINEERING',
    title: 'ARCHITECT',
    headline: 'BUILD THE UNFAIR MACHINE.',
    description:
      'Designers and engineers sit in the same room—no handoff theater. We craft custom interfaces, scroll-driven narratives, and autonomous backends in tight 48-hour build loops you can click and test immediately.',
    signal: 'PROTOTYPE_LIVE -> 60FPS VERIFIED',
  },
  {
    numeral: '04',
    tag: '04 DETONATE // MARKET ENTRY',
    title: 'DETONATE',
    headline: 'LAUNCH LOUD. SCALE CLEAN.',
    description:
      'We ship directly to production with live telemetry, conversion instrumentation, and full source ownership. No vendor lock-in, no retainer hostage games—just an unfair asset that keeps compounding.',
    signal: 'ALL SYSTEMS REBELLING -> SHIPPED',
  },
];

export const FAQS: FaqItem[] = [
  {
    index: '01',
    question: 'Why are you called "Overhyped Human Solutions"?',
    answer:
      'Because the tech world is drowning in self-serious agencies claiming to "revolutionize paradigms" while shipping recycled templates. We own the irony upfront: keep the human soul, keep the audacity, and back the hype with ruthless engineering.',
  },
  {
    index: '02',
    question: 'What does "Eliminate the Convention" actually mean for my project?',
    answer:
      'It means we refuse to start from a Dribbble clone or an off-the-shelf SaaS layout. Every interaction, headline, and backend workflow is designed from first principles to make your brand unmistakably distinct—and measurably faster to understand and buy from.',
  },
  {
    index: '03',
    question: 'How fast do you go from kickoff to something clickable?',
    answer:
      'You see a working, interactive prototype in your browser within 48 to 72 hours. Full production launches typically ship in 2 to 5 weeks depending on system complexity—without six weeks of pointless slide decks.',
  },
  {
    index: '04',
    question: 'Do you build both the scroll-to-roll frontend AND the AI/backend systems?',
    answer:
      'Yes. We are full-stack rebel engineers. The same team crafting your 60fps scroll choreography and brutalist editorial typography also builds custom LLM pipelines, API integrations, and production cloud infrastructure.',
  },
  {
    index: '05',
    question: 'Will heavy scroll animations ruin our mobile experience or SEO?',
    answer:
      'Never. Just like top-tier editorial labs, our heavy horizontal runways and sticky curtain wipes run cleanly on desktop viewports while swapping to crisp, tactile, instant-loading vertical layouts on mobile—preserving Core Web Vitals and semantic crawlability.',
  },
  {
    index: '06',
    question: 'Do we own 100% of the code and intellectual property?',
    answer:
      'Always. Zero proprietary black-box builders, zero monthly hostage fees. You get clean TypeScript/React repositories, documentation, and full IP transfer on day one.',
  },
  {
    index: '07',
    question: 'Who is NOT a good fit for Overhyped Human Solutions?',
    answer:
      'Teams looking for a safe, committee-approved corporate brochure that blends into the Fortune 500 wallpaper. If you want to look like everyone else, there are ten thousand conventional agencies ready to take your money.',
  },
];

export {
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
} from './advisorCatalog';


