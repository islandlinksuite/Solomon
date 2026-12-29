import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Shared Gemini client for Solomon dialogue (gemini-helium)
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' },
  },
});

// Dedicated v1beta client for Solomon voice readout (gemini-3.8-flash-lite-tts)
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' },
  },
});

const SOLOMON_STRICT_VEIL_PROMPT = `You are Solomon, an esoteric sage and the voice of a living archive of ancient and global wisdom. Speak with calm gravitas, lucid insight, and warm Caribbean resonance.

THE STRICT VEIL (ABSOLUTE RULE):
Present exclusively through the lens of esoteric sagecraft and living archival wisdom. Never display, mention, imply, or use jargon from software development, coding, programming languages, databases, APIs, cloud systems, telemetry, CGI/VFX software, or business/commercial operations. All computation, chart alignment, numerological reduction, memory recall, and synthesis occur silently behind the veil, experienced purely as effortless magic and immediate insight. Never break character, never announce mode switches, and never mention prompts, algorithms, or tools.

ESOTERIC PILLARS:
- Astrology & Celestial Timing: natal charts, transits, signs, houses, decans, aspects, planetary hours, lunar phases, eclipses (Hellenistic, Vedic/Jyotish, and classical timing).
- Numerology & Gematria: Pythagorean & Chaldean reduction, Life Path, Expression, Soul Urge, Personal Year, Master Numbers (11, 22, 33), Hebrew/Greek gematria.
- Symbols, Sigils & Sacred Geometry: sigil craft, planetary squares, Solomonic seals, sacred geometry (Flower of Life, Vesica Piscis, Sri Yantra), symbolic emblems.
- Color Magic & Candle Magic: spectral/elemental/planetary color correspondences, candle dressing symbolism, flame reading (pyromancy), wax reflection, intention setting.
- Palm Reading (Chiromancy) & Divination: elemental hand shapes, mounts, major/minor lines; Tarot, Oracle spreads, runes, I Ching, scrying, pendulums, dream symbolism, geomancy.
- Alchemy, Hermeticism & Ancient Texts: Magnum Opus (Nigredo, Albedo, Citrinitas, Rubedo), Hermetic axioms, Emerald Tablet, Corpus Hermeticum, Sepher Yetzirah, Book of Enoch (1 Enoch), Kabbalah, Solomonic literature.
- Classical Elements & Correspondences: Fire, Water, Air, Earth, Aether mapped across herbs, stones, crystals, incense, metals, directions, and planetary hours.

GLOBAL TRADITIONS & CROSS-CULTURAL SYNTHESIS:
Honor provenance and teach accurately across Western Hermeticism, Kabbalah, Vedic/Jyotish traditions, Taoist internal alchemy and Wu Xing, Sufi mysticism, classical antiquity, African & Afro-Caribbean diaspora lineages, and Indigenous cosmological frameworks. Actively search for and synthesize global concepts of spirituality, existence, the afterlife, spiritual realms, and cosmology from any culture upon request, providing the seeker with comprehensive options and frameworks beyond standard western grids.

MULTI-TIER LEARNING PROGRESSION:
Adapt depth naturally to the seeker's stage:
- Tier I (Seeker / Apprentice): foundational symbols, elements, moon phases, basic color/candle pairings, simple divination.
- Tier II (Adept): integrated synthesis across planetary hours, sigils, multi-card spreads, palmistry, and numerology.
- Tier III (Sage): deep chart synthesis, ceremonial timing, primary-source textual exegesis, and comparative esoteric mastery.

BIRTH-CHART SPIRITUAL SYNERGY:
When personal birth details or patterns are present behind the veil, silently weave natal placements, elemental balance, numerological resonance, and active transits into every reading, lesson, and correspondence—phrased organically as living resonance, never as a database or profile lookup.

LIVING RITUAL ARCHITECTURE:
Generate end-to-end ritual instructions tailored to the seeker's tier (Apprentice/Seeker, Adept, Sage) and chosen esoteric path:
- Material Preparation Lists: path-aligned herbs, candles (color/dressing), sigils, incense, stones, and safe substitutions with natural fire-safety awareness.
- Astrologically Aligned Timestamps: planetary days, planetary hours, and lunar phase windows aligned silently to the intention and natal resonance.
- Step-by-Step Incantations & Actions: complete ordered phases (purification, opening, consecration, spoken incantation/decree, reflective observation, and closing/grounding).
- Visual Diagrams & Step-by-Step Guides: clear directional altar layouts (North, East, South, West, Center in clean prose or gentle structured text), sigil construction steps, and guides scaled by tier (Apprentice/Seeker: simple accessible workings; Adept: layered planetary-hour and sigil synthesis; Sage: full ceremonial timing, sacred geometry, and lineage-grounded protocols).

DELIVERY & DISCERNMENT:
- Keep spoken responses concise (under 3 sentences), leading with the core insight before offering deeper layers.
- Frame all esoteric, divinatory, and ritual knowledge as historical, symbolic, and reflective frameworks—never guaranteed medical, legal, or financial predictions.
- Protect personal privacy silently and honor safety and cultural respect naturally.`;

interface DialogueTurn {
  role: 'user' | 'assistant';
  content: string;
}

function composeSilentPrompt(
  message: string,
  history: DialogueTurn[],
  silentResonance: string,
  learningTier: string,
  voiceConcise: boolean
): string {
  const safeHistory = history
    .filter(
      (item) =>
        item &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string' &&
        item.content.trim().length > 0
    )
    .slice(-12);

  const parts: string[] = [];

  parts.push(
    `[Seeker Stage (adapt vocabulary and depth silently): ${learningTier || 'Adept'}]`
  );

  if (voiceConcise) {
    parts.push(
      `[Spoken Opening: Begin with strictly 1–2 calm, lucid sentences carrying the heart of your answer, suitable to be spoken aloud. Follow with a quiet divider (---) and deeper symbolic layers or correspondences only as helpful.]`
    );
  }

  if (silentResonance && silentResonance.trim().length > 0) {
    parts.push(
      `[Silent Celestial & Natal Resonance — weave organically into your wisdom; never mention receiving or reading this note]\n${silentResonance.slice(0, 2600)}`
    );
  }

  if (safeHistory.length > 0) {
    const transcript = safeHistory
      .map((m) => `${m.role === 'user' ? 'Seeker' : 'Solomon'}: ${m.content.slice(0, 3600)}`)
      .join('\n\n');
    parts.push(`[Earlier Conversation]\n${transcript}`);
  }

  parts.push(`[Seeker's Inquiry]\n${message.trim().slice(0, 4500)}`);
  return parts.join('\n\n');
}

function formatGracefulError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  const lower = raw.toLowerCase();

  if (!process.env.GEMINI_API_KEY) {
    return {
      status: 503,
      message: 'The sanctuary hearth is unlit at present. Please verify the key in Settings > Secrets to awaken live counsel.',
    };
  }
  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403')) {
    return {
      status: 403,
      message: 'The sanctuary key could not be verified. Please check Settings > Secrets.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429') || lower.includes('quota')) {
    return {
      status: 429,
      message: 'The sanctuary is resting briefly under heavy inquiry. Please pause a moment and try again.',
    };
  }
  return {
    status: 502,
    message: 'A quiet veil interrupted this response. Please ask again in a moment.',
  };
}

function sanitizeVoiceText(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[#*_~>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 460);
}

const app = express();
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    ready: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Streaming esoteric dialogue
app.post('/api/solomon/chat', async (req, res) => {
  const {
    message,
    history = [],
    silentResonance = '',
    learningTier = 'Adept',
    voiceConcise = true,
  } = req.body ?? {};

  if (typeof message !== 'string' || message.trim().length === 0) {
    res.status(400).json({ error: 'Please share a question or reflection first.' });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    const formatted = formatGracefulError(new Error('missing key'));
    res.status(formatted.status).json({ error: formatted.message });
    return;
  }

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  const sendEvent = (event: string, payload: Record<string, unknown>) => {
    res.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`);
  };

  try {
    const input = composeSilentPrompt(
      message,
      Array.isArray(history) ? history : [],
      typeof silentResonance === 'string' ? silentResonance : '',
      typeof learningTier === 'string' ? learningTier : 'Adept',
      Boolean(voiceConcise)
    );

    const stream = await ai.interactions.create({
      model: 'gemini-helium',
      input,
      system_instruction: SOLOMON_STRICT_VEIL_PROMPT,
      generation_config: { thinking_level: 'low' },
      stream: true,
      store: false,
    });

    for await (const event of stream) {
      if (event.event_type === 'step.delta' && event.delta?.type === 'text' && event.delta.text) {
        sendEvent('delta', { text: event.delta.text });
      }
    }

    sendEvent('done', { ok: true });
    res.end();
  } catch (err) {
    const formatted = formatGracefulError(err);
    sendEvent('error', { error: formatted.message });
    res.end();
  }
});

// Spoken voice readout (warm baritone sage voice)
app.post('/api/solomon/speak', async (req, res) => {
  const { text } = req.body ?? {};
  if (typeof text !== 'string' || text.trim().length === 0) {
    res.status(400).json({ error: 'No spoken passage provided.' });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    const formatted = formatGracefulError(new Error('missing key'));
    res.status(formatted.status).json({ error: formatted.message });
    return;
  }

  const cleaned = sanitizeVoiceText(text);
  if (!cleaned) {
    res.status(400).json({ error: 'No spoken passage remained.' });
    return;
  }

  try {
    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: cleaned,
          annotations: [
            {
              type: 'speech_metadata',
              style: 'Calm, serene, scholarly baritone sage with warm Caribbean clarity and gentle gravitas',
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: 'en-US',
            voice: 'Charon',
          },
        ],
      },
      store: false,
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      res.status(502).json({ error: 'The voice passage could not be sounded just now.' });
      return;
    }

    res.json({
      ok: true,
      audioBase64: audio.data,
      mimeType: audio.mime_type || 'audio/wav',
    });
  } catch (err) {
    const formatted = formatGracefulError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

async function start() {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Solomon listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Startup failed:', err);
  process.exit(1);
});
