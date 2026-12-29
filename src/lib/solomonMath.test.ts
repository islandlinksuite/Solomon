import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateNumerologyProfile,
  computeElementalBalance,
  computeEphemeris,
  computeNatalSnapshot,
  extractVoiceSummary,
  getSolarLunarAspect,
  OBSERVATORY_LOCATIONS,
  reduceNumber,
} from './solomonMath';

test('reduceNumber preserves Master Numbers 11, 22, and 33', () => {
  assert.equal(reduceNumber(11), 11);
  assert.equal(reduceNumber(22), 22);
  assert.equal(reduceNumber(33), 33);
  assert.equal(reduceNumber(29), 11);
  assert.equal(reduceNumber(19), 1);
  assert.equal(reduceNumber(29, false), 2);
});

test('Pythagorean, Chaldean, and Gematria reductions compute cleanly', () => {
  const pyth = calculateNumerologyProfile('Solomon', '1990-05-14', 2026, 'pythagorean');
  assert.equal(pyth.compoundTotal, 31);
  assert.equal(pyth.expression, 4);
  assert.equal(pyth.soulUrge, 9);
  assert.equal(pyth.personality, 4);
  assert.ok(pyth.gematriaTotal > pyth.compoundTotal);

  const chald = calculateNumerologyProfile('Solomon', '1990-05-14', 2026, 'chaldean');
  assert.equal(chald.compoundTotal, 36);
  assert.equal(chald.expression, 9);
});

test('computeEphemeris calculates 24 contiguous planetary hours, aspects, and Enochian portal', () => {
  const sampleDate = new Date('2026-12-26T16:42:00.000Z');
  const snap = computeEphemeris(sampleDate, OBSERVATORY_LOCATIONS[0]);

  assert.equal(snap.hours.length, 24);
  assert.equal(snap.planetaryDayRuler, 'Saturn');
  assert.equal(snap.hours.filter((h) => h.isActive).length, 1);
  assert.ok(snap.lunarPhase.illuminationPct >= 0 && snap.lunarPhase.illuminationPct <= 100);
  assert.ok(snap.sun.enochGate >= 1 && snap.sun.enochGate <= 6);
  assert.equal(snap.sun.sign, 'Capricorn');
  assert.equal(snap.localTimeLabel, '12:42');

  for (let i = 0; i < 23; i++) {
    assert.ok(Math.abs(snap.hours[i].endUtcMs - snap.hours[i + 1].startUtcMs) < 1000);
  }
});

test('getSolarLunarAspect detects Conjunction, Square, Trine, and Opposition', () => {
  assert.equal(getSolarLunarAspect(10, 14)?.name, 'Conjunction');
  assert.equal(getSolarLunarAspect(0, 92)?.name, 'Square');
  assert.equal(getSolarLunarAspect(0, 121)?.name, 'Trine');
  assert.equal(getSolarLunarAspect(20, 198)?.name, 'Opposition');
  assert.equal(getSolarLunarAspect(0, 35), null);
});

test('computeNatalSnapshot and computeElementalBalance produce valid harmonic vectors', () => {
  const natal = computeNatalSnapshot({
    givenName: 'Amara',
    birthDate: '1994-11-08',
    birthTime: '06:30',
    birthPlace: 'Port of Spain',
  });
  assert.equal(natal.sun?.sign, 'Scorpio');
  assert.ok(natal.lifePath > 0);

  const eph = computeEphemeris(new Date('2026-12-26T16:42:00.000Z'), OBSERVATORY_LOCATIONS[0]);
  const balance = computeElementalBalance(eph, natal.sun, natal.moon);
  for (const el of ['Fire', 'Water', 'Air', 'Earth', 'Aether'] as const) {
    assert.ok(balance[el] >= 20 && balance[el] <= 100);
  }
});

test('extractVoiceSummary limits spoken openings to 3 sentences', () => {
  const raw = 'First wisdom sentence. Second grounded sentence. Third serene sentence. Fourth hidden sentence.';
  const voice = extractVoiceSummary(raw, 3);
  assert.ok(voice.includes('First wisdom sentence.'));
  assert.ok(voice.includes('Third serene sentence.'));
  assert.ok(!voice.includes('Fourth hidden sentence.'));
});
