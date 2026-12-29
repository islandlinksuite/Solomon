import React, { useMemo } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  computeElementalBalance,
  formatLocalDate,
  formatLocalTime,
  OBSERVATORY_LOCATIONS,
  PLANET_CORRESPONDENCES,
  type EphemerisSnapshot,
  type ObservatoryLocation,
  type ZodiacPosition,
} from '../lib/solomonMath';
import { ArmillaryDial } from './ArmillaryDial';
import { ElementalRadar } from './ElementalRadar';

interface EphemeryViewProps {
  ephemeris: EphemerisSnapshot;
  selectedDate: Date;
  selectedLocation: ObservatoryLocation;
  natalSun?: ZodiacPosition | null;
  natalMoon?: ZodiacPosition | null;
  onChangeDate: (date: Date) => void;
  onChangeLocation: (location: ObservatoryLocation) => void;
  onResetNow: () => void;
  onConsult: (prompt: string) => void;
}

export function EphemeryView({
  ephemeris,
  selectedDate,
  selectedLocation,
  natalSun,
  natalMoon,
  onChangeDate,
  onChangeLocation,
  onResetNow,
  onConsult,
}: EphemeryViewProps) {
  const dateInputVal = formatLocalDate(selectedDate.getTime(), selectedLocation.utcOffsetMinutes);
  const timeInputVal = formatLocalTime(selectedDate.getTime(), selectedLocation.utcOffsetMinutes);

  const elements = useMemo(
    () => computeElementalBalance(ephemeris, natalSun, natalMoon),
    [ephemeris, natalSun, natalMoon]
  );

  const handleDateTimeChange = (nextDateStr: string, nextTimeStr: string) => {
    const [y, m, d] = nextDateStr.split('-').map((n) => Number.parseInt(n, 10));
    const [hh, mm] = nextTimeStr.split(':').map((n) => Number.parseInt(n, 10));
    if ([y, m, d, hh, mm].some((v) => !Number.isFinite(v))) return;
    const utcMs =
      Date.UTC(y, m - 1, d, hh, mm, 0) - selectedLocation.utcOffsetMinutes * 60000;
    onChangeDate(new Date(utcMs));
  };

  const dayRulerCorr = PLANET_CORRESPONDENCES[ephemeris.planetaryDayRuler];

  const handleConsultMoment = () => {
    onConsult(
      `Read the celestial weather for ${ephemeris.localDateLabel} at ${ephemeris.localTimeLabel} above ${selectedLocation.name}: Day of ${ephemeris.planetaryDayRuler}, ${ephemeris.activeHour.period} Hour ${ephemeris.activeHour.hourNumber} of ${ephemeris.activeHour.ruler}, Sun at ${ephemeris.sun.degreeInSign.toFixed(1)}° ${ephemeris.sun.sign} (Decan ${ephemeris.sun.decan}, 1 Enoch Solar Portal ${ephemeris.sun.enochGate}), Moon ${ephemeris.lunarPhase.phaseName} in ${ephemeris.moon.sign}${ephemeris.aspect ? `, forming a ${ephemeris.aspect.name}` : ''}. Offer grounded spiritual reflection, candle color, and herbal correspondence.`
    );
  };

  return (
    <div className="mx-auto max-w-[1280px] space-y-8 px-5 py-8 md:px-8">
      <div className="flex flex-col gap-6 border-b hairline pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs text-[#A9ACB2]">
            Celestial Timing · Planetary Hours · Book of the Luminaries (1 Enoch)
          </p>
          <h1 className="font-display-serif text-3xl font-semibold tracking-tight text-[#EAE5D9] md:text-4xl">
            The Turning Heavens
          </h1>
          <p className="max-w-2xl text-sm text-[#A9ACB2]">
            Contemplate the living horizon—planetary hours, solar decans, lunar illumination, and
            major aspects offered as timeless symbolic reflection.
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-2.5 lg:flex-nowrap shrink-0">
          <label className="flex flex-col gap-1 text-xs text-[#A9ACB2]">
            <span>Horizon</span>
            <select
              value={selectedLocation.id}
              onChange={(e) => {
                const found = OBSERVATORY_LOCATIONS.find((l) => l.id === e.target.value);
                if (found) onChangeLocation(found);
              }}
              className="h-10 max-w-[275px] rounded-md border hairline bg-[#16191F] px-3 pr-7 text-sm text-[#EAE5D9] focus-visible:border-[#C8A054] focus-visible:outline-none"
            >
              {OBSERVATORY_LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs text-[#A9ACB2]">
            <span>Date</span>
            <input
              type="date"
              value={dateInputVal}
              onChange={(e) => handleDateTimeChange(e.target.value, timeInputVal)}
              className="h-10 rounded-md border hairline bg-[#16191F] px-3 font-mono text-sm text-[#EAE5D9] tabular-nums focus-visible:border-[#C8A054] focus-visible:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs text-[#A9ACB2]">
            <span>Local Hour</span>
            <input
              type="time"
              value={timeInputVal}
              onChange={(e) => handleDateTimeChange(dateInputVal, e.target.value)}
              className="h-10 rounded-md border hairline bg-[#16191F] px-3 font-mono text-sm text-[#EAE5D9] tabular-nums focus-visible:border-[#C8A054] focus-visible:outline-none"
            />
          </label>

          <button
            type="button"
            onClick={onResetNow}
            className="inline-flex h-10 items-center gap-1.5 rounded-md border hairline bg-[#16191F] px-3.5 text-sm text-[#EAE5D9] transition-colors hover:bg-[#1C2028] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Present Hour</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="flex flex-col items-center justify-between gap-6 rounded-xl border hairline bg-[#16191F] p-6">
          <ArmillaryDial ephemeris={ephemeris} size={280} />
          <div className="w-full space-y-3 border-t hairline pt-4 text-center">
            <p className="text-xs text-[#A9ACB2]">
              {selectedLocation.name} · {selectedLocation.tzLabel}
            </p>
            <p className="font-mono text-sm text-[#EAE5D9] tabular-nums">
              Dawn {formatLocalTime(ephemeris.sunriseUtcMs, selectedLocation.utcOffsetMinutes)}
              <span className="mx-2 text-[#8B9099]">·</span>
              Dusk {formatLocalTime(ephemeris.sunsetUtcMs, selectedLocation.utcOffsetMinutes)}
            </p>
            <div className="border-t hairline pt-4">
              <p className="mb-1 text-xs text-[#A9ACB2]">Current Elemental Resonance</p>
              <ElementalRadar elements={elements} size={220} />
            </div>
            <button
              type="button"
              onClick={handleConsultMoment}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#C8A054] px-4 py-2.5 text-sm font-medium text-[#0F1114] transition-colors hover:bg-[#D8B26A] whitespace-nowrap"
            >
              <span>Ask Solomon About This Hour</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border hairline bg-[#EAE5D9]/10 sm:grid-cols-2">
            <div className="bg-[#16191F] p-5">
              <p className="text-xs text-[#A9ACB2]">Planetary Day &amp; Active Hour</p>
              <p className="mt-2 font-display-serif text-2xl font-semibold text-[#EAE5D9]">
                <span className="mr-1.5 font-serif text-[#C8A054]">{dayRulerCorr.symbol}</span>
                Day of {ephemeris.planetaryDayRuler}
              </p>
              <p className="mt-1 font-mono text-sm text-[#C8A054] tabular-nums">
                {ephemeris.activeHour.symbol} {ephemeris.activeHour.period} Hour {ephemeris.activeHour.hourNumber} · {ephemeris.activeHour.ruler}
              </p>
              <p className="mt-2 text-xs text-[#A9ACB2]">{ephemeris.activeHour.focus}</p>
            </div>

            <div className="bg-[#16191F] p-5">
              <p className="text-xs text-[#A9ACB2]">Solar Sign, Decan &amp; Aspect</p>
              <p className="mt-2 font-display-serif text-2xl font-semibold text-[#EAE5D9]">
                <span className="mr-1.5 font-serif text-[#C8A054]">{ephemeris.sun.symbol}</span>
                {ephemeris.sun.sign}
              </p>
              <p className="mt-1 font-mono text-sm text-[#C8A054] tabular-nums">
                {ephemeris.sun.degreeInSign.toFixed(1)}° · Decan {ephemeris.sun.decan} · {ephemeris.sun.element}
              </p>
              <p className="mt-2 text-xs text-[#A9ACB2]">
                {ephemeris.aspect
                  ? `Sun–Moon ${ephemeris.aspect.name} (${ephemeris.aspect.angle}°, orb ${ephemeris.aspect.orb}°): ${ephemeris.aspect.quality}`
                  : 'Sun and Moon move between major aspect angles—quiet space for reflection.'}
              </p>
            </div>

            <div className="bg-[#16191F] p-5">
              <p className="text-xs text-[#A9ACB2]">Lunar Tide &amp; Illumination</p>
              <p className="mt-2 font-display-serif text-2xl font-semibold text-[#EAE5D9]">
                {ephemeris.lunarPhase.phaseName}
              </p>
              <p className="mt-1 font-mono text-sm text-[#C8A054] tabular-nums">
                {ephemeris.lunarPhase.illuminationPct.toFixed(1)}% lit · Day {ephemeris.lunarPhase.moonAgeDays} · Moon in{' '}
                <span className="font-serif">{ephemeris.moon.symbol}</span> {ephemeris.moon.sign}
              </p>
              <p className="mt-2 text-xs text-[#A9ACB2]">{ephemeris.lunarPhase.counsel}</p>
            </div>

            <div className="bg-[#16191F] p-5">
              <p className="text-xs text-[#A9ACB2]">Book of the Luminaries (1 Enoch)</p>
              <p className="mt-2 font-display-serif text-2xl font-semibold text-[#EAE5D9]">
                Solar Portal {ephemeris.sun.enochGate} of 6
              </p>
              <p className="mt-1 font-mono text-sm text-[#C8A054] tabular-nums">
                {ephemeris.lunarPhase.isWaxing ? 'Waxing light · Invite & nurture' : 'Waning light · Distill & release'}
              </p>
              <p className="mt-2 text-xs text-[#A9ACB2]">
                Paired candle &amp; hue: {dayRulerCorr.color} · {dayRulerCorr.metal}
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border hairline bg-[#16191F]">
            <div className="flex items-center justify-between border-b hairline px-5 py-3.5">
              <h2 className="font-display-serif text-xl font-semibold text-[#EAE5D9]">
                Twenty-Four Planetary Hours
              </h2>
              <span className="font-mono text-xs text-[#A9ACB2] tabular-nums">
                {selectedLocation.tzLabel}
              </span>
            </div>
            <div className="max-h-[420px] overflow-auto">
              <table className="w-full text-left text-sm">
                <thead className="sticky top-0 bg-[#1C2028] text-xs text-[#A9ACB2]">
                  <tr>
                    <th className="px-5 py-2.5 font-medium">Hour</th>
                    <th className="px-4 py-2.5 font-medium">Window</th>
                    <th className="px-4 py-2.5 font-medium">Ruler</th>
                    <th className="hidden px-4 py-2.5 font-medium sm:table-cell">Element</th>
                    <th className="hidden px-5 py-2.5 font-medium md:table-cell">Contemplative Focus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE5D9]/8">
                  {ephemeris.hours.map((slot) => (
                    <tr
                      key={slot.index}
                      className={`transition-colors ${
                        slot.isActive
                          ? 'bg-[#C8A054]/12 text-[#EAE5D9]'
                          : 'text-[#A9ACB2] hover:bg-[#1C2028]/60'
                      }`}
                    >
                      <td className="px-5 py-2.5 font-mono text-xs tabular-nums">
                        {slot.period} {String(slot.hourNumber).padStart(2, '0')}
                        {slot.isActive ? ' · Now' : ''}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs tabular-nums whitespace-nowrap">
                        {formatLocalTime(slot.startUtcMs, selectedLocation.utcOffsetMinutes)}–
                        {formatLocalTime(slot.endUtcMs, selectedLocation.utcOffsetMinutes)}
                      </td>
                      <td className="px-4 py-2.5 text-sm font-medium text-[#EAE5D9] whitespace-nowrap">
                        <span className="mr-1.5 font-serif text-[#C8A054]">{slot.symbol}</span>
                        {slot.ruler}
                      </td>
                      <td className="hidden px-4 py-2.5 text-xs sm:table-cell">{slot.element}</td>
                      <td className="hidden px-5 py-2.5 text-xs md:table-cell">{slot.focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
