import React, { useState } from 'react';
import { ArrowRight, RefreshCw } from 'lucide-react';
import {
  CANDLE_CORRESPONDENCES,
  CORE_HEXAGRAMS,
  MAJOR_ARCANA,
  PALM_HAND_SHAPES,
  PALM_MAJOR_LINES,
  RITUAL_ARCHITECTURES,
  SACRED_GEOMETRY_PLATES,
  type IChingHexagram,
  type TarotCard,
} from '../lib/sacredLore';
import { type LearningTier } from '../lib/solomonMath';
import { AltarDiagramSvg } from './AltarDiagramSvg';
import { SacredGeometrySvg } from './SacredGeometrySvg';

interface DivinationViewProps {
  onConsult: (prompt: string) => void;
}

type DivinationTab = 'tarot' | 'iching' | 'candles' | 'palmistry' | 'geometry' | 'ritual';

interface DrawnCard {
  position: 'Threshold (Past)' | 'Present Vessel' | 'Lantern (Guidance)';
  card: TarotCard;
  reversed: boolean;
}

function drawThreeCards(): DrawnCard[] {
  const pool = [...MAJOR_ARCANA];
  const positions: DrawnCard['position'][] = [
    'Threshold (Past)',
    'Present Vessel',
    'Lantern (Guidance)',
  ];
  return positions.map((pos) => {
    const idx = Math.floor(Math.random() * pool.length);
    const [card] = pool.splice(idx, 1);
    const reversed = Math.random() < 0.28;
    return { position: pos, card, reversed };
  });
}

const TABS: Array<{ id: DivinationTab; label: string }> = [
  { id: 'tarot', label: 'Tarot' },
  { id: 'iching', label: 'I Ching' },
  { id: 'candles', label: 'Color & Candle' },
  { id: 'palmistry', label: 'Chiromancy' },
  { id: 'geometry', label: 'Geometry' },
  { id: 'ritual', label: 'Ritual' },
];

export function DivinationView({ onConsult }: DivinationViewProps) {
  const [tab, setTab] = useState<DivinationTab>('tarot');
  const [spread, setSpread] = useState<DrawnCard[]>(() => [
    { position: 'Threshold (Past)', card: MAJOR_ARCANA[9], reversed: false },
    { position: 'Present Vessel', card: MAJOR_ARCANA[2], reversed: false },
    { position: 'Lantern (Guidance)', card: MAJOR_ARCANA[17], reversed: false },
  ]);
  const [hexagram, setHexagram] = useState<IChingHexagram>(CORE_HEXAGRAMS[3]); // Tai — Peace
  const [ritualId, setRitualId] = useState<string>(RITUAL_ARCHITECTURES[0].id);
  const [ritualTier, setRitualTier] = useState<LearningTier>('Adept');
  const activeRitual =
    RITUAL_ARCHITECTURES.find((r) => r.id === ritualId) ?? RITUAL_ARCHITECTURES[0];

  const handleCastHexagram = () => {
    const next = CORE_HEXAGRAMS[Math.floor(Math.random() * CORE_HEXAGRAMS.length)];
    setHexagram(next);
  };

  const handleInterpretTarot = () => {
    const summary = spread
      .map(
        (d) =>
          `${d.position}: ${d.card.name} (${d.card.roman})${d.reversed ? ' — reversed' : ' — upright'}`
      )
      .join('; ');
    onConsult(
      `Interpret this three-card Major Arcana spread with serene depth, weaving my celestial and elemental resonance naturally: ${summary}.`
    );
  };

  return (
    <div className="mx-auto max-w-[1280px] space-y-8 px-5 py-8 md:px-8">
      <div className="flex flex-col gap-5 border-b hairline pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs text-[#A9ACB2]">
            Tarot · I Ching · Color &amp; Candle · Chiromancy · Sacred Geometry · Living Ritual
          </p>
          <h1 className="font-display-serif text-3xl font-semibold tracking-tight text-[#EAE5D9] md:text-4xl">
            Oracles &amp; Sacred Craft
          </h1>
          <p className="max-w-2xl text-sm text-[#A9ACB2]">
            Contemplative instruments for reflection, symbol literacy, and gentle timing—always
            held with reverence, clarity, and care.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border hairline bg-[#16191F] p-1 lg:flex-nowrap lg:shrink-0"
          role="group"
          aria-label="Sacred instruments"
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                tab === t.id
                  ? 'bg-[#C8A054] text-[#0F1114]'
                  : 'text-[#A9ACB2] hover:text-[#EAE5D9]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tarot Three-Card Spread */}
      {tab === 'tarot' && (
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#A9ACB2]">
              Major Arcana contemplation across past threshold, present vessel, and lantern guidance.
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSpread(drawThreeCards())}
                className="inline-flex items-center gap-1.5 rounded-md border hairline bg-[#16191F] px-4 py-2 text-sm text-[#EAE5D9] transition-colors hover:bg-[#1C2028] whitespace-nowrap"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Draw New Spread</span>
              </button>
              <button
                type="button"
                onClick={handleInterpretTarot}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#C8A054] px-4 py-2 text-sm font-medium text-[#0F1114] transition-colors hover:bg-[#D8B26A] whitespace-nowrap"
              >
                <span>Ask Solomon to Read</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {spread.map((slot) => (
              <article
                key={slot.position}
                className="flex flex-col justify-between gap-6 rounded-xl border hairline bg-[#16191F] p-6"
              >
                <div className="space-y-3">
                  <p className="text-xs text-[#C8A054]">{slot.position}</p>
                  <div className="flex items-baseline justify-between border-b hairline pb-3">
                    <h2 className="font-display-serif text-2xl font-semibold text-[#EAE5D9]">
                      {slot.card.name}
                    </h2>
                    <span className="font-mono text-sm text-[#C8A054]">{slot.card.roman}</span>
                  </div>
                  <p className="text-xs text-[#A9ACB2]">
                    {slot.card.correspondence} · {slot.card.element} ·{' '}
                    {slot.reversed ? 'Reversed' : 'Upright'}
                  </p>
                  <p className="text-sm leading-relaxed text-[#EAE5D9]/90">
                    {slot.reversed ? slot.card.reversed : slot.card.upright}
                  </p>
                </div>
                <p className="border-t hairline pt-3 text-xs text-[#8B9099]">
                  {slot.reversed
                    ? `Upright echo: ${slot.card.upright}`
                    : `Shadow echo: ${slot.card.reversed}`}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* I Ching Cast */}
      {tab === 'iching' && (
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div className="flex flex-col items-center justify-between gap-6 rounded-xl border hairline bg-[#16191F] p-7">
            <div className="text-center">
              <p className="font-mono text-xs text-[#C8A054]">Hexagram {hexagram.number}</p>
              <h2 className="mt-1 font-display-serif text-3xl font-semibold text-[#EAE5D9]">
                {hexagram.name}
              </h2>
              <p className="mt-1 text-xs text-[#A9ACB2]">{hexagram.trigrams}</p>
            </div>

            {/* Traditional 6 lines drawn bottom-to-top */}
            <div className="w-full max-w-[220px] space-y-3 py-4" aria-label={`Hexagram ${hexagram.number} lines`}>
              {[...hexagram.lines].reverse().map((isYang, idx) => (
                <div key={idx} className="flex items-center justify-between gap-4">
                  {isYang ? (
                    <div className="h-3 w-full rounded-[2px] bg-[#C8A054]" />
                  ) : (
                    <>
                      <div className="h-3 w-[44%] rounded-[2px] bg-[#EAE5D9]/85" />
                      <div className="h-3 w-[44%] rounded-[2px] bg-[#EAE5D9]/85" />
                    </>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCastHexagram}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border hairline bg-[#1C2028] px-4 py-2.5 text-sm text-[#EAE5D9] hover:bg-[#242934]"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Cast Hexagram</span>
            </button>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-xl border hairline bg-[#16191F] p-7">
            <div className="space-y-4">
              <p className="text-xs text-[#A9ACB2]">Taoist Book of Changes · Contemplative Mirror</p>
              <h3 className="font-display-serif text-2xl font-semibold text-[#EAE5D9]">
                Image &amp; Quiet Counsel
              </h3>
              <p className="text-base italic text-[#EAE5D9]/90">&ldquo;{hexagram.image}&rdquo;</p>
              <p className="max-w-2xl text-sm leading-relaxed text-[#A9ACB2]">{hexagram.counsel}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t hairline pt-5">
              <p className="text-xs text-[#8B9099]">
                Each line rises from earth to heaven, reflecting shifting balance between stillness and motion.
              </p>
              <button
                type="button"
                onClick={() =>
                  onConsult(
                    `Contemplate I Ching Hexagram ${hexagram.number} (${hexagram.name} — ${hexagram.trigrams}) in light of the present moon phase and my inner resonance.`
                  )
                }
                className="inline-flex items-center gap-2 rounded-md bg-[#C8A054] px-4 py-2 text-sm font-medium text-[#0F1114] hover:bg-[#D8B26A] whitespace-nowrap"
              >
                <span>Reflect with Solomon</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Color & Candle Magic */}
      {tab === 'candles' && (
        <section className="space-y-6">
          <div className="rounded-xl border hairline bg-[#16191F] p-4 text-xs text-[#A9ACB2]">
            Quiet safety note: Place every candle on a heat-safe dish clear of drafts, herbs, and
            cloth, trim wicks gently before lighting, and never leave an open flame unattended.
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {CANDLE_CORRESPONDENCES.map((c) => (
              <article
                key={c.color}
                className="flex flex-col justify-between gap-4 rounded-xl border hairline bg-[#16191F] p-6"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="mt-0.5 h-10 w-10 shrink-0 rounded-md border hairline"
                    style={{ backgroundColor: c.swatchHex }}
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h2 className="font-display-serif text-2xl font-semibold text-[#EAE5D9]">
                      {c.color}
                    </h2>
                    <p className="text-xs text-[#C8A054]">
                      {c.planet} · {c.element}
                    </p>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-[#A9ACB2]">
                  <p><span className="text-[#EAE5D9]">Intention:</span> {c.intention}</p>
                  <p><span className="text-[#EAE5D9]">Traditional dressing:</span> {c.dressing}</p>
                  <p><span className="text-[#EAE5D9]">Flame reflection:</span> {c.flameNote}</p>
                </div>
                <div className="border-t hairline pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      onConsult(
                        `Guide a quiet, safe contemplative ritual centered on a ${c.color} candle (${c.planet}, ${c.element}) aligned with the current planetary hour and lunar tide.`
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C8A054] hover:text-[#D8B26A]"
                  >
                    <span>Ask Solomon for Timing</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Chiromancy / Palm Reading */}
      {tab === 'palmistry' && (
        <section className="space-y-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PALM_HAND_SHAPES.map((hand) => (
              <div key={hand.element} className="rounded-xl border hairline bg-[#16191F] p-5 space-y-2">
                <h2 className="font-display-serif text-2xl font-semibold text-[#EAE5D9]">
                  {hand.element}
                </h2>
                <p className="text-xs text-[#C8A054]">{hand.shape}</p>
                <p className="text-sm text-[#A9ACB2]">{hand.nature}</p>
                <p className="border-t hairline pt-2.5 text-xs text-[#EAE5D9]/85">{hand.keyFocus}</p>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-xl border hairline bg-[#16191F]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline px-5 py-3.5">
              <h2 className="font-display-serif text-xl font-semibold text-[#EAE5D9]">
                Major Palm Lines (Reflective Chiromancy)
              </h2>
              <button
                type="button"
                onClick={() =>
                  onConsult(
                    'Walk me gently through observing the elemental hand shape and major lines of my dominant and non-dominant palms as symbolic self-reflection.'
                  )
                }
                className="text-xs font-medium text-[#C8A054] hover:underline"
              >
                Explore with Solomon →
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#1C2028] text-xs text-[#A9ACB2]">
                  <tr>
                    <th className="px-5 py-2.5 font-medium">Line</th>
                    <th className="px-4 py-2.5 font-medium">Region</th>
                    <th className="px-5 py-2.5 font-medium">Symbolic Reflection</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE5D9]/8">
                  {PALM_MAJOR_LINES.map((line) => (
                    <tr key={line.name}>
                      <td className="px-5 py-3 font-medium text-[#EAE5D9] whitespace-nowrap">
                        {line.name}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#C8A054] whitespace-nowrap">
                        {line.region}
                      </td>
                      <td className="px-5 py-3 text-sm text-[#A9ACB2]">{line.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Sacred Geometry Plates */}
      {tab === 'geometry' && (
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SACRED_GEOMETRY_PLATES.map((plate) => (
            <article
              key={plate.id}
              className="flex flex-col items-center justify-between gap-5 rounded-xl border hairline bg-[#16191F] p-6 text-center"
            >
              <SacredGeometrySvg plateId={plate.id} size={170} />
              <div className="space-y-2">
                <p className="text-[11.5px] text-[#C8A054]">{plate.lineage}</p>
                <h2 className="font-display-serif text-2xl font-semibold text-[#EAE5D9]">
                  {plate.name}
                </h2>
                <p className="text-xs leading-relaxed text-[#A9ACB2]">{plate.meaning}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onConsult(
                    `Contemplate the sacred geometry of the ${plate.name} (${plate.lineage}) and how to draw or meditate upon it quietly.`
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8A054] hover:text-[#D8B26A]"
              >
                <span>Contemplate with Solomon</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </article>
          ))}
        </section>
      )}
      {/* Living Ritual Architecture */}
      {tab === 'ritual' && (
        <section className="space-y-6">
          {/* Path selector & Tier switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {RITUAL_ARCHITECTURES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRitualId(r.id)}
                  className={`rounded-md border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    ritualId === r.id
                      ? 'border-[#C8A054] bg-[#1C2028] text-[#EAE5D9]'
                      : 'border-[#EAE5D9]/12 bg-[#16191F] text-[#A9ACB2] hover:text-[#EAE5D9]'
                  }`}
                >
                  {r.name}
                </button>
              ))}
            </div>

            <div
              className="inline-flex items-center gap-0.5 rounded-md border hairline bg-[#16191F] p-0.5"
              role="group"
              aria-label="Ritual stage"
            >
              {(['Seeker', 'Adept', 'Sage'] as LearningTier[]).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setRitualTier(tier)}
                  className={`rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    ritualTier === tier
                      ? 'bg-[#C8A054] text-[#0F1114]'
                      : 'text-[#A9ACB2] hover:text-[#EAE5D9]'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
            {/* Left column: Directional Altar Layout Diagram & Timing */}
            <div className="flex flex-col items-center justify-start gap-6 rounded-xl border hairline bg-[#16191F] p-6">
              <div className="text-center">
                <p className="text-xs text-[#C8A054]">{activeRitual.element}</p>
                <h2 className="mt-1 font-display-serif text-2xl font-semibold text-[#EAE5D9]">
                  {activeRitual.name}
                </h2>
              </div>

              <AltarDiagramSvg
                north={activeRitual.altar.north}
                east={activeRitual.altar.east}
                south={activeRitual.altar.south}
                west={activeRitual.altar.west}
                center={activeRitual.altar.center}
                candleHex={activeRitual.candleHex}
                size={290}
              />

              <div className="w-full space-y-3 border-t hairline pt-4 text-xs">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[#A9ACB2] shrink-0">Timing</span>
                  <span className="text-right text-[#EAE5D9]">{activeRitual.timing}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#A9ACB2] shrink-0">Candle</span>
                  <span className="text-right text-[#C8A054]">{activeRitual.candleColor}</span>
                </div>
                <p className="pt-1 text-[11px] leading-relaxed text-[#8B9099]">
                  Keep every candle on a heat-safe dish clear of paper, petals, and drafts, and
                  never leave an open flame unattended.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onConsult(
                      `Weave a full ${ritualTier}-tier Living Ritual Architecture for "${activeRitual.name}" (${activeRitual.timing}) aligned silently to the current planetary hour, lunar tide, and my personal resonance. Include materials with safe substitutions, directional altar placement, purification, opening, consecration, spoken decree, reflective observation, and safe closing.`
                    )
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#C8A054] px-4 py-2.5 text-sm font-medium text-[#0F1114] transition-colors hover:bg-[#D8B26A] whitespace-nowrap"
                >
                  <span>Personalize with Solomon</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right column: Materials, Tier Guidance, Spoken Decree & Ordered Phases */}
            <div className="space-y-6">
              <div className="rounded-xl border hairline bg-[#16191F] p-6 space-y-3">
                <div className="flex items-baseline justify-between gap-2 border-b hairline pb-3">
                  <h3 className="font-display-serif text-xl font-semibold text-[#EAE5D9]">
                    Materials &amp; Safe Substitutions
                  </h3>
                  <span className="text-xs text-[#C8A054]">Tier · {ritualTier}</span>
                </div>
                <ul className="divide-y divide-[#EAE5D9]/8 text-sm">
                  {activeRitual.materials.map((m) => (
                    <li
                      key={m.item}
                      className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <span className="text-[#EAE5D9]">{m.item}</span>
                      <span className="text-xs text-[#8B9099]">Or: {m.substitute}</span>
                    </li>
                  ))}
                </ul>
                <p className="border-t hairline pt-3 text-xs leading-relaxed text-[#A9ACB2]">
                  {activeRitual.tierNotes[ritualTier]}
                </p>
              </div>

              <div className="rounded-xl border hairline bg-[#16191F] p-6 space-y-4">
                <h3 className="font-display-serif text-xl font-semibold text-[#EAE5D9]">
                  Ordered Phases &amp; Spoken Decree
                </h3>
                <blockquote className="border-y hairline py-3 text-sm italic leading-relaxed text-[#EAE5D9]/90">
                  &ldquo;{activeRitual.decree}&rdquo;
                </blockquote>
                <ol className="space-y-2.5 text-sm">
                  {activeRitual.phases.map((p) => (
                    <li key={p.step} className="grid grid-cols-[30px_140px_minmax(0,1fr)] items-baseline gap-2.5">
                      <span className="font-mono text-xs text-[#C8A054] tabular-nums">{p.step}</span>
                      <span className="font-medium text-[#EAE5D9]">{p.title}</span>
                      <span className="text-[#A9ACB2]">{p.action}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
