import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import {
  calculateNumerologyProfile,
  NUMEROLOGY_ARCHETYPES,
  type NumerologyMethod,
} from '../lib/solomonMath';

export interface SavedNumerologyRecord {
  id: string;
  name: string;
  birthDate: string;
  targetYear: number;
  method: NumerologyMethod;
  expression: number;
  lifePath: number;
  savedAt: string;
}

interface NumerologyViewProps {
  name: string;
  birthDate: string;
  targetYear: number;
  method: NumerologyMethod;
  savedProfiles: SavedNumerologyRecord[];
  onChangeName: (v: string) => void;
  onChangeBirthDate: (v: string) => void;
  onChangeTargetYear: (v: number) => void;
  onChangeMethod: (v: NumerologyMethod) => void;
  onSaveProfile: (record: SavedNumerologyRecord) => void;
  onDeleteProfile: (id: string) => void;
  onLoadProfile: (record: SavedNumerologyRecord) => void;
  onConsult: (prompt: string) => void;
}

export function NumerologyView({
  name,
  birthDate,
  targetYear,
  method,
  savedProfiles,
  onChangeName,
  onChangeBirthDate,
  onChangeTargetYear,
  onChangeMethod,
  onSaveProfile,
  onDeleteProfile,
  onLoadProfile,
  onConsult,
}: NumerologyViewProps) {
  const [errorMsg, setErrorMsg] = useState('');

  const profile = useMemo(
    () => calculateNumerologyProfile(name, birthDate, targetYear, method),
    [name, birthDate, targetYear, method]
  );

  const handleSave = () => {
    if (!name.trim()) {
      setErrorMsg('Please enter a name or phrase before keeping it.');
      return;
    }
    setErrorMsg('');
    onSaveProfile({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: name.trim(),
      birthDate,
      targetYear,
      method,
      expression: profile.expression,
      lifePath: profile.lifePath,
      savedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const handleConsult = () => {
    if (!name.trim()) {
      setErrorMsg('Please enter a name or sacred word first.');
      return;
    }
    setErrorMsg('');
    onConsult(
      `Offer a reflective ${method === 'pythagorean' ? 'Pythagorean' : 'Chaldean'} numerology and gematria reading for "${profile.name}" (Life Path ${profile.lifePath}, Expression ${profile.expression}, Soul Urge ${profile.soulUrge}, Personality ${profile.personality}, Personal Year ${profile.personalYear}, classical gematria sum ${profile.gematriaTotal}). Weave the symbols, candle hue, and seasonal counsel gently.`
    );
  };

  const coreCards = [
    { label: 'Life Path', value: profile.lifePath },
    { label: 'Expression', value: profile.expression },
    { label: 'Soul Urge', value: profile.soulUrge },
    { label: 'Personality', value: profile.personality },
    { label: 'Personal Year', value: profile.personalYear },
    { label: 'Gematria Sum', value: profile.gematriaTotal },
  ];

  const primaryArchetype =
    NUMEROLOGY_ARCHETYPES[profile.expression] ?? {
      title: 'Unspoken',
      summary: 'Offer letters above to contemplate their numeric cadence.',
      offering: 'White candle, clear water, quiet breath.',
    };

  return (
    <div className="mx-auto max-w-[1280px] space-y-8 px-5 py-8 md:px-8">
      <div className="flex flex-col gap-4 border-b hairline pb-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs text-[#A9ACB2]">
            Sacred Number · Master Numbers 11, 22, 33 · Classical Gematria
          </p>
          <h1 className="font-display-serif text-3xl font-semibold tracking-tight text-[#EAE5D9] md:text-4xl">
            Numbers &amp; Gematria
          </h1>
          <p className="max-w-2xl text-sm text-[#A9ACB2]">
            Trace the quiet harmony carried in names, birth dates, and sacred phrases across
            Pythagorean, Chaldean, and classical isopsephy traditions.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 self-start rounded-lg border hairline bg-[#16191F] p-1 md:self-auto"
          role="group"
          aria-label="Reduction tradition"
        >
          <button
            type="button"
            onClick={() => onChangeMethod('pythagorean')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              method === 'pythagorean'
                ? 'bg-[#C8A054] text-[#0F1114]'
                : 'text-[#A9ACB2] hover:text-[#EAE5D9]'
            }`}
          >
            Pythagorean
          </button>
          <button
            type="button"
            onClick={() => onChangeMethod('chaldean')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              method === 'chaldean'
                ? 'bg-[#C8A054] text-[#0F1114]'
                : 'text-[#A9ACB2] hover:text-[#EAE5D9]'
            }`}
          >
            Chaldean
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-xl border hairline bg-[#16191F] p-5 md:grid-cols-[minmax(0,1.6fr)_180px_130px_auto] md:items-end">
        <label className="flex flex-col gap-1.5 text-xs text-[#A9ACB2]">
          <span>Given Name or Sacred Phrase</span>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              onChangeName(e.target.value);
              if (errorMsg) setErrorMsg('');
            }}
            placeholder="e.g., Amara or Sophia"
            className="h-10 rounded-md border hairline bg-[#0F1114] px-3.5 text-sm text-[#EAE5D9] placeholder:text-[#8B9099] focus-visible:border-[#C8A054] focus-visible:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs text-[#A9ACB2]">
          <span>Birth Date</span>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => onChangeBirthDate(e.target.value)}
            className="h-10 rounded-md border hairline bg-[#0F1114] px-3 font-mono text-sm text-[#EAE5D9] tabular-nums focus-visible:border-[#C8A054] focus-visible:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs text-[#A9ACB2]">
          <span>Year of Inquiry</span>
          <input
            type="number"
            min={1900}
            max={2150}
            value={targetYear}
            onChange={(e) => {
              const parsed = Number.parseInt(e.target.value, 10);
              if (Number.isFinite(parsed)) onChangeTargetYear(parsed);
            }}
            className="h-10 rounded-md border hairline bg-[#0F1114] px-3 font-mono text-sm text-[#EAE5D9] tabular-nums focus-visible:border-[#C8A054] focus-visible:outline-none"
          />
        </label>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border hairline bg-[#1C2028] px-4 text-sm text-[#EAE5D9] transition-colors hover:bg-[#242934] whitespace-nowrap shrink-0"
          >
            <Bookmark className="h-4 w-4" />
            <span>Keep</span>
          </button>
          <button
            type="button"
            onClick={handleConsult}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md bg-[#C8A054] px-4 text-sm font-medium text-[#0F1114] transition-colors hover:bg-[#D8B26A] whitespace-nowrap shrink-0"
          >
            <span>Consult</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {errorMsg && (
        <p className="text-sm text-[#E06C65]" role="alert">
          {errorMsg}
        </p>
      )}

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border hairline bg-[#EAE5D9]/10 sm:grid-cols-3 lg:grid-cols-6">
        {coreCards.map((card) => {
          const arch = NUMEROLOGY_ARCHETYPES[card.value];
          const isMaster = card.value === 11 || card.value === 22 || card.value === 33;
          return (
            <div key={card.label} className="bg-[#16191F] p-5">
              <p className="text-xs text-[#A9ACB2]">{card.label}</p>
              <p
                className={`mt-2 font-mono text-3xl font-semibold tabular-nums ${
                  isMaster ? 'text-[#C8A054]' : 'text-[#EAE5D9]'
                }`}
              >
                {card.value || '—'}
              </p>
              <p className="mt-1.5 text-[11.5px] text-[#A9ACB2]">
                {card.label === 'Gematria Sum'
                  ? 'Classical letter sum'
                  : arch
                    ? arch.title
                    : '—'}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="rounded-xl border hairline bg-[#16191F] p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b hairline pb-4">
            <h2 className="font-display-serif text-xl font-semibold text-[#EAE5D9]">
              Letter Cadence &amp; Reduction
            </h2>
            <p className="font-mono text-xs text-[#A9ACB2] tabular-nums">
              Sum <span className="text-[#C8A054]">{profile.compoundTotal}</span> →{' '}
              <span className="text-[#EAE5D9]">{profile.expression}</span> · Gematria{' '}
              <span className="text-[#C8A054]">{profile.gematriaTotal}</span>
            </p>
          </div>

          {profile.breakdown.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#A9ACB2]">
              Share a name or phrase above to contemplate its individual letters.
            </p>
          ) : (
            <div className="mt-5 flex flex-wrap gap-2">
              {profile.breakdown.map((item, idx) => (
                <div
                  key={`${item.char}-${idx}`}
                  className="flex min-w-[46px] flex-col items-center rounded-md border hairline bg-[#0F1114] px-2.5 py-2"
                >
                  <span
                    className={`font-mono text-sm font-semibold ${
                      item.isVowel ? 'text-[#C8A054]' : 'text-[#EAE5D9]'
                    }`}
                  >
                    {item.char}
                  </span>
                  <span className="mt-0.5 font-mono text-xs text-[#EAE5D9]/80 tabular-nums">
                    {item.value}
                  </span>
                  <span className="font-mono text-[10px] text-[#8B9099] tabular-nums">
                    {item.gematriaValue}
                  </span>
                </div>
              ))}
            </div>
          )}
          <p className="mt-4 text-xs text-[#8B9099]">
            Gold letters trace the vowel current (Soul Urge); ivory letters trace consonants
            (Personality). Lower figures show classical gematria weight.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-xl border hairline bg-[#16191F] p-6">
          <div className="space-y-3">
            <p className="text-xs text-[#A9ACB2]">Expression Resonance</p>
            <h2 className="font-display-serif text-3xl font-semibold text-[#EAE5D9]">
              {primaryArchetype.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#A9ACB2]">{primaryArchetype.summary}</p>
            <div className="border-t hairline pt-3">
              <p className="text-xs text-[#C8A054]">Traditional Correspondences</p>
              <p className="mt-1 text-sm text-[#EAE5D9]/90">{primaryArchetype.offering}</p>
            </div>
          </div>
          <p className="border-t hairline pt-4 text-xs text-[#8B9099]">
            Held as contemplative symbolism and poetic kinship—never deterministic fortune or guarantee.
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border hairline bg-[#16191F]">
        <div className="flex items-center justify-between border-b hairline px-5 py-3.5">
          <h2 className="font-display-serif text-xl font-semibold text-[#EAE5D9]">
            Kept Names &amp; Inscriptions
          </h2>
          <span className="font-mono text-xs text-[#A9ACB2] tabular-nums">
            {savedProfiles.length} kept
          </span>
        </div>

        {savedProfiles.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-[#A9ACB2]">
            Nothing kept yet. Keep a name above to revisit it silently across inquiries.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#1C2028] text-xs text-[#A9ACB2]">
                <tr>
                  <th className="px-5 py-2.5 font-medium">Name / Phrase</th>
                  <th className="px-4 py-2.5 font-medium">Tradition</th>
                  <th className="px-4 py-2.5 font-medium">Date</th>
                  <th className="px-4 py-2.5 font-medium text-right">Expression</th>
                  <th className="px-4 py-2.5 font-medium text-right">Life Path</th>
                  <th className="px-5 py-2.5 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE5D9]/8">
                {savedProfiles.map((rec) => (
                  <tr key={rec.id} className="hover:bg-[#1C2028]/60">
                    <td className="px-5 py-3 font-medium text-[#EAE5D9]">{rec.name}</td>
                    <td className="px-4 py-3 text-xs text-[#A9ACB2] capitalize">{rec.method}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[#A9ACB2] tabular-nums">
                      {rec.birthDate}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-sm text-[#C8A054] tabular-nums">
                      {rec.expression}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-sm text-[#EAE5D9] tabular-nums">
                      {rec.lifePath}
                    </td>
                    <td className="px-5 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onLoadProfile(rec)}
                        aria-label={`Recall '${rec.name}'`}
                        className="mr-3 text-xs text-[#EAE5D9] underline-offset-4 hover:text-[#C8A054] hover:underline"
                      >
                        Recall
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteProfile(rec.id)}
                        aria-label={`Remove '${rec.name}'`}
                        className="inline-flex items-center text-[#A9ACB2] transition-colors hover:text-[#E06C65]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
