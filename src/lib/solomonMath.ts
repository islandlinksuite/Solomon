/**
 * Pure celestial, numerological, gematria, aspect, elemental, and spoken-voice
 * helpers for Solomon — Esoteric Sage & Living Archive.
 */

export type PlanetName =
  | 'Saturn'
  | 'Jupiter'
  | 'Mars'
  | 'Sun'
  | 'Venus'
  | 'Mercury'
  | 'Moon';

export type ClassicalElement = 'Fire' | 'Water' | 'Air' | 'Earth' | 'Aether';

export type LearningTier = 'Seeker' | 'Adept' | 'Sage';

export type NumerologyMethod = 'pythagorean' | 'chaldean';

export interface ObservatoryLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  utcOffsetMinutes: number;
  tzLabel: string;
}

export const OBSERVATORY_LOCATIONS: ObservatoryLocation[] = [
  {
    id: 'pos-tt',
    name: 'Port of Spain, Trinidad & Tobago',
    latitude: 10.6549,
    longitude: -61.5019,
    utcOffsetMinutes: -240,
    tzLabel: 'AST (UTC-4)',
  },
  {
    id: 'kgn-jm',
    name: 'Kingston, Jamaica',
    latitude: 17.9712,
    longitude: -76.7936,
    utcOffsetMinutes: -300,
    tzLabel: 'EST (UTC-5)',
  },
  {
    id: 'bgi-bb',
    name: 'Bridgetown, Barbados',
    latitude: 13.1132,
    longitude: -59.5988,
    utcOffsetMinutes: -240,
    tzLabel: 'AST (UTC-4)',
  },
  {
    id: 'lon-uk',
    name: 'London, United Kingdom',
    latitude: 51.5072,
    longitude: -0.1276,
    utcOffsetMinutes: 0,
    tzLabel: 'GMT (UTC+0)',
  },
  {
    id: 'nyc-us',
    name: 'New York, United States',
    latitude: 40.7128,
    longitude: -74.006,
    utcOffsetMinutes: -300,
    tzLabel: 'EST (UTC-5)',
  },
  {
    id: 'var-in',
    name: 'Varanasi, India',
    latitude: 25.3176,
    longitude: 82.9739,
    utcOffsetMinutes: 330,
    tzLabel: 'IST (UTC+5:30)',
  },
];

export const CHALDEAN_ORDER: PlanetName[] = [
  'Saturn',
  'Jupiter',
  'Mars',
  'Sun',
  'Venus',
  'Mercury',
  'Moon',
];

const DAY_RULERS: PlanetName[] = [
  'Sun',
  'Moon',
  'Mars',
  'Mercury',
  'Jupiter',
  'Venus',
  'Saturn',
];

export const PLANET_CORRESPONDENCES: Record<
  PlanetName,
  { symbol: string; element: ClassicalElement; metal: string; color: string; focus: string }
> = {
  Sun: {
    symbol: '☉︎',
    element: 'Fire',
    metal: 'Gold',
    color: 'Gold & Amber',
    focus: 'Vitality, illumination, sovereign clarity, blessing, creative fire',
  },
  Moon: {
    symbol: '☽︎',
    element: 'Water',
    metal: 'Silver',
    color: 'Silver & Pearl White',
    focus: 'Intuition, dreams, emotional tides, ancestral reflection, rest',
  },
  Mars: {
    symbol: '♂︎',
    element: 'Fire',
    metal: 'Iron',
    color: 'Crimson & Red',
    focus: 'Courage, boundary-setting, decisive will, banishing inertia',
  },
  Mercury: {
    symbol: '☿︎',
    element: 'Air',
    metal: 'Quicksilver',
    color: 'Yellow & Iridescent Slate',
    focus: 'Speech, divination, study, writing, crossroads, swift insight',
  },
  Jupiter: {
    symbol: '♃︎',
    element: 'Air',
    metal: 'Tin',
    color: 'Royal Blue & Saffron',
    focus: 'Abundance, higher wisdom, generosity, expansion, counsel',
  },
  Venus: {
    symbol: '♀︎',
    element: 'Earth',
    metal: 'Copper',
    color: 'Emerald Green & Rose',
    focus: 'Harmony, devotion, beauty, reconciliation, sensory grace',
  },
  Saturn: {
    symbol: '♄︎',
    element: 'Earth',
    metal: 'Lead',
    color: 'Indigo & Deep Black',
    focus: 'Discipline, protection, endurance, ancestral roots, sacred limits',
  },
};

const ZODIAC_SIGNS = [
  { name: 'Aries', symbol: '♈︎', element: 'Fire' as ClassicalElement, ruler: 'Mars' as PlanetName, enochGate: 4 },
  { name: 'Taurus', symbol: '♉︎', element: 'Earth' as ClassicalElement, ruler: 'Venus' as PlanetName, enochGate: 5 },
  { name: 'Gemini', symbol: '♊︎', element: 'Air' as ClassicalElement, ruler: 'Mercury' as PlanetName, enochGate: 6 },
  { name: 'Cancer', symbol: '♋︎', element: 'Water' as ClassicalElement, ruler: 'Moon' as PlanetName, enochGate: 6 },
  { name: 'Leo', symbol: '♌︎', element: 'Fire' as ClassicalElement, ruler: 'Sun' as PlanetName, enochGate: 5 },
  { name: 'Virgo', symbol: '♍︎', element: 'Earth' as ClassicalElement, ruler: 'Mercury' as PlanetName, enochGate: 4 },
  { name: 'Libra', symbol: '♎︎', element: 'Air' as ClassicalElement, ruler: 'Venus' as PlanetName, enochGate: 3 },
  { name: 'Scorpio', symbol: '♏︎', element: 'Water' as ClassicalElement, ruler: 'Mars' as PlanetName, enochGate: 2 },
  { name: 'Sagittarius', symbol: '♐︎', element: 'Fire' as ClassicalElement, ruler: 'Jupiter' as PlanetName, enochGate: 1 },
  { name: 'Capricorn', symbol: '♑︎', element: 'Earth' as ClassicalElement, ruler: 'Saturn' as PlanetName, enochGate: 1 },
  { name: 'Aquarius', symbol: '♒︎', element: 'Air' as ClassicalElement, ruler: 'Saturn' as PlanetName, enochGate: 2 },
  { name: 'Pisces', symbol: '♓︎', element: 'Water' as ClassicalElement, ruler: 'Jupiter' as PlanetName, enochGate: 3 },
];

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

function normalizeDeg(deg: number): number {
  const r = deg % 360;
  return r < 0 ? r + 360 : r;
}

export function toJulianDay(date: Date): number {
  return date.getTime() / 86400000 + 2440587.5;
}

export function getSolarLongitudeDeg(jd: number): number {
  const d = jd - 2451545.0;
  const g = normalizeDeg(357.529 + 0.98560028 * d);
  const q = normalizeDeg(280.459 + 0.98564736 * d);
  return normalizeDeg(
    q + 1.915 * Math.sin(g * DEG2RAD) + 0.02 * Math.sin(2 * g * DEG2RAD)
  );
}

export function getLunarLongitudeDeg(jd: number): number {
  const d = jd - 2451545.0;
  const L = normalizeDeg(218.316 + 13.176396 * d);
  const M = normalizeDeg(134.963 + 13.064993 * d);
  const F = normalizeDeg(93.272 + 13.22935 * d);
  const solarG = normalizeDeg(357.529 + 0.98560028 * d);
  const D = normalizeDeg(297.8501921 + 12.19074912 * d);

  return normalizeDeg(
    L +
      6.289 * Math.sin(M * DEG2RAD) +
      1.274 * Math.sin((2 * D - M) * DEG2RAD) +
      0.658 * Math.sin(2 * D * DEG2RAD) -
      0.186 * Math.sin(solarG * DEG2RAD) -
      0.114 * Math.sin(2 * F * DEG2RAD)
  );
}

export interface ZodiacPosition {
  longitude: number;
  sign: string;
  symbol: string;
  degreeInSign: number;
  decan: 1 | 2 | 3;
  element: ClassicalElement;
  ruler: PlanetName;
  enochGate: number;
}

export function getZodiacPosition(longitude: number): ZodiacPosition {
  const norm = normalizeDeg(longitude);
  const signIdx = Math.floor(norm / 30) % 12;
  const degreeInSign = norm % 30;
  const decan = (Math.floor(degreeInSign / 10) + 1) as 1 | 2 | 3;
  const info = ZODIAC_SIGNS[signIdx];
  return {
    longitude: norm,
    sign: info.name,
    symbol: info.symbol,
    degreeInSign,
    decan,
    element: info.element,
    ruler: info.ruler,
    enochGate: info.enochGate,
  };
}

export interface AspectInfo {
  name: string;
  angle: number;
  orb: number;
  quality: string;
}

const MAJOR_ASPECTS = [
  { name: 'Conjunction', target: 0, maxOrb: 8, quality: 'Fusion of solar will and lunar tide; seed of a new cycle.' },
  { name: 'Sextile', target: 60, maxOrb: 6, quality: 'Gentle opening inviting creative dialogue and harmony.' },
  { name: 'Square', target: 90, maxOrb: 7, quality: 'Productive friction asking for decisive clarity and poise.' },
  { name: 'Trine', target: 120, maxOrb: 7, quality: 'Effortless current uniting intention and receptivity.' },
  { name: 'Opposition', target: 180, maxOrb: 8, quality: 'Full illumination mirroring polarities seeking equilibrium.' },
];

export function getSolarLunarAspect(sunLon: number, moonLon: number): AspectInfo | null {
  const diffRaw = Math.abs(normalizeDeg(moonLon - sunLon));
  const sep = diffRaw > 180 ? 360 - diffRaw : diffRaw;
  for (const asp of MAJOR_ASPECTS) {
    const orb = Math.abs(sep - asp.target);
    if (orb <= asp.maxOrb) {
      return {
        name: asp.name,
        angle: Math.round(sep * 10) / 10,
        orb: Math.round(orb * 10) / 10,
        quality: asp.quality,
      };
    }
  }
  return null;
}

export interface LunarPhaseInfo {
  phaseAngleDeg: number;
  illuminationPct: number;
  moonAgeDays: number;
  phaseName: string;
  isWaxing: boolean;
  counsel: string;
}

export function getLunarPhaseInfo(sunLon: number, moonLon: number): LunarPhaseInfo {
  const phaseAngleDeg = normalizeDeg(moonLon - sunLon);
  const illuminationPct = Math.round(((1 - Math.cos(phaseAngleDeg * DEG2RAD)) / 2) * 1000) / 10;
  const synodicMonth = 29.530588853;
  const moonAgeDays = Math.round((phaseAngleDeg / 360) * synodicMonth * 10) / 10;
  const isWaxing = phaseAngleDeg < 180;

  let phaseName = 'New Moon';
  let counsel = 'Stillness, planting quiet intentions, and tending the inner hearth.';
  if (phaseAngleDeg < 18 || phaseAngleDeg >= 342) {
    phaseName = 'New Moon';
    counsel = 'Stillness, planting quiet intentions, and tending the inner hearth.';
  } else if (phaseAngleDeg < 78) {
    phaseName = 'Waxing Crescent';
    counsel = 'Nurturing fledgling vows with patience, curiosity, and devotion.';
  } else if (phaseAngleDeg < 102) {
    phaseName = 'First Quarter';
    counsel = 'Stepping through hesitation with steady courage and grounded action.';
  } else if (phaseAngleDeg < 162) {
    phaseName = 'Waxing Gibbous';
    counsel = 'Refining form, gathering wisdom, and tending fine proportion before culmination.';
  } else if (phaseAngleDeg < 198) {
    phaseName = 'Full Moon';
    counsel = 'Peak illumination, gratitude, clear seeing, and releasing what has ripened.';
  } else if (phaseAngleDeg < 258) {
    phaseName = 'Waning Gibbous';
    counsel = 'Sharing counsel, expressing thanks, and distilling lessons earned.';
  } else if (phaseAngleDeg < 282) {
    phaseName = 'Last Quarter';
    counsel = 'Discernment, clearing stagnant weight, and honoring clean endings.';
  } else {
    phaseName = 'Waning Crescent';
    counsel = 'Rest, dreamwork, purification, and listening before the dark seed.';
  }

  return {
    phaseAngleDeg,
    illuminationPct,
    moonAgeDays,
    phaseName,
    isWaxing,
    counsel,
  };
}

export interface PlanetaryHourSlot {
  index: number;
  period: 'Day' | 'Night';
  hourNumber: number;
  ruler: PlanetName;
  symbol: string;
  element: ClassicalElement;
  focus: string;
  startUtcMs: number;
  endUtcMs: number;
  isActive: boolean;
}

function dayOfYear(year: number, monthIdx: number, day: number): number {
  const start = Date.UTC(year, 0, 0);
  const now = Date.UTC(year, monthIdx, day);
  return Math.floor((now - start) / 86400000);
}

function computeSolarDayBoundsUtc(
  localYear: number,
  localMonthIdx: number,
  localDay: number,
  location: ObservatoryLocation
): { sunriseUtcMs: number; sunsetUtcMs: number } {
  const refUtcMs =
    Date.UTC(localYear, localMonthIdx, localDay, 12, 0, 0) -
    location.utcOffsetMinutes * 60000;
  const jd = toJulianDay(new Date(refUtcMs));
  const sunLon = getSolarLongitudeDeg(jd);
  const obliq = 23.4393 - 0.0000004 * (jd - 2451545.0);
  const declinationRad = Math.asin(
    Math.sin(obliq * DEG2RAD) * Math.sin(sunLon * DEG2RAD)
  );
  const latRad = location.latitude * DEG2RAD;
  const zenithRad = 90.833 * DEG2RAD;

  const cosH =
    (Math.cos(zenithRad) - Math.sin(latRad) * Math.sin(declinationRad)) /
    (Math.cos(latRad) * Math.cos(declinationRad));
  const clampedCosH = Math.max(-0.98, Math.min(0.98, cosH));
  const halfDayHours = (Math.acos(clampedCosH) * RAD2DEG) / 15;

  const b = (2 * Math.PI * (dayOfYear(localYear, localMonthIdx, localDay) - 81)) / 364;
  const eotMinutes =
    9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);

  const solarNoonUtcMinutes = 720 - 4 * location.longitude - eotMinutes;
  const baseUtcMidnightMs = Date.UTC(localYear, localMonthIdx, localDay, 0, 0, 0);

  return {
    sunriseUtcMs: baseUtcMidnightMs + (solarNoonUtcMinutes - halfDayHours * 60) * 60000,
    sunsetUtcMs: baseUtcMidnightMs + (solarNoonUtcMinutes + halfDayHours * 60) * 60000,
  };
}

export interface EphemerisSnapshot {
  timestampIso: string;
  location: ObservatoryLocation;
  localDateLabel: string;
  localTimeLabel: string;
  sun: ZodiacPosition;
  moon: ZodiacPosition;
  aspect: AspectInfo | null;
  lunarPhase: LunarPhaseInfo;
  planetaryDayRuler: PlanetName;
  activeHour: PlanetaryHourSlot;
  sunriseUtcMs: number;
  sunsetUtcMs: number;
  hours: PlanetaryHourSlot[];
  enochSummary: string;
}

export function formatLocalTime(utcMs: number, utcOffsetMinutes: number): string {
  const shifted = new Date(utcMs + utcOffsetMinutes * 60000);
  return `${String(shifted.getUTCHours()).padStart(2, '0')}:${String(
    shifted.getUTCMinutes()
  ).padStart(2, '0')}`;
}

export function formatLocalDate(utcMs: number, utcOffsetMinutes: number): string {
  const shifted = new Date(utcMs + utcOffsetMinutes * 60000);
  return `${shifted.getUTCFullYear()}-${String(shifted.getUTCMonth() + 1).padStart(
    2,
    '0'
  )}-${String(shifted.getUTCDate()).padStart(2, '0')}`;
}

export function computeEphemeris(
  date: Date,
  location: ObservatoryLocation = OBSERVATORY_LOCATIONS[0]
): EphemerisSnapshot {
  const nowUtcMs = date.getTime();
  const shiftedNow = new Date(nowUtcMs + location.utcOffsetMinutes * 60000);
  const localY = shiftedNow.getUTCFullYear();
  const localM = shiftedNow.getUTCMonth();
  const localD = shiftedNow.getUTCDate();

  const todayBounds = computeSolarDayBoundsUtc(localY, localM, localD, location);

  let planetaryBaseMs = nowUtcMs;
  let dayStartBounds = todayBounds;
  let nextDayBounds = computeSolarDayBoundsUtc(localY, localM, localD + 1, location);

  if (nowUtcMs < todayBounds.sunriseUtcMs) {
    const prevShifted = new Date(Date.UTC(localY, localM, localD - 1, 12, 0, 0));
    dayStartBounds = computeSolarDayBoundsUtc(
      prevShifted.getUTCFullYear(),
      prevShifted.getUTCMonth(),
      prevShifted.getUTCDate(),
      location
    );
    nextDayBounds = todayBounds;
    planetaryBaseMs = Date.UTC(localY, localM, localD - 1, 12, 0, 0);
  } else {
    planetaryBaseMs = Date.UTC(localY, localM, localD, 12, 0, 0);
  }

  const planetaryWeekday = new Date(planetaryBaseMs).getUTCDay();
  const planetaryDayRuler = DAY_RULERS[planetaryWeekday];
  const dayRulerStartIdx = CHALDEAN_ORDER.indexOf(planetaryDayRuler);

  const dayHourMs = (dayStartBounds.sunsetUtcMs - dayStartBounds.sunriseUtcMs) / 12;
  const nightHourMs = (nextDayBounds.sunriseUtcMs - dayStartBounds.sunsetUtcMs) / 12;

  const hours: PlanetaryHourSlot[] = [];
  for (let i = 0; i < 24; i++) {
    const isDay = i < 12;
    const startUtcMs = isDay
      ? dayStartBounds.sunriseUtcMs + i * dayHourMs
      : dayStartBounds.sunsetUtcMs + (i - 12) * nightHourMs;
    const endUtcMs = startUtcMs + (isDay ? dayHourMs : nightHourMs);
    const ruler = CHALDEAN_ORDER[(dayRulerStartIdx + i) % 7];
    const corr = PLANET_CORRESPONDENCES[ruler];

    hours.push({
      index: i,
      period: isDay ? 'Day' : 'Night',
      hourNumber: isDay ? i + 1 : i - 11,
      ruler,
      symbol: corr.symbol,
      element: corr.element,
      focus: corr.focus,
      startUtcMs,
      endUtcMs,
      isActive: nowUtcMs >= startUtcMs && nowUtcMs < endUtcMs,
    });
  }

  const activeHour = hours.find((h) => h.isActive) ?? hours[0];
  if (!hours.some((h) => h.isActive)) {
    activeHour.isActive = true;
  }

  const jd = toJulianDay(date);
  const sun = getZodiacPosition(getSolarLongitudeDeg(jd));
  const moon = getZodiacPosition(getLunarLongitudeDeg(jd));
  const aspect = getSolarLunarAspect(sun.longitude, moon.longitude);
  const lunarPhase = getLunarPhaseInfo(sun.longitude, moon.longitude);

  const enochSummary = `Portal ${sun.enochGate} of 6 (${sun.sign}, Decan ${sun.decan}) · Moon ${lunarPhase.phaseName} (${lunarPhase.illuminationPct.toFixed(1)}% illuminated, Day ${lunarPhase.moonAgeDays}).`;

  return {
    timestampIso: date.toISOString(),
    location,
    localDateLabel: formatLocalDate(nowUtcMs, location.utcOffsetMinutes),
    localTimeLabel: formatLocalTime(nowUtcMs, location.utcOffsetMinutes),
    sun,
    moon,
    aspect,
    lunarPhase,
    planetaryDayRuler,
    activeHour,
    sunriseUtcMs: dayStartBounds.sunriseUtcMs,
    sunsetUtcMs: dayStartBounds.sunsetUtcMs,
    hours,
    enochSummary,
  };
}

// ============================================================================
// Natal Spiritual Resonance (Silent Veil Synergy)
// ============================================================================

export interface NatalImprint {
  givenName: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:MM optional
  birthPlace: string;
}

export function computeElementalBalance(
  ephemeris: EphemerisSnapshot,
  natalSun?: ZodiacPosition | null,
  natalMoon?: ZodiacPosition | null
): Record<ClassicalElement, number> {
  const counts: Record<ClassicalElement, number> = {
    Fire: 38,
    Water: 38,
    Air: 38,
    Earth: 38,
    Aether: 50,
  };

  counts[ephemeris.sun.element] += 26;
  counts[ephemeris.moon.element] += 22;
  counts[ephemeris.activeHour.element] += 16;
  counts[PLANET_CORRESPONDENCES[ephemeris.planetaryDayRuler].element] += 10;

  if (natalSun) counts[natalSun.element] += 18;
  if (natalMoon) counts[natalMoon.element] += 14;

  const clamp = (v: number) => Math.max(20, Math.min(100, Math.round(v)));
  const fire = clamp(counts.Fire);
  const water = clamp(counts.Water);
  const air = clamp(counts.Air);
  const earth = clamp(counts.Earth);
  const aether = clamp((fire + water + air + earth) / 4 + 8);

  return { Fire: fire, Water: water, Air: air, Earth: earth, Aether: aether };
}

export function computeNatalSnapshot(imprint: NatalImprint): {
  sun: ZodiacPosition | null;
  moon: ZodiacPosition | null;
  lifePath: number;
  expression: number;
} {
  let sun: ZodiacPosition | null = null;
  let moon: ZodiacPosition | null = null;
  let lifePath = 0;

  const parts = imprint.birthDate.split('-').map((n) => Number.parseInt(n, 10));
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    const [y, m, d] = parts;
    const [hh, mm] = (imprint.birthTime || '12:00').split(':').map((n) => Number.parseInt(n, 10));
    const date = new Date(
      Date.UTC(y, m - 1, d, Number.isFinite(hh) ? hh : 12, Number.isFinite(mm) ? mm : 0)
    );
    const jd = toJulianDay(date);
    sun = getZodiacPosition(getSolarLongitudeDeg(jd));
    moon = getZodiacPosition(getLunarLongitudeDeg(jd));
    lifePath = reduceNumber(reduceNumber(m, true) + reduceNumber(d, true) + reduceNumber(y, true), true);
  }

  const num = calculateNumerologyProfile(imprint.givenName, imprint.birthDate, new Date().getFullYear(), 'pythagorean');
  return {
    sun,
    moon,
    lifePath,
    expression: num.expression,
  };
}

// ============================================================================
// Numerology & Gematria Engine (Pythagorean, Chaldean & Classical Equivalences)
// ============================================================================

const PYTHAGOREAN_MAP: Record<string, number> = {
  A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, I: 9,
  J: 1, K: 2, L: 3, M: 4, N: 5, O: 6, P: 7, Q: 8, R: 9,
  S: 1, T: 2, U: 3, V: 4, W: 5, X: 6, Y: 7, Z: 8,
};

const CHALDEAN_MAP: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

// Traditional Greek/Latin isopsephy-inspired scholarly correspondence table
const GEMATRIA_MAP: Record<string, number> = {
  A: 1, B: 2, G: 3, D: 4, E: 5, V: 6, Z: 7, H: 8, T: 9,
  I: 10, J: 10, K: 20, L: 30, M: 40, N: 50, S: 60, O: 70, P: 80, X: 90,
  Q: 100, R: 200, C: 300, F: 400, U: 400, W: 400, Y: 400,
};

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

export const NUMEROLOGY_ARCHETYPES: Record<number, { title: string; summary: string; offering: string }> = {
  1: {
    title: 'The First Flame',
    summary: 'Origin, sovereign breath, and the courage to kindle the first lamp.',
    offering: 'Gold candle, frankincense, sun-warmed hours.',
  },
  2: {
    title: 'The Silver Mirror',
    summary: 'Stillness, receptivity, quiet pairing, and inner attunement.',
    offering: 'White or pearl candle, moonstone, dusk reflection.',
  },
  3: {
    title: 'The Living Song',
    summary: 'Expression, joy, rhythm, and creative synthesis across realms.',
    offering: 'Yellow candle, citrine, sweet orange or cinnamon.',
  },
  4: {
    title: 'The Cornerstone',
    summary: 'Endurance, sacred geometry, ancestral roots, and steadfast form.',
    offering: 'Deep green or indigo candle, cedar, smoky quartz.',
  },
  5: {
    title: 'The Crossroads',
    summary: 'Movement, curiosity, threshold crossing, and swift transformation.',
    offering: 'Sky-blue or yellow candle, mint, Mercury hour.',
  },
  6: {
    title: 'The Hearthkeeper',
    summary: 'Harmony, devotion, stewardship, beauty, and tender protection.',
    offering: 'Rose or emerald candle, rose quartz, copper vessel.',
  },
  7: {
    title: 'The Lantern',
    summary: 'Contemplation, hidden scripture, solitude, and unclouded discernment.',
    offering: 'Violet or deep indigo candle, amethyst, myrrh.',
  },
  8: {
    title: 'The Scales',
    summary: 'Balance between heaven and earth, dignified stewardship, and karmic order.',
    offering: 'Deep gold or black candle, pyrite, bay leaf.',
  },
  9: {
    title: 'The Full Circle',
    summary: 'Completion, mercy, remembrance, and returning wisdom to the whole.',
    offering: 'Deep purple or white candle, selenite, sandalwood.',
  },
  11: {
    title: 'Master Illuminator (11)',
    summary: 'A twin pillar carrying luminous intuition between dream and waking form.',
    offering: 'Silver-white taper, labradorite, quiet twilight vigil.',
  },
  22: {
    title: 'Master Mason (22)',
    summary: 'Capable of anchoring vast sacred vision into lasting sanctuary and vessel.',
    offering: 'Deep green and gold candles, obsidian, cedarwood resin.',
  },
  33: {
    title: 'Master Guide (33)',
    summary: 'Compassionate mastery woven through teaching, song, and quiet presence.',
    offering: 'Pure white and rose candles, clear quartz, frankincense.',
  },
};

export function reduceNumber(value: number, preserveMasters = true): number {
  let current = Math.abs(Math.trunc(value));
  while (current > 9) {
    if (preserveMasters && (current === 11 || current === 22 || current === 33)) {
      return current;
    }
    let sum = 0;
    while (current > 0) {
      sum += current % 10;
      current = Math.floor(current / 10);
    }
    current = sum;
  }
  return current;
}

export interface LetterBreakdown {
  char: string;
  value: number;
  gematriaValue: number;
  isVowel: boolean;
}

export interface NumerologyProfile {
  name: string;
  birthDate: string;
  targetYear: number;
  method: NumerologyMethod;
  compoundTotal: number;
  gematriaTotal: number;
  expression: number;
  soulUrge: number;
  personality: number;
  lifePath: number;
  personalYear: number;
  breakdown: LetterBreakdown[];
}

export function calculateNumerologyProfile(
  name: string,
  birthDate: string,
  targetYear: number,
  method: NumerologyMethod = 'pythagorean'
): NumerologyProfile {
  const map = method === 'pythagorean' ? PYTHAGOREAN_MAP : CHALDEAN_MAP;
  const cleaned = name.toUpperCase();
  const breakdown: LetterBreakdown[] = [];

  let total = 0;
  let gematriaTotal = 0;
  let vowelTotal = 0;
  let consonantTotal = 0;

  for (const char of cleaned) {
    const val = map[char];
    if (val !== undefined) {
      const isVowel = VOWELS.has(char);
      const gem = GEMATRIA_MAP[char] ?? val;
      breakdown.push({ char, value: val, gematriaValue: gem, isVowel });
      total += val;
      gematriaTotal += gem;
      if (isVowel) vowelTotal += val;
      else consonantTotal += val;
    }
  }

  let lifePath = 0;
  let personalYear = 0;
  const parts = birthDate.split('-').map((p) => Number.parseInt(p, 10));
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    const [year, month, day] = parts;
    const mReduced = reduceNumber(month, true);
    const dReduced = reduceNumber(day, true);
    const yReduced = reduceNumber(year, true);
    lifePath = reduceNumber(mReduced + dReduced + yReduced, true);
    personalYear = reduceNumber(mReduced + dReduced + reduceNumber(targetYear, true), true);
  }

  return {
    name: name.trim(),
    birthDate,
    targetYear,
    method,
    compoundTotal: total,
    gematriaTotal,
    expression: reduceNumber(total, true),
    soulUrge: reduceNumber(vowelTotal, true),
    personality: reduceNumber(consonantTotal, true),
    lifePath,
    personalYear,
    breakdown,
  };
}

// ============================================================================
// Spoken Voice Summary (strictly under 3 sentences, plain speech)
// ============================================================================

export function extractVoiceSummary(markdown: string, maxSentences = 3): string {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^#{1,6}\s+.*$/gm, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_~>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!plain) return '';

  const parts = plain.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [plain];
  let result = parts
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .slice(0, maxSentences)
    .join(' ');

  if (result.length > 420) {
    result = result.slice(0, 417).replace(/\s+\S*$/, '') + '...';
  }
  return result;
}
