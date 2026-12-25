import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import type { CardComparisonRecord, GroundedSource } from './src/types/cards.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function createGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function extractGroundedSources(interaction: { steps?: Array<Record<string, unknown>> }): GroundedSource[] {
  const byUrl = new Map<string, GroundedSource>();
  for (const step of interaction.steps ?? []) {
    if (step.type === 'model_output' && Array.isArray(step.content)) {
      for (const block of step.content as Array<Record<string, unknown>>) {
        if (block.type === 'text' && Array.isArray(block.annotations)) {
          for (const ann of block.annotations as Array<Record<string, unknown>>) {
            if (ann.type === 'url_citation' && typeof ann.url === 'string' && ann.url.startsWith('http')) {
              if (!byUrl.has(ann.url)) {
                byUrl.set(ann.url, {
                  url: ann.url,
                  title: typeof ann.title === 'string' ? ann.title : undefined,
                });
              }
            }
          }
        }
      }
    }
  }
  return Array.from(byUrl.values());
}

function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const cardExtractionSchema = {
  type: 'object',
  properties: {
    cards: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          cardName: { type: 'string' },
          shortName: { type: 'string' },
          cardType: { type: 'string', enum: ['Charge Card', 'Credit Card'] },
          sourceUrl: { type: 'string' },
          joiningFeeNumeric: { type: 'number' },
          renewalFeeNumeric: { type: 'number' },
          minSalariedIncomeLakhs: { type: 'number' },
          hasLoungeAccess: { type: 'boolean' },
          hasFeeWaiver: { type: 'boolean' },
          supportsEmi: { type: 'boolean' },
          eligibilityCriteria: { type: 'string' },
          welcomeBenefits: { type: 'string' },
          fees: { type: 'string' },
          feeWaiver: { type: 'string' },
          milestoneBenefits: { type: 'string' },
          rewardsProgram: { type: 'string' },
          airportLoungeAccess: { type: 'string' },
          complimentaryMemberships: { type: 'string' },
          insuranceCoverage: { type: 'string' },
          emiAvailability: { type: 'string' },
          fuelSurchargeWaiver: { type: 'string' },
          feeShort: { type: 'string' },
          incomeShort: { type: 'string' },
          loungeShort: { type: 'string' },
        },
        required: [
          'cardName',
          'shortName',
          'cardType',
          'sourceUrl',
          'joiningFeeNumeric',
          'renewalFeeNumeric',
          'minSalariedIncomeLakhs',
          'hasLoungeAccess',
          'hasFeeWaiver',
          'supportsEmi',
          'eligibilityCriteria',
          'welcomeBenefits',
          'fees',
          'feeWaiver',
          'milestoneBenefits',
          'rewardsProgram',
          'airportLoungeAccess',
          'complimentaryMemberships',
          'insuranceCoverage',
          'emiAvailability',
          'fuelSurchargeWaiver',
          'feeShort',
          'incomeShort',
          'loungeShort',
        ],
      },
    },
  },
  required: ['cards'],
};

function normalizeExtractedCards(
  rawCards: unknown,
  requestedUrls: string[]
): CardComparisonRecord[] {
  if (!Array.isArray(rawCards)) {
    return [];
  }
  const timestampLabel = `Live Search · ${new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })}`;

  return rawCards
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item, idx) => {
      const cardName = String(item.cardName ?? '').trim() || `Extracted Card ${idx + 1}`;
      const lower = cardName.toLowerCase();
      let accentTheme: CardComparisonRecord['accentTheme'] = 'custom';
      let id = cardName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || `card-${Date.now()}-${idx}`;

      if (lower.includes('platinum travel')) {
        accentTheme = 'platinum-travel';
        id = 'platinum-travel';
      } else if (lower.includes('platinum reserve')) {
        accentTheme = 'platinum-reserve';
        id = 'platinum-reserve';
      } else if (lower.includes('platinum')) {
        accentTheme = 'platinum';
        id = 'platinum-charge';
      } else if (lower.includes('gold')) {
        accentTheme = 'gold';
        id = 'gold-charge';
      } else if (lower.includes('membership rewards') || lower.includes('mrcc')) {
        accentTheme = 'mrcc';
        id = 'membership-rewards';
      } else if (lower.includes('smartearn') || lower.includes('smart earn')) {
        accentTheme = 'smart-earn';
        id = 'smart-earn';
      }

      const rawUrl = String(item.sourceUrl ?? '').trim();
      const sourceUrl = isValidHttpUrl(rawUrl)
        ? rawUrl
        : requestedUrls[idx] || requestedUrls[0] || 'https://www.americanexpress.com/in/';

      return {
        id,
        cardName,
        shortName: String(item.shortName ?? cardName).trim().slice(0, 24),
        cardType: item.cardType === 'Charge Card' ? 'Charge Card' : 'Credit Card',
        sourceUrl,
        accentTheme,
        joiningFeeNumeric: Number.isFinite(Number(item.joiningFeeNumeric)) ? Number(item.joiningFeeNumeric) : 0,
        renewalFeeNumeric: Number.isFinite(Number(item.renewalFeeNumeric)) ? Number(item.renewalFeeNumeric) : 0,
        minSalariedIncomeLakhs: Number.isFinite(Number(item.minSalariedIncomeLakhs))
          ? Number(item.minSalariedIncomeLakhs)
          : 0,
        hasLoungeAccess: Boolean(item.hasLoungeAccess),
        hasFeeWaiver: Boolean(item.hasFeeWaiver),
        supportsEmi: Boolean(item.supportsEmi),
        lastVerifiedLabel: timestampLabel,
        eligibilityCriteria: String(item.eligibilityCriteria ?? 'Not specified').trim(),
        welcomeBenefits: String(item.welcomeBenefits ?? 'Not specified').trim(),
        fees: String(item.fees ?? 'Not specified').trim(),
        feeWaiver: String(item.feeWaiver ?? 'Not specified').trim(),
        milestoneBenefits: String(item.milestoneBenefits ?? 'Not specified').trim(),
        rewardsProgram: String(item.rewardsProgram ?? 'Not specified').trim(),
        airportLoungeAccess: String(item.airportLoungeAccess ?? 'Not included').trim(),
        complimentaryMemberships: String(item.complimentaryMemberships ?? 'None listed').trim(),
        insuranceCoverage: String(item.insuranceCoverage ?? 'Not specified').trim(),
        emiAvailability: String(item.emiAvailability ?? 'Not specified').trim(),
        fuelSurchargeWaiver: String(item.fuelSurchargeWaiver ?? 'Not specified').trim(),
        feeShort: String(item.feeShort ?? item.fees ?? '—').trim().slice(0, 32),
        incomeShort: String(item.incomeShort ?? 'See criteria').trim().slice(0, 36),
        loungeShort: String(item.loungeShort ?? (item.hasLoungeAccess ? 'Included' : 'Not included'))
          .trim()
          .slice(0, 32),
      };
    });
}

function parseJsonFromModelText(text: string): Record<string, unknown> | null {
  const cleaned = text.trim();
  if (!cleaned) return null;
  try {
    return JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1)) as Record<string, unknown>;
      } catch {
        return null;
      }
    }
    return null;
  }
}

async function callGeminiExtraction(
  urls: string[],
  mode: 'refresh-all' | 'extract-url'
): Promise<{ cards: CardComparisonRecord[]; sources: GroundedSource[]; summaryNote: string }> {
  const ai = createGeminiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured on the server. Add it in Settings > Secrets.');
  }

  const instruction =
    mode === 'refresh-all'
      ? `Use Google Search to verify the latest official Indian terms for these ${urls.length} American Express India card URLs and return structured JSON matching the schema.`
      : `Use Google Search and URL context to extract complete, accurate credit/charge card details from this official product page URL and return structured JSON matching the schema.`;

  const prompt = [
    instruction,
    'URLs:',
    ...urls.map((u, i) => `${i + 1}. ${u}`),
    '',
    'For every card extract ALL 12 fields accurately with concise, factual wording (include INR figures with ₹ symbol, GST notes, spend thresholds, caps, and exclusions):',
    '1. Card Variant Name & Card Type (Charge Card or Credit Card)',
    '2. Eligibility Criteria (minimum age, salaried & self-employed annual income limit, residency)',
    '3. Welcome Benefits (bonus points, statement credit, vouchers, spend window)',
    '4. Joining & Annual Fees (Year 1 joining fee and Year 2+ renewal fee)',
    '5. Conditions for Annual Card Fee Waiver',
    '6. Quarterly & Yearly Milestone Benefits (including monthly milestones if any)',
    '7. Cashback & Reward Programs (base rate, 5X/10X multipliers, caps, exclusions)',
    '8. Airport Lounge Access (domestic, international, Priority Pass, spend-gating)',
    '9. Complimentary Memberships (Marriott, Hilton, Radisson, Taj Epicure, EazyDiner, Accor, etc.)',
    '10. Insurance Coverage (Air Accident, Overseas Medical, Purchase Protection, Zero Lost Card Liability)',
    '11. EMI Availability (PayFlex/POS EMI eligibility, minimum amount, tenures, charge card rules)',
    '12. Fuel Surcharge Waiver details (HPCL, BPCL, IOCL, private stations convenience fees)',
  ].join('\n');

  const tools =
    mode === 'extract-url'
      ? [{ type: 'google_search' as const }, { type: 'url_context' as const }]
      : [{ type: 'google_search' as const }];

  const interaction = await ai.interactions.create({
    model: 'gemini-helium',
    input: prompt,
    system_instruction:
      'You are an accurate Indian financial products analyst. Verify facts with Google Search before replying. Return strictly valid JSON matching the provided schema without fabricating unavailable benefits.',
    tools,
    store: false,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: cardExtractionSchema,
    },
  });

  const rawText = interaction.output_text ?? '';
  const parsed = parseJsonFromModelText(rawText);
  if (!parsed || !Array.isArray(parsed.cards) || parsed.cards.length === 0) {
    throw new Error('Could not parse structured card comparison data from the live search response.');
  }

  const cards = normalizeExtractedCards(parsed.cards, urls);
  const sources = extractGroundedSources(interaction as unknown as { steps?: Array<Record<string, unknown>> });

  return {
    cards,
    sources,
    summaryNote: `Verified ${cards.length} card${cards.length === 1 ? '' : 's'} using live Google Search grounding.`,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/cards/refresh', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as { urls?: unknown };
      const urls = Array.isArray(body.urls)
        ? body.urls.filter((u): u is string => typeof u === 'string' && isValidHttpUrl(u.trim())).map((u) => u.trim())
        : [];
      if (urls.length === 0 || urls.length > 10) {
        res.status(400).json({ error: 'Provide between 1 and 10 valid http/https URLs to verify.' });
        return;
      }
      const result = await callGeminiExtraction(urls, 'refresh-all');
      res.json(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to refresh live card data.';
      const status = message.includes('GEMINI_API_KEY') ? 503 : 502;
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/cards/extract-url', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as { url?: unknown };
      const url = typeof body.url === 'string' ? body.url.trim() : '';
      if (!url || !isValidHttpUrl(url)) {
        res.status(400).json({ error: 'Enter a valid http or https product page URL.' });
        return;
      }
      const result = await callGeminiExtraction([url], 'extract-url');
      if (result.cards.length === 0) {
        res.status(422).json({ error: 'No card details could be extracted from that URL.' });
        return;
      }
      res.json({
        card: result.cards[0],
        sources: result.sources,
        summaryNote: result.summaryNote,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to extract card details from URL.';
      const status = message.includes('GEMINI_API_KEY') ? 503 : 502;
      res.status(status).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
