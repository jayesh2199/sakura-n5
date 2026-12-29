// Compiles the canonical validated JSON database (src/data/vocabulary_data.json)
// Preserves v1-v226 IDs so zero existing user progress is ever broken!
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VOCABULARY as EXISTING } from './vocab_source/legacy_v1_v226.js';
import { EXISTING_HINDI } from './vocab_source/existing_hindi.mjs';
import { PACK_1 } from './vocab_source/pack1.mjs';
import { PACK_2 } from './vocab_source/pack2.mjs';
import { PACK_3 } from './vocab_source/pack3.mjs';
import { PACK_4 } from './vocab_source/pack4.mjs';
import { PACK_5 } from './vocab_source/pack5.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(__dirname, '../src/data/vocabulary_data.json');

const CATEGORY_MAP = {
  Greetings: 'Greetings & Expressions',
  Numbers: 'Numbers & Counting',
  'Time & Dates': 'Time, Days & Dates',
  'Days & Months': 'Time, Days & Dates',
  'Family & People': 'People & Family',
  'School & Education': 'School & Education',
  'Food & Drinks': 'Food & Drinks',
  'Fruits & Vegetables': 'Food & Drinks',
  Animals: 'Animals',
  'Body Parts': 'Body & Health',
  Colors: 'Other Beginner Words',
  Clothing: 'Shopping & Money',
  Places: 'Places & Directions',
  Transportation: 'Transportation',
  'Weather & Nature': 'Nature & Weather',
  'Everyday Objects': 'Home & Household',
  Verbs: 'Common Verbs',
  Adjectives: 'Common Adjectives',
  'Adverbs & Question Words': 'Common Adverbs',
  'Common Phrases': 'Greetings & Expressions',
};

const STANDARD_CATEGORIES = [
  'Greetings & Expressions',
  'People & Family',
  'Numbers & Counting',
  'Time, Days & Dates',
  'School & Education',
  'Food & Drinks',
  'Places & Directions',
  'Transportation',
  'Shopping & Money',
  'Home & Household',
  'Nature & Weather',
  'Animals',
  'Body & Health',
  'Common Verbs',
  'Common Adjectives',
  'Common Adverbs',
  'Particles & Grammar Words',
  'Travel & Communication',
  'Hobbies & Daily Activities',
  'Other Beginner Words',
];

function isPureKatakana(str) {
  return /^[\u30A0-\u30FFー・]+$/.test(str);
}

const finalEntries = [];

// 1) Enrich existing v1-v226 in place (preserving IDs!)
for (const v of EXISTING) {
  const enrich = EXISTING_HINDI[v.id];
  if (!enrich) throw new Error(`Missing Hindi enrichment for ${v.id}`);
  const [hi, exHi, catOverride, kataOverride] = enrich;
  const category = catOverride || CATEGORY_MAP[v.category] || 'Other Beginner Words';
  const katakana = kataOverride || (isPureKatakana(v.jp) ? v.jp : '');
  finalEntries.push({
    id: v.id,
    jp: v.jp,
    kanji: v.jp !== v.reading ? v.jp : '',
    reading: v.reading,
    katakana,
    romaji: v.romaji,
    en: v.en,
    hi,
    hinglish: v.hinglish || '',
    category,
    pos: v.pos,
    jlptLevel: 'N5 Core Study',
    difficulty: v.difficulty || 1,
    pron: v.pron || `Pronounced "${v.romaji}".`,
    example: {
      jp: v.example.jp,
      en: v.example.en,
      hi: exHi,
    },
    related: v.related || [],
    note: v.note || `Useful beginner Japanese ${v.pos.toLowerCase()}.`,
  });
}

// 2) Append curated packs 1..5
const allNew = [...PACK_1, ...PACK_2, ...PACK_3, ...PACK_4, ...PACK_5];
let nextNum = 227;
for (const row of allNew) {
  const [jp, reading, romaji, en, hi, hinglish, pos, category, jlptLevel, difficulty, exJp, exEn, exHi, katakanaOpt] = row;
  const id = `v${nextNum++}`;
  finalEntries.push({
    id,
    jp: String(jp).trim(),
    kanji: jp !== reading && !isPureKatakana(jp) ? jp : '',
    reading: String(reading).trim(),
    katakana: katakanaOpt || (isPureKatakana(jp) ? jp : ''),
    romaji: String(romaji).trim(),
    en: String(en).trim(),
    hi: String(hi).trim(),
    hinglish: String(hinglish || '').trim(),
    category: String(category).trim(),
    pos: String(pos).trim(),
    jlptLevel: String(jlptLevel).trim(),
    difficulty: Number(difficulty) || 1,
    pron: `Pronounced "${String(romaji).trim()}".`,
    example: {
      jp: String(exJp).trim(),
      en: String(exEn).trim(),
      hi: String(exHi).trim(),
    },
    related: [],
    note: jlptLevel === 'N5 Core Study'
      ? `Core beginner N5 study ${pos.toLowerCase()} (curated study list, not an official exhaustive syllabus).`
      : `Helpful supplementary beginner ${pos.toLowerCase()} for everyday Japanese.`,
  });
}

fs.writeFileSync(
  OUT_FILE,
  JSON.stringify({ schemaVersion: 1, categories: STANDARD_CATEGORIES, entries: finalEntries }),
  'utf8'
);

console.log(`Built ${OUT_FILE} with ${finalEntries.length} vocabulary entries across ${STANDARD_CATEGORIES.length} categories.`);
