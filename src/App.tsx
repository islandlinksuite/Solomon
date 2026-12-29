import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  calculateNumerologyProfile,
  computeEphemeris,
  computeNatalSnapshot,
  OBSERVATORY_LOCATIONS,
  type LearningTier,
  type NatalImprint,
  type NumerologyMethod,
  type ObservatoryLocation,
} from './lib/solomonMath';
import {
  ConsoleView,
  type ChatMessage,
  type ChatSession,
} from './components/ConsoleView';
import { EphemeryView } from './components/EphemeryView';
import {
  NumerologyView,
  type SavedNumerologyRecord,
} from './components/NumerologyView';
import { DivinationView } from './components/DivinationView';
import { ArchivesView } from './components/ArchivesView';

type AppView = 'sanctum' | 'heavens' | 'numbers' | 'divination' | 'archive';

const STORAGE_SESSIONS_KEY = 'solomon_sanctum_sessions_v2';
const STORAGE_PROFILES_KEY = 'solomon_kept_names_v2';
const STORAGE_NATAL_KEY = 'solomon_natal_imprint_v1';

const NAV_ITEMS: Array<{ id: AppView; label: string }> = [
  { id: 'sanctum', label: 'Sanctum' },
  { id: 'heavens', label: 'Heavens' },
  { id: 'numbers', label: 'Numbers' },
  { id: 'divination', label: 'Divination' },
  { id: 'archive', label: 'Archive' },
];

function createEmptySession(): ChatSession {
  return {
    id: `inquiry-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: 'New inquiry',
    updatedAt: new Date().toISOString(),
    messages: [],
  };
}

function loadInitialSessions(): ChatSession[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_SESSIONS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return [createEmptySession()];
}

function loadInitialProfiles(): SavedNumerologyRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_PROFILES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  const sol = calculateNumerologyProfile('Solomon', '1990-07-21', 2026, 'pythagorean');
  const ama = calculateNumerologyProfile('Amara', '1994-11-08', 2026, 'chaldean');
  return [
    {
      id: 'seed-solomon',
      name: sol.name,
      birthDate: sol.birthDate,
      targetYear: sol.targetYear,
      method: sol.method,
      expression: sol.expression,
      lifePath: sol.lifePath,
      savedAt: '2026-12-28',
    },
    {
      id: 'seed-amara',
      name: ama.name,
      birthDate: ama.birthDate,
      targetYear: ama.targetYear,
      method: ama.method,
      expression: ama.expression,
      lifePath: ama.lifePath,
      savedAt: '2026-12-28',
    },
  ];
}

function loadInitialNatalImprint(): NatalImprint {
  try {
    const raw = window.localStorage.getItem(STORAGE_NATAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          givenName: typeof parsed.givenName === 'string' ? parsed.givenName : '',
          birthDate: typeof parsed.birthDate === 'string' ? parsed.birthDate : '',
          birthTime: typeof parsed.birthTime === 'string' ? parsed.birthTime : '',
          birthPlace: typeof parsed.birthPlace === 'string' ? parsed.birthPlace : '',
        };
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return { givenName: '', birthDate: '', birthTime: '', birthPlace: '' };
}

function formatClockStamp(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('sanctum');
  const [sessions, setSessions] = useState<ChatSession[]>(() => loadInitialSessions());
  const [activeSessionId, setActiveSessionId] = useState<string>(
    () => loadInitialSessions()[0].id
  );
  const [draftPrompt, setDraftPrompt] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);

  // Shared Celestial Horizon state (defaults to Port of Spain, Trinidad & Tobago)
  const [selectedLocation, setSelectedLocation] = useState<ObservatoryLocation>(
    OBSERVATORY_LOCATIONS[0]
  );
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());

  // Shared Sacred Number & Gematria state
  const [numName, setNumName] = useState('Solomon');
  const [numBirthDate, setNumBirthDate] = useState('1990-07-21');
  const [numTargetYear, setNumTargetYear] = useState(2026);
  const [numMethod, setNumMethod] = useState<NumerologyMethod>('pythagorean');
  const [savedProfiles, setSavedProfiles] = useState<SavedNumerologyRecord[]>(() =>
    loadInitialProfiles()
  );

  // Optional Personal Natal Imprint (silently woven behind the veil)
  const [natalImprint, setNatalImprint] = useState<NatalImprint>(() =>
    loadInitialNatalImprint()
  );

  const abortRef = useRef<AbortController | null>(null);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId) ?? sessions[0],
    [sessions, activeSessionId]
  );

  // Keep local state privately in this browser
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(sessions.slice(0, 20)));
    } catch {
      // Ignore storage limits
    }
  }, [sessions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(savedProfiles.slice(0, 40)));
    } catch {
      // Ignore storage limits
    }
  }, [savedProfiles]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_NATAL_KEY, JSON.stringify(natalImprint));
    } catch {
      // Ignore storage limits
    }
  }, [natalImprint]);

  const ephemeris = useMemo(
    () => computeEphemeris(selectedDate, selectedLocation),
    [selectedDate, selectedLocation]
  );

  const numerologyProfile = useMemo(
    () => calculateNumerologyProfile(numName, numBirthDate, numTargetYear, numMethod),
    [numName, numBirthDate, numTargetYear, numMethod]
  );

  const natalSnapshot = useMemo(
    () => computeNatalSnapshot(natalImprint),
    [natalImprint]
  );

  const natalSummary = useMemo(() => {
    const parts: string[] = [];
    if (natalImprint.givenName.trim()) parts.push(natalImprint.givenName.trim());
    if (natalSnapshot.sun) parts.push(`${natalSnapshot.sun.sign} Sun`);
    if (natalSnapshot.moon) parts.push(`${natalSnapshot.moon.sign} Moon`);
    if (natalSnapshot.lifePath) parts.push(`LP ${natalSnapshot.lifePath}`);
    return parts.join(' · ') || 'Details held quietly';
  }, [natalImprint.givenName, natalSnapshot]);

  const handleNewSession = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
      setIsStreaming(false);
    }
    const fresh = createEmptySession();
    setSessions((prev) => [fresh, ...prev]);
    setActiveSessionId(fresh.id);
    setDraftPrompt('');
    setActiveView('sanctum');
  };

  const handleDeleteSession = (id: string) => {
    setSessions((prev) => {
      if (prev.length <= 1) return prev;
      const remaining = prev.filter((s) => s.id !== id);
      if (activeSessionId === id) {
        setActiveSessionId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleConsultFromTool = (promptText: string) => {
    setDraftPrompt(promptText);
    setActiveView('sanctum');
  };

  const handleStopStream = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsStreaming(false);
  };

  const handleSend = async (options: {
    message: string;
    learningTier: LearningTier;
    voiceConcise: boolean;
  }) => {
    const trimmed = options.message.trim();
    if (!trimmed || isStreaming) return;

    const targetSessionId = activeSession.id;
    const stamp = formatClockStamp();

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: stamp,
    };

    const assistantMsgId = `a-${Date.now() + 1}`;
    const placeholderMsg: ChatMessage = {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
      timestamp: stamp,
    };

    const historySnapshot = activeSession.messages
      .filter((m) => !m.error && m.content.trim().length > 0)
      .map((m) => ({ role: m.role, content: m.content }));

    // Silently weave live sky, active numerology, and optional natal resonance behind the veil
    const resonanceLines: string[] = [
      `Horizon (${ephemeris.location.name}, ${ephemeris.localDateLabel} ${ephemeris.localTimeLabel} ${ephemeris.location.tzLabel}): Day of ${ephemeris.planetaryDayRuler}, ${ephemeris.activeHour.period} Hour ${ephemeris.activeHour.hourNumber} of ${ephemeris.activeHour.ruler}. Sun ${ephemeris.sun.degreeInSign.toFixed(1)}° ${ephemeris.sun.sign} (Decan ${ephemeris.sun.decan}, 1 Enoch Portal ${ephemeris.sun.enochGate}), Moon ${ephemeris.moon.sign} (${ephemeris.lunarPhase.phaseName}, ${ephemeris.lunarPhase.illuminationPct.toFixed(1)}% lit)${ephemeris.aspect ? `, Sun-Moon ${ephemeris.aspect.name} (${ephemeris.aspect.angle}°)` : ''}. Lunar guidance: ${ephemeris.lunarPhase.counsel}`,
    ];

    if (numerologyProfile.name) {
      resonanceLines.push(
        `Current study name (${numerologyProfile.method}): "${numerologyProfile.name}", Life Path ${numerologyProfile.lifePath}, Expression ${numerologyProfile.expression}, Soul Urge ${numerologyProfile.soulUrge}, Personality ${numerologyProfile.personality}, Personal Year ${numerologyProfile.personalYear}, classical gematria sum ${numerologyProfile.gematriaTotal}.`
      );
    }

    if (natalImprint.givenName.trim() || natalImprint.birthDate) {
      const natalBits: string[] = [];
      if (natalImprint.givenName.trim()) natalBits.push(`name ${natalImprint.givenName.trim()}`);
      if (natalSnapshot.sun) natalBits.push(`natal Sun ${natalSnapshot.sun.sign} Decan ${natalSnapshot.sun.decan}`);
      if (natalSnapshot.moon) natalBits.push(`natal Moon ${natalSnapshot.moon.sign}`);
      if (natalSnapshot.lifePath) natalBits.push(`natal Life Path ${natalSnapshot.lifePath}`);
      if (natalSnapshot.expression) natalBits.push(`natal Expression ${natalSnapshot.expression}`);
      if (natalImprint.birthPlace.trim()) natalBits.push(`birthplace ${natalImprint.birthPlace.trim()}`);
      if (natalBits.length > 0) {
        resonanceLines.push(`Seeker natal resonance (weave silently and organically): ${natalBits.join(', ')}.`);
      }
    }

    setSessions((prev) =>
      prev.map((s) => {
        if (s.id !== targetSessionId) return s;
        const nextTitle =
          s.messages.length === 0
            ? trimmed.slice(0, 42) + (trimmed.length > 42 ? '…' : '')
            : s.title;
        return {
          ...s,
          title: nextTitle,
          updatedAt: new Date().toISOString(),
          messages: [...s.messages, userMsg, placeholderMsg],
        };
      })
    );

    setDraftPrompt('');
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    const patchAssistant = (updater: (m: ChatMessage) => ChatMessage) => {
      setSessions((prev) =>
        prev.map((s) => {
          if (s.id !== targetSessionId) return s;
          return {
            ...s,
            updatedAt: new Date().toISOString(),
            messages: s.messages.map((m) => (m.id === assistantMsgId ? updater(m) : m)),
          };
        })
      );
    };

    try {
      const response = await fetch('/api/solomon/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historySnapshot,
          silentResonance: resonanceLines.join('\n'),
          learningTier: options.learningTier,
          voiceConcise: options.voiceConcise,
        }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('text/event-stream')) {
        let errMessage = 'A quiet veil interrupted this inquiry. Please try again in a moment.';
        try {
          const data = await response.json();
          if (data.error) errMessage = data.error;
        } catch {
          // Keep calm veiled message
        }
        patchAssistant((m) => ({ ...m, content: errMessage, error: true }));
        return;
      }

      const reader = response.body?.getReader();
      if (!reader) {
        patchAssistant((m) => ({
          ...m,
          content: 'The spoken stream could not be opened just now. Please try again.',
          error: true,
        }));
        return;
      }

      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';
      let currentEvent = 'message';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line) {
            currentEvent = 'message';
            continue;
          }
          if (line.startsWith('event:')) {
            currentEvent = line.slice(6).trim();
          } else if (line.startsWith('data:')) {
            const dataStr = line.slice(5).trim();
            try {
              const payload = JSON.parse(dataStr);
              if (currentEvent === 'delta' && typeof payload.text === 'string') {
                accumulated += payload.text;
                patchAssistant((m) => ({ ...m, content: accumulated }));
              } else if (currentEvent === 'error' && payload.error) {
                patchAssistant((m) => ({ ...m, content: String(payload.error), error: true }));
                return;
              }
            } catch {
              // Ignore incomplete fragment
            }
          }
        }
      }

      if (!accumulated.trim()) {
        patchAssistant((m) => ({
          ...m,
          content: 'Silence met this inquiry. Please pause a breath and ask once more.',
          error: true,
        }));
      }
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        patchAssistant((m) =>
          m.content.trim()
            ? m
            : { ...m, content: 'Passage paused at your request.', error: true }
        );
      } else {
        patchAssistant((m) => ({
          ...m,
          content: 'A quiet veil interrupted this connection. Please try again in a moment.',
          error: true,
        }));
      }
    } finally {
      abortRef.current = null;
      setIsStreaming(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F1114] text-[#EAE5D9]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b hairline bg-[#0F1114]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 md:px-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => setActiveView('sanctum')}
            className="font-display-serif text-2xl font-semibold tracking-tight text-[#EAE5D9] transition-colors hover:text-[#C8A054] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:underline"
          >
            Solomon
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none ${
                    active
                      ? 'text-[#EAE5D9] after:absolute after:inset-x-0 after:-bottom-[19px] after:h-[2px] after:bg-[#C8A054]'
                      : 'text-[#A9ACB2] hover:text-[#EAE5D9]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleNewSession}
              className="rounded-md bg-[#C8A054] px-4 py-2 text-xs font-semibold text-[#0F1114] transition-colors hover:bg-[#D8B26A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A054]/60 whitespace-nowrap shrink-0"
            >
              New Inquiry
            </button>
          </div>
        </div>

        {/* Mobile single-row navigation strip (all 5 fit cleanly within 390px) */}
        <nav
          aria-label="Mobile navigation"
          className="flex items-center justify-between border-t hairline px-2.5 py-1.5 md:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`rounded-md px-2 py-1.5 text-[11.5px] font-medium whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1C2028] text-[#C8A054]'
                    : 'text-[#A9ACB2] hover:text-[#EAE5D9]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main>
        {activeView === 'sanctum' && (
          <ConsoleView
            session={activeSession}
            sessions={sessions}
            ephemeris={ephemeris}
            numerology={numerologyProfile}
            natalImprint={natalImprint}
            natalSummary={natalSummary}
            draftPrompt={draftPrompt}
            isStreaming={isStreaming}
            onChangeDraft={setDraftPrompt}
            onChangeNatalImprint={setNatalImprint}
            onSend={handleSend}
            onStopStream={handleStopStream}
            onSelectSession={(id) => setActiveSessionId(id)}
            onDeleteSession={handleDeleteSession}
            onNavigateView={(v) => setActiveView(v)}
          />
        )}

        {activeView === 'heavens' && (
          <EphemeryView
            ephemeris={ephemeris}
            selectedDate={selectedDate}
            selectedLocation={selectedLocation}
            natalSun={natalSnapshot.sun}
            natalMoon={natalSnapshot.moon}
            onChangeDate={setSelectedDate}
            onChangeLocation={setSelectedLocation}
            onResetNow={() => setSelectedDate(new Date())}
            onConsult={handleConsultFromTool}
          />
        )}

        {activeView === 'numbers' && (
          <NumerologyView
            name={numName}
            birthDate={numBirthDate}
            targetYear={numTargetYear}
            method={numMethod}
            savedProfiles={savedProfiles}
            onChangeName={setNumName}
            onChangeBirthDate={setNumBirthDate}
            onChangeTargetYear={setNumTargetYear}
            onChangeMethod={setNumMethod}
            onSaveProfile={(rec) => setSavedProfiles((prev) => [rec, ...prev])}
            onDeleteProfile={(id) =>
              setSavedProfiles((prev) => prev.filter((p) => p.id !== id))
            }
            onLoadProfile={(rec) => {
              setNumName(rec.name);
              setNumBirthDate(rec.birthDate);
              setNumTargetYear(rec.targetYear);
              setNumMethod(rec.method);
            }}
            onConsult={handleConsultFromTool}
          />
        )}

        {activeView === 'divination' && (
          <DivinationView onConsult={handleConsultFromTool} />
        )}

        {activeView === 'archive' && (
          <ArchivesView onConsult={handleConsultFromTool} />
        )}
      </main>
    </div>
  );
}
