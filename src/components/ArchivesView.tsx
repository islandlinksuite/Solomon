import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ARCHIVE_ENTRIES, type ArchiveTradition } from '../data/archivesData';
import { ELEMENT_CORRESPONDENCES_TABLE } from '../lib/sacredLore';

interface ArchivesViewProps {
  onConsult: (prompt: string) => void;
}

const FILTERS: Array<'All' | ArchiveTradition> = [
  'All',
  'Hermetic & Alchemy',
  'Ancient Texts',
  'Global Lineages',
  'Elements & Craft',
];

export function ArchivesView({ onConsult }: ArchivesViewProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ArchiveTradition>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHIVE_ENTRIES.filter((entry) => {
      if (activeFilter !== 'All' && entry.tradition !== activeFilter) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.points.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [activeFilter, query]);

  return (
    <div className="mx-auto max-w-[1280px] space-y-8 px-5 py-8 md:px-8">
      <div className="flex flex-col gap-5 border-b hairline pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs text-[#A9ACB2]">
            Hermeticism · 1 Enoch · Jyotish · Taoism · Sufism · Afro-Caribbean &amp; Indigenous Wisdom
          </p>
          <h1 className="font-display-serif text-3xl font-semibold tracking-tight text-[#EAE5D9] md:text-4xl">
            The Living Archive
          </h1>
          <p className="max-w-2xl text-sm text-[#A9ACB2]">
            Scrolls, primary-text frameworks, and global correspondences gathered with scholarly
            respect for provenance and cultural lineage.
          </p>
        </div>

        <label className="relative flex w-full items-center lg:w-72">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#8B9099]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the archive..."
            aria-label="Search the archive"
            className="h-10 w-full rounded-md border hairline bg-[#16191F] pl-9 pr-3 text-sm text-[#EAE5D9] placeholder:text-[#8B9099] focus-visible:border-[#C8A054] focus-visible:outline-none"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border hairline bg-[#16191F] p-1"
          role="group"
          aria-label="Filter archive by lineage"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeFilter === filter
                  ? 'bg-[#C8A054] text-[#0F1114]'
                  : 'text-[#A9ACB2] hover:text-[#EAE5D9]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-[#A9ACB2] tabular-nums">
          {filtered.length} scroll{filtered.length === 1 ? '' : 's'}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border hairline bg-[#16191F] px-6 py-12 text-center text-sm text-[#A9ACB2]">
          No scrolls matched &ldquo;{query}&rdquo;. Clear the search or choose another lineage.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              className="flex flex-col justify-between gap-5 rounded-xl border hairline bg-[#16191F] p-6"
            >
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-[#A9ACB2]">
                    {entry.tradition}
                    <span aria-hidden="true" className="mx-1.5 text-[#8B9099]">·</span>
                    {entry.subtitle}
                  </p>
                  <h2 className="mt-1.5 font-display-serif text-2xl font-semibold text-[#EAE5D9]">
                    {entry.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A9ACB2]">{entry.summary}</p>
                </div>

                <ul className="ml-4 list-disc space-y-1.5 text-sm text-[#EAE5D9]/85 marker:text-[#C8A054]">
                  {entry.points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t hairline pt-4">
                <button
                  type="button"
                  onClick={() => onConsult(entry.promptSeed)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C8A054] transition-colors hover:text-[#D8B26A]"
                >
                  <span>Reflect in Sanctum</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Classical Elements Correspondence Table */}
      <section className="overflow-hidden rounded-xl border hairline bg-[#16191F]">
        <div className="border-b hairline px-5 py-3.5">
          <h2 className="font-display-serif text-xl font-semibold text-[#EAE5D9]">
            Classical Elements Correspondence Table
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#1C2028] text-[#A9ACB2]">
              <tr>
                <th className="px-5 py-2.5 font-medium">Element</th>
                <th className="px-4 py-2.5 font-medium">Direction</th>
                <th className="px-4 py-2.5 font-medium">Days</th>
                <th className="px-4 py-2.5 font-medium">Metals</th>
                <th className="px-4 py-2.5 font-medium">Stones &amp; Crystals</th>
                <th className="px-4 py-2.5 font-medium">Herbs</th>
                <th className="px-5 py-2.5 font-medium">Resin / Incense</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE5D9]/8 text-[#EAE5D9]/85">
              {ELEMENT_CORRESPONDENCES_TABLE.map((row) => (
                <tr key={row.element} className="hover:bg-[#1C2028]/60">
                  <td className="px-5 py-3 font-medium text-[#C8A054]">{row.element}</td>
                  <td className="px-4 py-3 text-[#A9ACB2]">{row.direction}</td>
                  <td className="px-4 py-3 text-[#A9ACB2]">{row.day}</td>
                  <td className="px-4 py-3">{row.metal}</td>
                  <td className="px-4 py-3">{row.stones}</td>
                  <td className="px-4 py-3">{row.herbs}</td>
                  <td className="px-5 py-3">{row.incense}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
