export interface TarotCard {
  number: number;
  roman: string;
  name: string;
  correspondence: string;
  element: string;
  upright: string;
  reversed: string;
}

export const MAJOR_ARCANA: TarotCard[] = [
  { number: 0, roman: '0', name: 'The Fool', correspondence: 'Uranus · Aleph', element: 'Air', upright: 'Fresh threshold, open trust, sacred leap before certainty.', reversed: 'Hesitation, scattered attention, ignoring quiet grounding.' },
  { number: 1, roman: 'I', name: 'The Magician', correspondence: 'Mercury · Beth', element: 'Air', upright: 'Focused intention, aligned tools, clarity turning thought into form.', reversed: 'Misplaced energy, illusion, speaking before listening.' },
  { number: 2, roman: 'II', name: 'The High Priestess', correspondence: 'Moon · Gimel', element: 'Water', upright: 'Inner knowing, silence between worlds, dream memory.', reversed: 'Second-guessing intuition, restless noise obscuring stillness.' },
  { number: 3, roman: 'III', name: 'The Empress', correspondence: 'Venus · Daleth', element: 'Earth', upright: 'Abundance, fertile stillness, embodied care and warmth.', reversed: 'Over-giving, creative dryness, neglecting your own vessel.' },
  { number: 4, roman: 'IV', name: 'The Emperor', correspondence: 'Aries · Heh', element: 'Fire', upright: 'Steady boundary, protection, dignified order and stewardship.', reversed: 'Rigidity, forcing control where patience serves better.' },
  { number: 5, roman: 'V', name: 'The Hierophant', correspondence: 'Taurus · Vav', element: 'Earth', upright: 'Living lineage, sacred teaching, honoring wise counsel.', reversed: 'Empty dogma, questioning inherited frames to find living truth.' },
  { number: 6, roman: 'VI', name: 'The Lovers', correspondence: 'Gemini · Zayin', element: 'Air', upright: 'Heartfelt choice, union of opposites, fidelity to truth.', reversed: 'Inner division, postponing an honest covenant.' },
  { number: 7, roman: 'VII', name: 'The Chariot', correspondence: 'Cancer · Cheth', element: 'Water', upright: 'Composed resolve, holding twin currents with calm reins.', reversed: 'Pulling in opposite directions, impatience before alignment.' },
  { number: 8, roman: 'VIII', name: 'Strength', correspondence: 'Leo · Teth', element: 'Fire', upright: 'Gentle fortitude, calm breath steadying fierce emotion.', reversed: 'Self-doubt, mistaking force for quiet mastery.' },
  { number: 9, roman: 'IX', name: 'The Hermit', correspondence: 'Virgo · Yod', element: 'Earth', upright: 'Lantern in solitude, distillation, patient inward inquiry.', reversed: 'Isolation beyond reflection, avoiding shared light.' },
  { number: 10, roman: 'X', name: 'Wheel of Fortune', correspondence: 'Jupiter · Kaph', element: 'Fire', upright: 'Turning season, auspicious timing, grace in motion.', reversed: 'Clinging to a passing crest, resisting a needed turn.' },
  { number: 11, roman: 'XI', name: 'Justice', correspondence: 'Libra · Lamed', element: 'Air', upright: 'Clear scales, honest reckoning, balance earned through truth.', reversed: 'Uneven measure, avoiding quiet accountability.' },
  { number: 12, roman: 'XII', name: 'The Hanged Man', correspondence: 'Neptune · Mem', element: 'Water', upright: 'Sacred pause, seeing the room anew by yielding haste.', reversed: 'Restless delay, holding on past the lesson.' },
  { number: 13, roman: 'XIII', name: 'Death', correspondence: 'Scorpio · Nun', element: 'Water', upright: 'Clean shedding, compost for new growth, faithful release.', reversed: 'Lingering at a closed threshold, delaying renewal.' },
  { number: 14, roman: 'XIV', name: 'Temperance', correspondence: 'Sagittarius · Samekh', element: 'Fire', upright: 'Alchemical blending, measured pouring, serene middle path.', reversed: 'Excess, rushing the vessel before it settles.' },
  { number: 15, roman: 'XV', name: 'The Devil', correspondence: 'Capricorn · Ayin', element: 'Earth', upright: 'Seeing the shadow clasp plainly; reclaiming agency.', reversed: 'Loosening old bindings, stepping toward quiet freedom.' },
  { number: 16, roman: 'XVI', name: 'The Tower', correspondence: 'Mars · Peh', element: 'Fire', upright: 'Sudden clarity breaking hollow walls so true ground remains.', reversed: 'Bracing against an honest shift already underway.' },
  { number: 17, roman: 'XVII', name: 'The Star', correspondence: 'Aquarius · Tzaddi', element: 'Air', upright: 'Renewal after storm, calm hope, steady nocturnal light.', reversed: 'Dimmed trust, forgetting to rest by cool water.' },
  { number: 18, roman: 'XVIII', name: 'The Moon', correspondence: 'Pisces · Qoph', element: 'Water', upright: 'Dream tides, symbolic depth, walking softly through mist.', reversed: 'Fog parting slowly, discerning shadow from fact.' },
  { number: 19, roman: 'XIX', name: 'The Sun', correspondence: 'Sun · Resh', element: 'Fire', upright: 'Unclouded warmth, simplicity, joyful vitality and blessing.', reversed: 'Temporary shade, remembering light persists above cloud.' },
  { number: 20, roman: 'XX', name: 'Judgement', correspondence: 'Pluto · Shin', element: 'Fire', upright: 'Deep calling, reconciliation with the past, waking anew.', reversed: 'Ignoring the quiet summons, lingering in old regret.' },
  { number: 21, roman: 'XXI', name: 'The World', correspondence: 'Saturn · Tav', element: 'Earth', upright: 'Wholeness, harmonic completion, dance of the four elements.', reversed: 'One final loose thread asking for peaceful closure.' },
];

export interface IChingHexagram {
  number: number;
  name: string;
  trigrams: string;
  lines: [boolean, boolean, boolean, boolean, boolean, boolean]; // bottom to top, true = yang (solid)
  image: string;
  counsel: string;
}

export const CORE_HEXAGRAMS: IChingHexagram[] = [
  { number: 1, name: 'Qian — The Creative', trigrams: 'Heaven over Heaven', lines: [true, true, true, true, true, true], image: 'Six unbroken lines of celestial endurance.', counsel: 'Move with quiet perseverance and clear integrity; strength endures through humility.' },
  { number: 2, name: 'Kun — The Receptive', trigrams: 'Earth over Earth', lines: [false, false, false, false, false, false], image: 'Open soil welcoming rain and seed.', counsel: 'Listen before steering. Steadfast devotion and patience bear lasting fruit.' },
  { number: 3, name: 'Zhun — Difficulty at the Beginning', trigrams: 'Water over Thunder', lines: [true, false, false, false, true, false], image: 'A tender shoot piercing dense earth.', counsel: 'Tender beginnings ask for steady shelter and patient helpers, not haste.' },
  { number: 11, name: 'Tai — Peace', trigrams: 'Earth over Heaven', lines: [true, true, true, false, false, false], image: 'Heaven ascending into Earth in quiet converse.', counsel: 'Harmony rises naturally when inner sincerity meets grounded care.' },
  { number: 14, name: 'Da You — Great Possession', trigrams: 'Fire over Heaven', lines: [true, true, true, true, false, true], image: 'Bright sun shining high in a clear sky.', counsel: 'Hold abundance with generous restraint so its warmth endures.' },
  { number: 15, name: 'Qian — Modesty', trigrams: 'Earth over Mountain', lines: [false, false, true, false, false, false], image: 'A mountain resting humbly beneath open plain.', counsel: 'Quiet grace lowers peaks and lifts valleys, bringing gentle equilibrium.' },
  { number: 24, name: 'Fu — Return', trigrams: 'Earth over Thunder', lines: [true, false, false, false, false, false], image: 'One spark of spring stirring beneath winter frost.', counsel: 'Honor the first returning breath; protect small renewals before sharing them widely.' },
  { number: 29, name: 'Kan — The Abysmal Water', trigrams: 'Water over Water', lines: [false, true, false, false, true, false], image: 'Deep water flowing faithfully past every stone.', counsel: 'Keep the heart true inside deep currents; steadiness carries you through.' },
  { number: 30, name: 'Li — Clinging Fire', trigrams: 'Fire over Fire', lines: [true, false, true, true, false, true], image: 'Twin flames illuminating night without scorching.', counsel: 'Tend what nourishes your brightness; clarity deepens through stillness.' },
  { number: 42, name: 'Yi — Increase', trigrams: 'Wind over Thunder', lines: [true, false, false, false, true, true], image: 'Wind lending grace to thunder.', counsel: 'Give freely toward what is virtuous; sincere generosity multiplies.' },
  { number: 48, name: 'Jing — The Well', trigrams: 'Water over Wind', lines: [false, true, true, false, true, false], image: 'An ancient village well nourishing all who draw.', counsel: 'Tend your inner source cleanly; the rope must be sound to reach living water.' },
  { number: 63, name: 'Ji Ji — Already Crossing', trigrams: 'Water over Fire', lines: [true, false, true, false, true, false], image: 'Water tempered safely above fire.', counsel: 'When order arrives, watch the small embers quietly so balance remains.' },
];

export interface CandleCorrespondence {
  color: string;
  swatchHex: string;
  planet: string;
  element: string;
  intention: string;
  dressing: string;
  flameNote: string;
}

export const CANDLE_CORRESPONDENCES: CandleCorrespondence[] = [
  { color: 'White', swatchHex: '#EAE5D9', planet: 'Moon', element: 'Aether', intention: 'Purification, peace, blessing, clarity, ancestral honor.', dressing: 'Clear olive oil, frankincense, white sage or bay leaf.', flameNote: 'A tall, calm flame reflects settled focus; gentle flickering invites slow breath.' },
  { color: 'Gold', swatchHex: '#C8A054', planet: 'Sun', element: 'Fire', intention: 'Vitality, confidence, luminous wisdom, heartfelt gratitude.', dressing: 'Sweet almond oil, calendula petals, cinnamon pinch.', flameNote: 'Warm steady brightness signals aligned resolve and generosity.' },
  { color: 'Deep Indigo', swatchHex: '#3A4A6B', planet: 'Saturn', element: 'Water', intention: 'Dream insight, quiet contemplation, truth, protective stillness.', dressing: 'Lavender oil, mugwort or rosemary, amethyst nearby.', flameNote: 'Watch quiet wax pools closely for shapes offered as symbolic reflection.' },
  { color: 'Emerald Green', swatchHex: '#4E7C61', planet: 'Venus', element: 'Earth', intention: 'Renewal, heart healing, prosperity grounded in stewardship.', dressing: 'Bergamot or olive oil, basil, small bay leaf beside the dish.', flameNote: 'Even melting often reflects patient, steady nourishment.' },
  { color: 'Crimson', swatchHex: '#9A4340', planet: 'Mars', element: 'Fire', intention: 'Courage, boundary-holding, restoring warmth after fatigue.', dressing: 'Clove, dragon’s blood resin nearby, cedar chip.', flameNote: 'Crackling asks for calm grounding and checking for drafts first.' },
  { color: 'Rose', swatchHex: '#B67B84', planet: 'Venus', element: 'Water', intention: 'Self-compassion, reconciliation, gentle affection, harmony.', dressing: 'Rose oil, crushed rose petals kept clear of the wick.', flameNote: 'A soft amber halo encourages tenderness toward yourself and others.' },
  { color: 'Saffron Yellow', swatchHex: '#C99E46', planet: 'Mercury', element: 'Air', intention: 'Study, clear speech, dream recall, swift perspective.', dressing: 'Lemon oil, dried mint, citrine resting beside the holder.', flameNote: 'Lively dancing flame calls for calm breathing and unhurried focus.' },
  { color: 'Obsidian Black', swatchHex: '#25282E', planet: 'Saturn', element: 'Earth', intention: 'Grounding, absorbing heaviness, closing old cycles, shelter.', dressing: 'Frankincense or cedar oil, pinch of sea salt encircling the dish.', flameNote: 'Always trim wicks to 6 mm and never leave any lit candle unattended.' },
];

export const PALM_HAND_SHAPES = [
  {
    element: 'Earth Hand',
    shape: 'Square palm with shorter fingers',
    nature: 'Grounded, loyal, tactile, deeply connected to craft, soil, and steady rhythms.',
    keyFocus: 'Look to the firmness of Mount of Venus and depth of the Life Line.',
  },
  {
    element: 'Air Hand',
    shape: 'Square palm with long, articulated fingers',
    nature: 'Curious, eloquent, observant, drawn to letters, symbols, and wide horizons.',
    keyFocus: 'Study the clarity and fork of the Head Line and Mount of Mercury.',
  },
  {
    element: 'Fire Hand',
    shape: 'Oblong palm with shorter fingers',
    nature: 'Spirited, decisive, warm-hearted, moved by creative sparks and honest courage.',
    keyFocus: 'Observe the prominence of Mount of Jupiter and vitality of the Heart Line.',
  },
  {
    element: 'Water Hand',
    shape: 'Oblong palm with long, slender fingers',
    nature: 'Perceptive, poetic, dream-attuned, responsive to subtle emotional tides.',
    keyFocus: 'Notice the fullness of Mount of Luna and curves crossing the Heart Line.',
  },
];

export const PALM_MAJOR_LINES = [
  { name: 'Heart Line', region: 'Upper transverse arc', meaning: 'Emotional rhythm, devotion, how affection is offered and received.' },
  { name: 'Head Line', region: 'Center palm arc', meaning: 'Habit of reflection, learning style, imagination balanced with discernment.' },
  { name: 'Life Line', region: 'Sweeping around thumb mount', meaning: 'Vitality, resilience, rooting in home and changing seasons of vigor (never lifespan prediction).' },
  { name: 'Fate Line', region: 'Vertical central thread', meaning: 'Sense of calling, turning points of responsibility, evolving purpose.' },
  { name: 'Sun (Apollo) Line', region: 'Beneath ring finger', meaning: 'Creative satisfaction, quiet fulfillment, warmth shared in craft.' },
];

export const ELEMENT_CORRESPONDENCES_TABLE = [
  { element: 'Fire', direction: 'South', day: 'Sunday / Tuesday', metal: 'Gold / Iron', stones: 'Carnelian, Citrine, Garnet', herbs: 'Cinnamon, Bay, Rosemary', incense: 'Frankincense, Copal' },
  { element: 'Water', direction: 'West', day: 'Monday / Friday', metal: 'Silver / Copper', stones: 'Moonstone, Amethyst, Aquamarine', herbs: 'Lavender, Mugwort, Hibiscus', incense: 'Myrrh, Sandalwood, Jasmine' },
  { element: 'Air', direction: 'East', day: 'Wednesday / Thursday', metal: 'Quicksilver / Tin', stones: 'Labradorite, Fluorite, Clear Quartz', herbs: 'Mint, Lemongrass, Star Anise', incense: 'Benzoin, Cedarleaf, Eucalyptus' },
  { element: 'Earth', direction: 'North', day: 'Saturday', metal: 'Lead / Copper', stones: 'Obsidian, Smoky Quartz, Moss Agate', herbs: 'Vetiver, Patchouli, Thyme', incense: 'Cedarwood, Pine Resin, Sage' },
  { element: 'Aether', direction: 'Center / Above', day: 'Dawn & Twilight', metal: 'Electrum', stones: 'Selenite, Herkimer, Opal', herbs: 'Lotus, White Sage, Sweetgrass', incense: 'Olibanum, Ambergris accord' },
];

export const SACRED_GEOMETRY_PLATES = [
  { id: 'flower', name: 'Flower of Life', lineage: 'Egyptian, Phoenician & Sacred Cosmology', meaning: 'Interlocking circles tracing harmonic proportion, renewal, and the shared pattern beneath living forms.' },
  { id: 'vesica', name: 'Vesica Piscis', lineage: 'Pythagorean & Medieval Sacred Architecture', meaning: 'The almond threshold born where two equal circles meet—union of heaven and earth, intuition and form.' },
  { id: 'metatron', name: 'Metatron’s Cube', lineage: 'Merkabah & Western Esoteric Tradition', meaning: 'Containing the five classical solids mapped to Fire, Water, Air, Earth, and Aether inside quiet symmetry.' },
  { id: 'yantra', name: 'Sri Yantra', lineage: 'Vedic & Tantric Sacred Geometry', meaning: 'Nine interwoven triangles radiating from the bindu—quiet contemplation uniting multiplicity into stillness.' },
];

export interface RitualArchitecture {
  id: string;
  name: string;
  element: string;
  timing: string;
  candleColor: string;
  candleHex: string;
  materials: Array<{ item: string; substitute: string }>;
  altar: {
    north: string;
    east: string;
    south: string;
    west: string;
    center: string;
  };
  decree: string;
  tierNotes: {
    Seeker: string;
    Adept: string;
    Sage: string;
  };
  phases: Array<{ step: string; title: string; action: string }>;
}

export const RITUAL_ARCHITECTURES: RitualArchitecture[] = [
  {
    id: 'stillness',
    name: 'Lunar Purification & Stillness',
    element: 'Water · Aether',
    timing: 'Day or Hour of the Moon · Waning Crescent or New Moon',
    candleColor: 'White Taper',
    candleHex: '#EAE5D9',
    materials: [
      { item: 'White candle in a heat-safe dish', substitute: 'Warm battery taper for smoke-free spaces' },
      { item: 'Clear bowl of cool spring water', substitute: 'Filtered tap water blessed in silence' },
      { item: 'Pinch of sea salt & dried lavender', substitute: 'Fresh rosemary or quiet breath alone' },
      { item: 'Moonstone or clear quartz', substitute: 'Smooth river stone held in the palm' },
    ],
    altar: {
      north: 'Sea salt & stone',
      east: 'Incense or herb sprig',
      south: 'White candle',
      west: 'Bowl of water',
      center: 'Sealed intention paper',
    },
    decree: 'I clear what has grown heavy. May stillness wash clean this house of mind, leaving only steady breath and quiet light.',
    tierNotes: {
      Seeker: 'Keep the working brief: wash hands in cool water, light the single white candle, speak the decree once, and sit for three quiet breaths.',
      Adept: 'Align the working to a Moon hour, trace a simple crescent sigil on the center slip, and observe the flame’s steadiness without haste.',
      Sage: 'Pair the lunar hour with your natal Moon element, frame the opening with a brief psalm or Hermetic hymn of purification, and record wax and dream impressions afterward.',
    },
    phases: [
      { step: '01', title: 'Purification', action: 'Tidy the table surface, open a window slightly, and rinse both hands slowly in cool water.' },
      { step: '02', title: 'Opening', action: 'Face the altar, stand or sit tall, and take three unhurried breaths to gather scattered attention.' },
      { step: '03', title: 'Consecration', action: 'Light the white candle carefully away from drafts and touch the rim of the water bowl in quiet dedication.' },
      { step: '04', title: 'Spoken Decree', action: 'Read the decree aloud once in a calm, even voice, letting each sentence settle into the room.' },
      { step: '05', title: 'Reflective Observation', action: 'Rest your gaze lightly on the steady flame for two minutes; notice any lingering feeling without forcing meaning.' },
      { step: '06', title: 'Closing & Grounding', action: 'Snuff the candle safely (never leaving flame unattended), drink a sip of clean water, and step into ordinary stillness.' },
    ],
  },
  {
    id: 'solar-clarity',
    name: 'Solar Clarity & Renewal',
    element: 'Fire · Air',
    timing: 'Day or Hour of the Sun · Waxing Crescent or First Quarter',
    candleColor: 'Gold or Amber',
    candleHex: '#C8A054',
    materials: [
      { item: 'Gold candle on a brass or ceramic plate', substitute: 'Unscented beeswax taper' },
      { item: 'Bay leaf (kept clear of open flame)', substitute: 'Slip of warm cotton paper' },
      { item: 'Frankincense resin or sweet orange peel', substitute: 'Warm citrus tea steaming gently' },
      { item: 'Citrine or carnelian stone', substitute: 'Small brass coin or key' },
    ],
    altar: {
      north: 'Bay leaf & brass key',
      east: 'Frankincense / citrus',
      south: 'Gold candle',
      west: 'Small cup of water',
      center: 'Solar sigil or journal',
    },
    decree: 'I welcome clear morning light into my sight and speech. What belongs to courage and true proportion now comes forward with grace.',
    tierNotes: {
      Seeker: 'Perform near morning sunlight. Write one clear intention beside the candle without burning paper.',
      Adept: 'Construct a personal single-word sigil during the Sun hour and trace the six-sided solar proportion gently around it.',
      Sage: 'Incorporate the 1 Enoch solar portal correspondence and the Sun’s active decan into the opening invocation, keeping fire and resin contained in a proper censer.',
    },
    phases: [
      { step: '01', title: 'Purification', action: 'Sweep away clutter and welcome morning daylight or clear lamplight across the space.' },
      { step: '02', title: 'Opening', action: 'Acknowledge the dawn horizon and set both feet evenly upon the floor.' },
      { step: '03', title: 'Consecration', action: 'Set the gold candle on its heat-safe dish, lay the bay leaf beside it, and light the wick calmly.' },
      { step: '04', title: 'Spoken Decree', action: 'Speak your intention aloud with serene warmth, honoring both clarity and humility.' },
      { step: '05', title: 'Reflective Observation', action: 'Pause with eyes resting softly on the golden halo; note one grounded action for the week.' },
      { step: '06', title: 'Closing & Grounding', action: 'Extinguish safely with a snuffer, return the stone to your pocket or shelf, and close with gratitude.' },
    ],
  },
  {
    id: 'ancestral-peace',
    name: 'Ancestral Remembrance & Peace',
    element: 'Earth · Water',
    timing: 'Day or Hour of Saturn or Moon · Waning Gibbous or Last Quarter',
    candleColor: 'White & Deep Indigo',
    candleHex: '#3A4A6B',
    materials: [
      { item: 'White or deep indigo candle', substitute: 'Simple glass tealight in a deep saucer' },
      { item: 'Tall glass of cool, fresh water', substitute: 'Ceramic cup kept strictly for offering' },
      { item: 'Sprig of rosemary or cedar', substitute: 'Pinch of dried thyme' },
      { item: 'Obsidian or smoky quartz', substitute: 'Heirloom photograph or keepsake' },
    ],
    altar: {
      north: 'Keepsake & stone',
      east: 'Rosemary or cedar',
      south: 'White / indigo candle',
      west: 'Glass of fresh water',
      center: 'White linen cloth',
    },
    decree: 'I honor the elders who walked before me in wisdom, mercy, and strength. May peace rest upon their memory and steady grace flow through our lineage.',
    tierNotes: {
      Seeker: 'Refresh the glass of water simply, light the candle safely, and speak names of beloved elders with quiet gratitude.',
      Adept: 'Add a quiet reading from a cherished proverb or family memory during the Moon hour, allowing space for gentle listening.',
      Sage: 'Frame remembrance across global veneration principles—libation, ancestral elevation, and non-appropriative respect for your own lineage.',
    },
    phases: [
      { step: '01', title: 'Purification', action: 'Spread a clean cloth and pour fresh cool water into the waiting vessel.' },
      { step: '02', title: 'Opening', action: 'Knock gently three times on the table edge or ring a soft bell to mark sacred stillness.' },
      { step: '03', title: 'Consecration', action: 'Light the candle safely away from keepsakes and hold a silent moment of heartfelt honor.' },
      { step: '04', title: 'Spoken Decree', action: 'Speak the remembrance decree, naming forebears you wish to honor with warmth.' },
      { step: '05', title: 'Reflective Observation', action: 'Sit quietly for several minutes; receive memory gently without demanding signs.' },
      { step: '06', title: 'Closing & Grounding', action: 'Snuff the candle safely and share a simple grounded meal or return the water to living soil the next morning.' },
    ],
  },
  {
    id: 'heart-harmony',
    name: 'Heart Harmony & Reconciliation',
    element: 'Water · Earth',
    timing: 'Day or Hour of Venus · Waxing Gibbous or Full Moon',
    candleColor: 'Emerald Green & Rose',
    candleHex: '#4E7C61',
    materials: [
      { item: 'Emerald green or rose candle', substitute: 'Unscented cream pillar on a plate' },
      { item: 'Rose petals arranged wide outside the dish', substitute: 'Warm chamomile or hibiscus tea' },
      { item: 'Sandalwood incense (light ventilation)', substitute: 'Drop of rose or bergamot oil in warm water' },
      { item: 'Rose quartz or copper ring', substitute: 'Smooth pink or green pebble' },
    ],
    altar: {
      north: 'Copper & stone',
      east: 'Sandalwood or tea steam',
      south: 'Green / rose candle',
      west: 'Cool water with petal',
      center: 'Compassion letter (unburned)',
    },
    decree: 'May softness meet honesty within my chest. I lay down unnecessary armor and welcome steady peace rooted in truth and kindness.',
    tierNotes: {
      Seeker: 'Sip warm herbal tea beside the lit candle and place one palm gently over the heart while speaking the decree.',
      Adept: 'Pair the Venus hour with a brief tarot reflection (The Empress, Lovers, or Temperance) placed beyond the candle’s reach.',
      Sage: 'Harmonize the Venusian heptagram proportion with Sufi-inspired quiet remembrance (dhikr-like rhythmic breathing) and balanced elemental grounding.',
    },
    phases: [
      { step: '01', title: 'Purification', action: 'Open a window gently and soften the room’s lighting so shoulders can release tension.' },
      { step: '02', title: 'Opening', action: 'Breathe in for four counts and exhale for six until the chest feels unhurried.' },
      { step: '03', title: 'Consecration', action: 'Light the candle safely on its dish, keeping all petals and paper well clear of heat.' },
      { step: '04', title: 'Spoken Decree', action: 'Offer the decree quietly—first toward your own heart, then outward toward life.' },
      { step: '05', title: 'Reflective Observation', action: 'Journal one honest boundary and one gentle act of kindness you can carry forward.' },
      { step: '06', title: 'Closing & Grounding', action: 'Snuff the flame carefully, wash your face or hands briefly, and rest calmly.' },
    ],
  },
];

