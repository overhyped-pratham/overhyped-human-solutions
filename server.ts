import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import {
  ADVISOR_CADENCES,
  ADVISOR_DELIVERY_MODES,
  ADVISOR_PRODUCTS,
  ADVISOR_TRACK_META,
  computeAdvisorSpec,
  type AdvisorCadence,
  type AdvisorDeliveryMode,
  type AdvisorTrack,
} from './src/data/advisorCatalog.ts';

interface DeploymentRecord {
  id: string;
  referenceCode: string;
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
  name: string;
  email: string;
  context: string;
  createdAt: string;
}

interface InquiryRecord {
  id: string;
  referenceCode: string;
  name: string;
  email: string;
  convention: string;
  createdAt: string;
}

interface StoreState {
  deployments: DeploymentRecord[];
  inquiries: InquiryRecord[];
  newsletter: string[];
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_PATH = path.resolve(DATA_DIR, 'advisor-store.json');
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let store: StoreState = {
  deployments: [],
  inquiries: [],
  newsletter: [],
};

async function loadStore() {
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreState>;
    store = {
      deployments: Array.isArray(parsed.deployments) ? parsed.deployments : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      newsletter: Array.isArray(parsed.newsletter) ? parsed.newsletter : [],
    };
  } catch {
    // First boot or ephemeral disk — keep clean in-memory store
  }
}

async function persistStore() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[Advisor Bro] Persistence fallback to memory only:', err);
  }
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function makeReferenceCode(prefix: string): string {
  const token = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${token}`;
}

function validateConfigInput(body: Record<string, unknown>) {
  const track = body.track === 'B2P' || body.track === 'B2B' ? body.track : null;
  const productId = cleanText(body.productId, 80);
  const product = ADVISOR_PRODUCTS.find(
    (p) => p.id === productId && (!track || p.track === track)
  );

  if (!product) {
    return { error: 'Invalid or unknown Advisor Bro product selected.' as const };
  }

  const rawModules = Array.isArray(body.selectedModules)
    ? body.selectedModules.filter((m): m is string => typeof m === 'string')
    : [];
  const validModules = rawModules
    .map((m) => cleanText(m, 80))
    .filter((m) => product.customModules.includes(m));

  const cadence: AdvisorCadence = ADVISOR_CADENCES.includes(
    body.cadence as AdvisorCadence
  )
    ? (body.cadence as AdvisorCadence)
    : 'Standard Sprint';

  const deliveryMode: AdvisorDeliveryMode = ADVISOR_DELIVERY_MODES.includes(
    body.deliveryMode as AdvisorDeliveryMode
  )
    ? (body.deliveryMode as AdvisorDeliveryMode)
    : 'Done-For-You';

  const spec = computeAdvisorSpec({
    product,
    selectedModules: validModules,
    cadence,
    deliveryMode,
  });

  return { product, spec };
}

async function startServer() {
  await loadStore();

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Health Check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'overhyped-human-solutions',
      productsCount: ADVISOR_PRODUCTS.length,
    });
  });

  // Advisor Bro: Product Catalog (B2P & B2B)
  app.get('/api/advisor-bro/products', (req: Request, res: Response) => {
    const trackParam =
      typeof req.query.track === 'string' ? req.query.track.toUpperCase() : null;

    if (trackParam && trackParam !== 'B2P' && trackParam !== 'B2B') {
      return res.status(400).json({ error: 'Track must be B2P or B2B.' });
    }

    const products = trackParam
      ? ADVISOR_PRODUCTS.filter((p) => p.track === trackParam)
      : ADVISOR_PRODUCTS;

    return res.json({
      tracks: ADVISOR_TRACK_META,
      products,
      cadences: ADVISOR_CADENCES,
      deliveryModes: ADVISOR_DELIVERY_MODES,
    });
  });

  // Advisor Bro: Authoritative Product Configuration & Scope Calculation
  app.post('/api/advisor-bro/configure', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const result = validateConfigInput(body);

    if ('error' in result) {
      return res.status(400).json({ error: result.error });
    }

    return res.json({
      ok: true,
      spec: result.spec,
    });
  });

  // Advisor Bro: Deploy Configured B2P/B2B Product Brief
  app.post('/api/advisor-bro/deploy', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const name = cleanText(body.name, 120);
    const email = cleanText(body.email, 160).toLowerCase();
    const context = cleanText(body.context, 2000);

    if (name.length < 2) {
      return res.status(400).json({ error: 'Please provide your name.' });
    }
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid work email.' });
    }
    if (context.length < 5) {
      return res
        .status(400)
        .json({ error: 'Please describe your target business context or bottleneck.' });
    }

    const result = validateConfigInput(body);
    if ('error' in result) {
      return res.status(400).json({ error: result.error });
    }

    const { spec } = result;
    const referenceCode = makeReferenceCode(`ADV-${spec.track}`);
    const record: DeploymentRecord = {
      id: crypto.randomUUID(),
      referenceCode,
      track: spec.track,
      productId: spec.productId,
      sku: spec.sku,
      productName: spec.productName,
      selectedModules: spec.selectedModules,
      cadence: spec.cadence,
      deliveryMode: spec.deliveryMode,
      estimatedDays: spec.estimatedDays,
      scopeTier: spec.scopeTier,
      investmentRange: spec.investmentRange,
      signatureCode: spec.signatureCode,
      name,
      email,
      context,
      createdAt: new Date().toISOString(),
    };

    store.deployments.push(record);
    await persistStore();

    return res.status(201).json({
      ok: true,
      referenceCode,
      spec,
      createdAt: record.createdAt,
    });
  });

  // General Rebellion Brief Submission
  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const name = cleanText(body.name, 120);
    const email = cleanText(body.email, 160).toLowerCase();
    const convention = cleanText(body.convention, 2000);

    if (name.length < 2) {
      return res.status(400).json({ error: 'Please provide your name.' });
    }
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid work email.' });
    }
    if (convention.length < 5) {
      return res
        .status(400)
        .json({ error: 'Tell us what convention you want to eliminate.' });
    }

    const referenceCode = makeReferenceCode('OHS');
    const record: InquiryRecord = {
      id: crypto.randomUUID(),
      referenceCode,
      name,
      email,
      convention,
      createdAt: new Date().toISOString(),
    };

    store.inquiries.push(record);
    await persistStore();

    return res.status(201).json({
      ok: true,
      referenceCode,
      createdAt: record.createdAt,
    });
  });

  // Footer Newsletter Subscription
  app.post('/api/newsletter', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const email = cleanText(body.email, 160).toLowerCase();

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const alreadySubscribed = store.newsletter.includes(email);
    if (!alreadySubscribed) {
      store.newsletter.push(email);
      await persistStore();
    }

    return res.status(201).json({
      ok: true,
      alreadySubscribed,
    });
  });

  // HUMAN-01 Assistant Backend Handler
  app.post('/api/assistant', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const query = cleanText(body.query, 400);
    const rawTruthMode = Boolean(body.rawTruthMode);

    if (!query) {
      return res.status(400).json({ error: 'Query cannot be empty.' });
    }

    const q = query.toLowerCase();
    let answer = '';

    if (q.includes('advisor') || q.includes('b2p') || q.includes('b2b')) {
      const b2pCount = ADVISOR_PRODUCTS.filter((p) => p.track === 'B2P').length;
      const b2bCount = ADVISOR_PRODUCTS.filter((p) => p.track === 'B2B').length;
      answer = rawTruthMode
        ? `Advisor Bro turns customized business advisory into ${b2pCount} B2P and ${b2bCount} B2B fixed-scope products—zero bloated retainers. Configure your modules right inside the Advisor Bro section and lock your scope.`
        : `Advisor Bro packages our customized business strategy, GTM, and AI operations into ${b2pCount} B2P products for individuals and ${b2bCount} B2B products for companies.`;
    } else if (q.includes('fast') || q.includes('time') || q.includes('ship')) {
      answer = rawTruthMode
        ? '48 hours to a clickable prototype. 2–4 weeks to full production. Legacy agencies burn 6 weeks just aligning on font weights.'
        : 'We operate in rapid 48-hour build loops so you see real interactive software in days, not slide decks in quarters.';
    } else if (q.includes('build') || q.includes('service') || q.includes('do')) {
      answer = rawTruthMode
        ? 'Three things: scroll-to-roll flagship websites people actually remember, custom AI workflows that replace manual glue-work, and Advisor Bro B2P/B2B productized business systems.'
        : 'We specialize in bespoke scroll-driven web experiences, custom AI agent systems, and productized B2P/B2B business services via Advisor Bro.';
    } else if (
      q.includes('founder') ||
      q.includes('who') ||
      q.includes('pratham') ||
      q.includes('contact')
    ) {
      answer = rawTruthMode
        ? 'Founded by Pratham Shaliya. Reach him directly at ssudhirasha@gmail.com, GitHub (@overhyped-pratham), or LinkedIn (in/pratham-shaliya).'
        : 'Overhyped Human Solutions is founded by Pratham Shaliya. You can connect directly via email (ssudhirasha@gmail.com), GitHub, or LinkedIn in the Founder section.';
    } else if (q.includes('price') || q.includes('cost') || q.includes('slot')) {
      answer = rawTruthMode
        ? 'Fixed-scope sprints from $1.4k (B2P War-Room) to $11.5k+ (B2B Fractional Lab), full IP ownership, zero retainer hostage games. Use the Advisor Bro configurator to see live scope estimates.'
        : 'Engagements are fixed-scope with 100% code ownership. Use the Advisor Bro configurator to view live turnaround and investment ranges.';
    } else {
      answer = rawTruthMode
        ? '"Eliminate the Convention" means refusing to copy whatever boring SaaS layout your competitors bought. We design from first principles so buyers stop scrolling and remember you.'
        : 'Our motto is a filter for every line of code we ship: question default habits, remove unnecessary friction, and build distinct digital products.';
    }

    return res.json({ ok: true, answer });
  });

  // Error handler for malformed JSON payloads
  app.use((err: Error, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError) {
      return res.status(400).json({ error: 'Invalid JSON request payload.' });
    }
    return next(err);
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`[Overhyped Human Solutions] Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
