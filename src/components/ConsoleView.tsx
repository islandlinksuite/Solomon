import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Loader2,
  Send,
  Square,
  Trash2,
  Volume2,
} from 'lucide-react';
import {
  extractVoiceSummary,
  formatLocalTime,
  type EphemerisSnapshot,
  type LearningTier,
  type NatalImprint,
  type NumerologyProfile,
} from '../lib/solomonMath';
import { ArmillaryDial } from './ArmillaryDial';
import { MarkdownContent } from './MarkdownContent';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  error?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
}

interface ConsoleViewProps {
  session: ChatSession;
  sessions: ChatSession[];
  ephemeris: EphemerisSnapshot;
  numerology: NumerologyProfile;
  natalImprint: NatalImprint;
  natalSummary: string;
  draftPrompt: string;
  isStreaming: boolean;
  onChangeDraft: (val: string) => void;
  onChangeNatalImprint: (next: NatalImprint) => void;
  onSend: (options: {
    message: string;
    learningTier: LearningTier;
    voiceConcise: boolean;
  }) => void;
  onStopStream: () => void;
  onSelectSession: (id: string) => void;
  onDeleteSession: (id: string) => void;
  onNavigateView: (
    view: 'heavens' | 'numbers' | 'divination' | 'archive'
  ) => void;
}

const STARTER_PROMPTS = [
  {
    kicker: 'Living Ritual Architecture',
    title: 'Design a complete candle & altar working',
    prompt:
      'Build a complete Living Ritual Architecture aligned with this planetary hour and lunar tide: include materials with safe substitutions, a directional altar layout (North, East, South, West, Center), purification, opening, consecration, spoken decree, reflective observation, and safe closing.',
  },
  {
    kicker: 'Alchemy & Inner Work',
    title: 'Walk through Nigredo and quiet renewal',
    prompt:
      'Speak on recognizing a season of Nigredo—uncertainty, thinning, and quiet dissolution—and how Hermetic wisdom guides a gentle turning toward Albedo.',
  },
  {
    kicker: 'Tarot & Intuition',
    title: 'Reflect on a recurring dream symbol',
    prompt:
      'Guide me in listening to a recurring dream of dark water and a brass key, weaving Tarot archetypes, lunar symbolism, and quiet evening reflection.',
  },
  {
    kicker: 'Global Cosmologies',
    title: 'Compare realms & afterlife across cultures',
    prompt:
      'Synthesize how Vedic, Taoist, ancient Egyptian, Sufi, Afro-Caribbean, and Indigenous cosmologies understand the soul, unseen spiritual realms, and passage beyond earthly life—honoring each lineage with care.',
  },
];

const TIERS: Array<{ id: LearningTier; label: string; title: string }> = [
  { id: 'Seeker', label: 'Seeker', title: 'Tier I — Foundational symbols, elements & moon tides' },
  { id: 'Adept', label: 'Adept', title: 'Tier II — Planetary hours, spreads, sigils & numbers' },
  { id: 'Sage', label: 'Sage', title: 'Tier III — Deep synthesis, primary texts & timing' },
];

export function ConsoleView({
  session,
  sessions,
  ephemeris,
  numerology,
  natalImprint,
  natalSummary,
  draftPrompt,
  isStreaming,
  onChangeDraft,
  onChangeNatalImprint,
  onSend,
  onStopStream,
  onSelectSession,
  onDeleteSession,
  onNavigateView,
}: ConsoleViewProps) {
  const [learningTier, setLearningTier] = useState<LearningTier>('Adept');
  const [voiceConcise, setVoiceConcise] = useState(true);
  const [imprintOpen, setImprintOpen] = useState(false);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [ttsLoadingId, setTtsLoadingId] = useState<string | null>(null);
  const [ttsError, setTtsError] = useState('');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [session.messages.length, isStreaming]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setSpeakingId(null);
    setTtsLoadingId(null);
  };

  const handleListen = async (msg: ChatMessage) => {
    if (speakingId === msg.id) {
      stopAudio();
      return;
    }
    stopAudio();
    setTtsError('');
    setTtsLoadingId(msg.id);

    const leadText = extractVoiceSummary(msg.content, 3);
    if (!leadText) {
      setTtsLoadingId(null);
      return;
    }

    try {
      const res = await fetch('/api/solomon/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: leadText }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'The spoken voice rests quietly right now.');
      }
      const audio = new Audio(`data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`);
      audioRef.current = audio;
      setSpeakingId(msg.id);
      setTtsLoadingId(null);
      audio.onended = () => {
        setSpeakingId(null);
        audioRef.current = null;
      };
      audio.onerror = () => {
        setSpeakingId(null);
        setTtsError('This spoken passage could not be played just now.');
      };
      await audio.play();
    } catch (err) {
      setTtsLoadingId(null);
      setSpeakingId(null);
      setTtsError(
        err instanceof Error ? err.message : 'The spoken voice could not be awakened just now.'
      );
    }
  };

  const handleCopy = async (msg: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === msg.id ? null : prev)), 1800);
    } catch {
      // Ignore restricted clipboard
    }
  };

  const submitPrompt = (overrideText?: string) => {
    const text = (overrideText ?? draftPrompt).trim();
    if (!text || isStreaming) return;
    onSend({
      message: text,
      learningTier,
      voiceConcise,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitPrompt();
    }
  };

  const hasMessages = session.messages.length > 0;
  const hasNatal = Boolean(natalImprint.givenName.trim() || natalImprint.birthDate);

  return (
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:h-[calc(100vh-65px)] lg:grid-cols-[minmax(0,1fr)_340px] lg:overflow-hidden">
      {/* Primary Sanctum Dialogue Column */}
      <div className="flex min-h-[calc(100vh-110px)] flex-col border-r hairline lg:h-full lg:min-h-0">
        {/* Scrollable Dialogue Stream */}
        <div className="flex-1 overflow-y-auto px-5 py-5 md:px-10 md:py-6">
          {!hasMessages ? (
            <div className="mx-auto max-w-[820px] space-y-6">
              {/* Editorial Opening Plate (stacked on mobile, gradient scrim overlay on sm+) */}
              <div className="overflow-hidden rounded-xl border hairline bg-[#16191F] sm:relative">
                <img
                  src="/src/assets/images/archive_observatory_1798303375355.jpg"
                  alt="Candlelit sanctuary overlooking twilight hills with brass armillary sphere"
                  referrerPolicy="no-referrer"
                  className="h-44 w-full object-cover object-center sm:h-56"
                />
                <div className="hidden sm:block sm:absolute sm:inset-0 sm:bg-gradient-to-t sm:from-[#0F1114] sm:via-[#0F1114]/78 sm:to-[#0F1114]/20" />
                <div className="p-5 sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-6 sm:[text-shadow:0_1px_12px_rgba(15,17,20,0.85)]">
                  <p className="text-xs font-medium text-[#C8A054]">
                    Living Archive · {ephemeris.location.name.split(',')[0]} · {ephemeris.localDateLabel}
                  </p>
                  <h1 className="mt-1 font-display-serif text-2xl font-semibold tracking-tight text-[#EAE5D9] sm:text-3xl md:text-[34px]">
                    Stillness. Insight. Living Wisdom.
                  </h1>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                    <p className="max-w-lg text-sm leading-relaxed text-[#EAE5D9]/85">
                      Consult Solomon across astrology, sacred number, divination, color and candle
                      traditions, chiromancy, and ancient texts.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigateView('divination')}
                      className="text-xs font-medium text-[#C8A054] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                    >
                      Open Oracles &amp; Craft →
                    </button>
                  </div>
                </div>
              </div>

              {/* Starter Prompts */}
              <div className="space-y-2.5">
                <p className="text-xs text-[#A9ACB2]">Suggested Inquiries</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {STARTER_PROMPTS.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => submitPrompt(item.prompt)}
                      className="flex flex-col items-start gap-1 rounded-xl border hairline bg-[#16191F] px-4 py-3.5 text-left transition-colors hover:border-[#C8A054]/45 hover:bg-[#1C2028] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A054]"
                    >
                      <span className="text-xs text-[#C8A054]">{item.kicker}</span>
                      <span className="text-sm font-medium text-[#EAE5D9]">{item.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-[780px] space-y-8">
              {session.messages.map((msg) =>
                msg.role === 'user' ? (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-xl border hairline bg-[#1C2028] px-4 py-3 text-[15px] leading-relaxed text-[#EAE5D9]">
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                      <p className="mt-1.5 font-mono text-[11px] text-[#8B9099] tabular-nums">
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                ) : (
                  <article key={msg.id} className="space-y-3 border-b hairline pb-7 last:border-b-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A9ACB2]">
                      <div className="flex items-center gap-2">
                        <span className="font-display-serif text-base font-semibold text-[#EAE5D9]">
                          Solomon
                        </span>
                        <span aria-hidden="true" className="text-[#8B9099]">·</span>
                        <span className="font-mono text-[11px] tabular-nums">{msg.timestamp}</span>
                      </div>

                      {!msg.error && msg.content && (
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleListen(msg)}
                            aria-label={speakingId === msg.id ? 'Stop spoken passage' : 'Listen to opening insight'}
                            className="inline-flex items-center gap-1.5 text-xs text-[#A9ACB2] transition-colors hover:text-[#C8A054] whitespace-nowrap shrink-0"
                          >
                            {ttsLoadingId === msg.id ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : speakingId === msg.id ? (
                              <Square className="h-3 w-3 fill-current text-[#C8A054]" />
                            ) : (
                              <Volume2 className="h-3.5 w-3.5" />
                            )}
                            <span>{speakingId === msg.id ? 'Stop' : 'Listen'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopy(msg)}
                            aria-label="Copy passage"
                            className="inline-flex items-center gap-1.5 text-xs text-[#A9ACB2] transition-colors hover:text-[#EAE5D9] whitespace-nowrap shrink-0"
                          >
                            {copiedId === msg.id ? (
                              <Check className="h-3.5 w-3.5 text-[#6BBF8E]" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                            <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {msg.error ? (
                      <div
                        className="flex items-start gap-3 rounded-lg border border-[#E06C65]/40 bg-[#E06C65]/10 px-4 py-3 text-sm text-[#EAE5D9]"
                        role="alert"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E06C65]" />
                        <span>{msg.content}</span>
                      </div>
                    ) : msg.content ? (
                      <MarkdownContent content={msg.content} />
                    ) : (
                      <div className="flex items-center gap-2 py-2 text-sm text-[#A9ACB2]">
                        <Loader2 className="h-4 w-4 animate-spin text-[#C8A054]" />
                        <span>Listening behind the veil...</span>
                      </div>
                    )}
                  </article>
                )
              )}
              {ttsError && (
                <p className="text-xs text-[#E06C65]" role="alert">
                  {ttsError}
                </p>
              )}
              <div ref={scrollEndRef} />
            </div>
          )}
        </div>

        {/* Bottom Sanctum Composer */}
        <div className="shrink-0 border-t hairline bg-[#0F1114] px-5 py-3.5 md:px-10">
          <div className="mx-auto max-w-[820px] space-y-2.5">
            {/* Stage & Spoken Opening row */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div
                className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-md border hairline bg-[#16191F] p-0.5"
                role="group"
                aria-label="Seeker stage"
              >
                {TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    title={tier.title}
                    onClick={() => setLearningTier(tier.id)}
                    className={`rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      learningTier === tier.id
                        ? 'bg-[#C8A054] text-[#0F1114]'
                        : 'text-[#A9ACB2] hover:text-[#EAE5D9]'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#A9ACB2]">
                <input
                  type="checkbox"
                  checked={voiceConcise}
                  onChange={(e) => setVoiceConcise(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[#C8A054]"
                />
                <span>Voice-concise opening</span>
              </label>
            </div>

            {/* Inquiry textarea + Send */}
            <div className="flex items-end gap-2.5 rounded-xl border hairline bg-[#16191F] p-2.5 focus-within:border-[#C8A054]/60">
              <textarea
                rows={2}
                value={draftPrompt}
                onChange={(e) => onChangeDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about the heavens, numbers, dreams, candles, palms, or ancient texts..."
                aria-label="Ask Solomon"
                className="max-h-40 min-h-[48px] flex-1 resize-none bg-transparent px-2 py-1 text-sm leading-relaxed text-[#EAE5D9] placeholder:text-[#8B9099] focus:outline-none"
              />
              {isStreaming ? (
                <button
                  type="button"
                  onClick={onStopStream}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border hairline bg-[#1C2028] px-4 text-sm font-medium text-[#EAE5D9] transition-colors hover:bg-[#242934] whitespace-nowrap shrink-0"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  <span>Stop</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => submitPrompt()}
                  disabled={!draftPrompt.trim()}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#C8A054] px-4 text-sm font-medium text-[#0F1114] transition-colors hover:bg-[#D8B26A] disabled:opacity-45 whitespace-nowrap shrink-0"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Ask</span>
                </button>
              )}
            </div>

            <p className="text-[11.5px] text-[#8B9099]">
              Planetary hours, lunar tides, and personal resonance are woven quietly behind the veil.
            </p>
          </div>
        </div>
      </div>

      {/* Right Rail: Current Horizon, Quiet Personal Imprint & Recent Inquiries */}
      <aside className="flex flex-col divide-y divide-[#EAE5D9]/10 bg-[#12151A] lg:h-full lg:overflow-y-auto">
        {/* Current Horizon */}
        <section className="space-y-4 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display-serif text-lg font-semibold text-[#EAE5D9]">
              Current Horizon
            </h2>
            <button
              type="button"
              onClick={() => onNavigateView('heavens')}
              className="text-xs text-[#C8A054] underline-offset-4 hover:underline"
            >
              Open Heavens
            </button>
          </div>

          <div className="flex justify-center">
            <ArmillaryDial ephemeris={ephemeris} size={200} compact />
          </div>

          <dl className="divide-y divide-[#EAE5D9]/8 text-xs">
            <div className="flex items-center justify-between py-2">
              <dt className="text-[#A9ACB2]">Horizon</dt>
              <dd className="text-right text-[#EAE5D9]">
                {ephemeris.location.name.split(',')[0]}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2">
              <dt className="text-[#A9ACB2]">Planetary Hour</dt>
              <dd className="font-mono text-[#C8A054] tabular-nums">
                {ephemeris.activeHour.symbol} {ephemeris.activeHour.ruler} · Hr {ephemeris.activeHour.hourNumber}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2">
              <dt className="text-[#A9ACB2]">Sun Sign</dt>
              <dd className="font-mono text-[#EAE5D9] tabular-nums">
                {ephemeris.sun.sign} {ephemeris.sun.degreeInSign.toFixed(1)}°
              </dd>
            </div>
            <div className="flex items-center justify-between py-2">
              <dt className="text-[#A9ACB2]">Lunar Tide</dt>
              <dd className="font-mono text-[#EAE5D9] tabular-nums">
                {ephemeris.lunarPhase.phaseName} ({ephemeris.lunarPhase.illuminationPct.toFixed(0)}%)
              </dd>
            </div>
            <div className="flex items-center justify-between py-2">
              <dt className="text-[#A9ACB2]">1 Enoch Portal</dt>
              <dd className="font-mono text-[#EAE5D9] tabular-nums">
                Portal {ephemeris.sun.enochGate} of 6
              </dd>
            </div>
            <div className="flex items-center justify-between py-2">
              <dt className="text-[#A9ACB2]">Dawn / Dusk</dt>
              <dd className="font-mono text-[#EAE5D9] tabular-nums">
                {formatLocalTime(ephemeris.sunriseUtcMs, ephemeris.location.utcOffsetMinutes)} /{' '}
                {formatLocalTime(ephemeris.sunsetUtcMs, ephemeris.location.utcOffsetMinutes)}
              </dd>
            </div>
          </dl>
        </section>

        {/* Quiet Personal Imprint (optional natal synergy woven silently) */}
        <section className="space-y-3 p-6">
          <button
            type="button"
            onClick={() => setImprintOpen((prev) => !prev)}
            className="flex w-full items-center justify-between text-left"
          >
            <div>
              <h2 className="font-display-serif text-lg font-semibold text-[#EAE5D9]">
                Personal Imprint
              </h2>
              <p className="mt-0.5 text-[11.5px] text-[#8B9099]">
                {hasNatal ? natalSummary : 'Optional birth details, held quietly'}
              </p>
            </div>
            {imprintOpen ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-[#A9ACB2]" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-[#A9ACB2]" />
            )}
          </button>

          {imprintOpen && (
            <div className="space-y-2.5 pt-1 text-xs">
              <label className="flex flex-col gap-1 text-[#A9ACB2]">
                <span>Given Name</span>
                <input
                  type="text"
                  value={natalImprint.givenName}
                  onChange={(e) =>
                    onChangeNatalImprint({ ...natalImprint, givenName: e.target.value })
                  }
                  placeholder="Optional"
                  className="h-9 rounded-md border hairline bg-[#16191F] px-3 text-xs text-[#EAE5D9] placeholder:text-[#8B9099] focus-visible:border-[#C8A054] focus-visible:outline-none"
                />
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label className="flex flex-col gap-1 text-[#A9ACB2]">
                  <span>Birth Date</span>
                  <input
                    type="date"
                    value={natalImprint.birthDate}
                    onChange={(e) =>
                      onChangeNatalImprint({ ...natalImprint, birthDate: e.target.value })
                    }
                    className="h-9 rounded-md border hairline bg-[#16191F] px-2 font-mono text-[11px] text-[#EAE5D9] tabular-nums focus-visible:border-[#C8A054] focus-visible:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1 text-[#A9ACB2]">
                  <span>Birth Time</span>
                  <input
                    type="time"
                    value={natalImprint.birthTime}
                    onChange={(e) =>
                      onChangeNatalImprint({ ...natalImprint, birthTime: e.target.value })
                    }
                    className="h-9 rounded-md border hairline bg-[#16191F] px-2 font-mono text-[11px] text-[#EAE5D9] tabular-nums focus-visible:border-[#C8A054] focus-visible:outline-none"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1 text-[#A9ACB2]">
                <span>Birthplace</span>
                <input
                  type="text"
                  value={natalImprint.birthPlace}
                  onChange={(e) =>
                    onChangeNatalImprint({ ...natalImprint, birthPlace: e.target.value })
                  }
                  placeholder="City, Country"
                  className="h-9 rounded-md border hairline bg-[#16191F] px-3 text-xs text-[#EAE5D9] placeholder:text-[#8B9099] focus-visible:border-[#C8A054] focus-visible:outline-none"
                />
              </label>
              <p className="text-[11px] leading-relaxed text-[#8B9099]">
                Kept privately on this device and woven gently into every reading without fanfare.
              </p>
            </div>
          )}
        </section>

        {/* Sacred Instruments Links */}
        <section className="space-y-3 p-6">
          <h2 className="font-display-serif text-lg font-semibold text-[#EAE5D9]">
            Sacred Instruments
          </h2>
          <div className="space-y-2 text-xs">
            <button
              type="button"
              onClick={() => onNavigateView('numbers')}
              className="flex w-full items-center justify-between rounded-md border hairline bg-[#16191F] px-3.5 py-2.5 text-left transition-colors hover:border-[#C8A054]/40"
            >
              <span className="text-[#A9ACB2]">
                Numbers · {numerology.name || 'Open'}
              </span>
              <span className="font-mono text-[#EAE5D9] tabular-nums">
                {numerology.expression ? `Expr ${numerology.expression} / LP ${numerology.lifePath}` : 'Explore'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('divination')}
              className="flex w-full items-center justify-between rounded-md border hairline bg-[#16191F] px-3.5 py-2.5 text-left transition-colors hover:border-[#C8A054]/40"
            >
              <span className="text-[#A9ACB2]">Oracles &amp; Sacred Craft</span>
              <span className="font-mono text-[#C8A054]">Enter</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('archive')}
              className="flex w-full items-center justify-between rounded-md border hairline bg-[#16191F] px-3.5 py-2.5 text-left transition-colors hover:border-[#C8A054]/40"
            >
              <span className="text-[#A9ACB2]">The Living Archive</span>
              <span className="font-mono text-[#C8A054]">Browse</span>
            </button>
          </div>
        </section>

        {/* Recent Inquiries */}
        <section className="flex-1 space-y-3 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display-serif text-lg font-semibold text-[#EAE5D9]">
              Recent Inquiries
            </h2>
            <span className="font-mono text-xs text-[#8B9099] tabular-nums">
              {sessions.length}
            </span>
          </div>

          <ul className="space-y-1.5">
            {sessions.map((s) => {
              const active = s.id === session.id;
              return (
                <li
                  key={s.id}
                  className={`group flex items-center justify-between rounded-md px-2.5 py-2 text-xs transition-colors ${
                    active ? 'bg-[#1C2028] text-[#EAE5D9]' : 'text-[#A9ACB2] hover:bg-[#16191F]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectSession(s.id)}
                    className="min-w-0 flex-1 truncate text-left"
                  >
                    {s.title}
                  </button>
                  {sessions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteSession(s.id)}
                      aria-label={`Delete inquiry '${s.title}'`}
                      className="ml-2 shrink-0 text-[#8B9099] opacity-70 transition-opacity hover:text-[#E06C65] group-hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* Quiet Discernment Boundary */}
        <section className="p-6">
          <div className="flex items-start gap-3">
            <img
              src="/src/assets/images/solomon_seal_plate_1798303375507.jpg"
              alt="Engraved brass and dark slate sacred astrolabe plate"
              referrerPolicy="no-referrer"
              className="h-10 w-10 shrink-0 rounded-md border hairline object-cover"
            />
            <p className="text-[11.5px] leading-relaxed text-[#8B9099]">
              All teachings are offered as symbolic and reflective frameworks—never guaranteed
              medical, legal, or financial predictions. Tend lit candles responsibly; personal
              details remain quietly yours.
            </p>
          </div>
        </section>
      </aside>
    </div>
  );
}
