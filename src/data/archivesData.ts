export type ArchiveTradition =
  | 'Hermetic & Alchemy'
  | 'Ancient Texts'
  | 'Global Lineages'
  | 'Elements & Craft';

export interface ArchiveEntry {
  id: string;
  tradition: ArchiveTradition;
  title: string;
  subtitle: string;
  summary: string;
  points: string[];
  promptSeed: string;
}

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: 'magnum-opus',
    tradition: 'Hermetic & Alchemy',
    title: 'The Four Stages of the Magnum Opus',
    subtitle: 'Western Alchemy · Inner Transformation',
    summary:
      'Classical alchemy describes spiritual refinement through four living colors—mirroring how sorrow, clearing, clarity, and wholeness unfold in human life.',
    points: [
      'Nigredo (Blackening): Honest stillness inside shadow, grief, or dissolution before false layers fall away.',
      'Albedo (Whitening): Purification, cooling wash of moonlit awareness, naming what truly matters.',
      'Citrinitas (Yellowing): Dawn illumination, waking discernment, first warm light of understanding.',
      'Rubedo (Reddening): Embodied wholeness, walking calmly with both root and flame united.',
    ],
    promptSeed:
      'Reflect with me on the four stages of the Magnum Opus—Nigredo, Albedo, Citrinitas, and Rubedo—and how they illuminate a quiet season of transition.',
  },
  {
    id: 'emerald-tablet',
    tradition: 'Hermetic & Alchemy',
    title: 'The Emerald Tablet & Hermetic Axioms',
    subtitle: 'Corpus Hermeticum · Correspondence',
    summary:
      'Attributed to Hermes Trismegistus, the axiom "As above, so below; as within, so without" teaches gentle attunement between celestial rhythm and inner steadiness.',
    points: [
      'Correspondence: Outer seasons mirror inner climates without forcing fatalism.',
      'Rhythm: Tides rise and recede; honoring rest sustains long vitality.',
      'Polarity: Contraries remain kin along a single shared measure.',
      'Mentalism: Quiet intention shapes how we meet each passing hour.',
    ],
    promptSeed:
      'Unfold the meaning of "As above, so below" from the Emerald Tablet in a way grounded in daily contemplative practice.',
  },
  {
    id: 'book-of-enoch',
    tradition: 'Ancient Texts',
    title: 'Book of the Luminaries (1 Enoch)',
    subtitle: 'Ancient Astronomical & Symbolic Archive',
    summary:
      'Describes six eastern and six western portals through which sun and moon move across the turning year—an ancient song of order, daylight, and seasonal humility.',
    points: [
      'Portal 1 (Sagittarius / Capricorn): Southernmost solstice arc; deep hearth, patience, ancestral memory.',
      'Portal 2 (Scorpio / Aquarius): Crossing between hidden waters and wide celestial air.',
      'Portal 3 (Libra / Pisces): Near-equinox measure; reconciliation, dream listening, balanced breath.',
      'Portal 4 (Aries / Virgo): Vernal awakening and autumn sorting; fresh vows and quiet harvest.',
      'Portal 5 (Taurus / Leo): Steady warmth, song, embodied devotion, and ripening craft.',
      'Portal 6 (Gemini / Cancer): Northernmost peak light; wide conversation, shelter, and care.',
    ],
    promptSeed:
      'Share the contemplative symbolism of the six solar portals in the Book of the Luminaries (1 Enoch) and how they meet the present solar season.',
  },
  {
    id: 'kabbalah-sepher',
    tradition: 'Ancient Texts',
    title: 'Sepher Yetzirah & Sacred Letters',
    subtitle: 'Kabbalah · Paths of Wisdom',
    summary:
      'The Book of Formation contemplates creation through three Mother letters (Air, Water, Fire), seven Double letters (planets and directions), and twelve Elemental signs.',
    points: [
      'Three Mothers: Aleph (Air), Mem (Water), Shin (Fire) balancing scale and breath.',
      'Seven Doubles: The classical seven wandering lights governing day, night, and quiet rhythm.',
      'Twelve Simples: The turning zodiacal belt weaving memory across the four winds.',
      'Hebrew & Greek Gematria: Contemplating numeric kinship across sacred words as reflective poetry.',
    ],
    promptSeed:
      'Introduce the three Mother letters and seven Double letters of the Sepher Yetzirah with calm scholarly clarity.',
  },
  {
    id: 'vedic-jyotish',
    tradition: 'Global Lineages',
    title: 'Vedic Jyotish & Subtle Centers',
    subtitle: 'South Asian Wisdom · Light & Timing',
    summary:
      'Jyotish—"the eye of light"—honors lunar mansions (nakshatras), planetary seasons (dashas), and balanced attention across the seven chakras.',
    points: [
      'Sidereal Horizon: Reads stars relative to the fixed constellations rather than the seasonal equinox.',
      'Nakshatras: Twenty-seven subtle lunar stations deepening nuance around feeling and memory.',
      'Chakra Symbolism: From grounding Muladhara warmth through heart compassion to quiet crown stillness.',
      'Discernment: Viewed respectfully as contemplative timing rather than rigid destiny.',
    ],
    promptSeed:
      'Compare how Hellenistic planetary hours and Vedic Jyotish lunar timing speak to one another with scholarly respect.',
  },
  {
    id: 'taoist-wuxing',
    tradition: 'Global Lineages',
    title: 'Wu Xing & Taoist Inner Balance',
    subtitle: 'East Asian Tradition · Five Phases',
    summary:
      'Wood, Fire, Earth, Metal, and Water move in generative and tempering circles—guiding breath, seasonal nourishment, and effortless poise.',
    points: [
      'Generative Cycle: Wood feeds Fire, Fire yields Earth ash, Earth bears Metal, Metal gathers Water, Water nourishes Wood.',
      'Tempering Cycle: Gentle restraint prevents any single phase from dominating the vessel.',
      'I Ching Mirror: Sixty-four hexagrams echo shifting constellations of timing and humility.',
    ],
    promptSeed:
      'Bridge the Western four Classical Elements with Taoist Five Phases (Wu Xing) in a gentle daily reflection.',
  },
  {
    id: 'sufi-mysticism',
    tradition: 'Global Lineages',
    title: 'Sufi Heart-Mirror & Sacred Poetry',
    subtitle: 'Mystical Islam · Remembrance',
    summary:
      'Poets and scholars from Rumi to Ibn Arabi describe polishing the mirror of the heart through remembrance (dhikr), stillness, and reverent wonder.',
    points: [
      'Adab: Gracious humility before the mystery of others and of the living earth.',
      'Polishing the Mirror: Clearing distraction so compassion shines without distortion.',
      'Sama & Breath: Rhythm, chant, and gentle silence restoring harmony to a weary spirit.',
    ],
    promptSeed:
      'Share a quiet reflection drawing on the Sufi metaphor of polishing the mirror of the heart alongside lunar stillness.',
  },
  {
    id: 'afro-caribbean',
    tradition: 'Global Lineages',
    title: 'African & Afro-Caribbean Lunar & Natural Wisdom',
    subtitle: 'Diaspora Lineages · Ancestral Reverence',
    summary:
      'Across Trinidad & Tobago and the wider Caribbean, planting cycles, rain songs, sea tides, bush teas, and ancestral remembrance live gently alongside everyday grace.',
    points: [
      'Ancestral Honor: Remembering elders with clean water, white candle light, gratitude, and quiet speech.',
      'Bush & Hearth Traditions: Fever grass, bay leaf, thyme, and soursop leaf treasured for soothing calm (never substituting medical care).',
      'Sea & Moon Tides: Honoring fishing, planting, and rest windows attuned to waxing and waning light.',
      'Cultural Respect: Spoken with reverence for provenance, living elders, and community stewardship.',
    ],
    promptSeed:
      'Speak respectfully about honoring ancestral remembrance and Caribbean lunar-seasonal awareness inside a calm modern sanctuary.',
  },
  {
    id: 'indigenous-cosmology',
    tradition: 'Global Lineages',
    title: 'Indigenous Cosmologies & Four Winds',
    subtitle: 'Living Earth · Seasonal Reciprocity',
    summary:
      'Across diverse First Peoples traditions worldwide, sky and soil speak as kin—calling for reciprocity, listening, and gratitude across every solstice and rain cycle.',
    points: [
      'Reciprocity: Receiving from land and water always begins with humble thanks.',
      'Circular Time: Seasons return as spirals of deepening memory rather than straight haste.',
      'Careful Attribution: Each nation holds distinct stories; never flatten living traditions into one voice.',
    ],
    promptSeed:
      'Offer a respectful reflection on how seasonal reciprocity and listening across the four directions inform quiet daily ritual.',
  },
  {
    id: 'elemental-correspondences',
    tradition: 'Elements & Craft',
    title: 'Classical Elements & Herbal Correspondences',
    subtitle: 'Earth, Water, Air, Fire & Aether',
    summary:
      'A compact treasury matching classical directions, stones, metals, resins, and aromatic botanicals for calm contemplative intention.',
    points: [
      'Fire (South): Frankincense, cinnamon, bay leaf, carnelian, gold — courage and luminous focus.',
      'Water (West): Myrrh, lavender, hibiscus, moonstone, silver — intuition, dreams, gentle grief.',
      'Air (East): Lemongrass, mint, benzoin, labradorite — study, honest speech, clear perspective.',
      'Earth (North): Vetiver, cedarwood, thyme, obsidian, lead — shelter, roots, steadiness.',
      'Aether (Center): Olibanum, selenite, pure white taper — quiet synthesis and grace.',
    ],
    promptSeed:
      'Suggest a simple, safe contemplative arrangement using classical elemental correspondences suited to the current lunar phase.',
  },
];
