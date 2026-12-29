// Automated Vocabulary Validation Script
// Verifies >= 1,200 unique, valid beginner Japanese entries with zero duplicates or missing fields.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.resolve(__dirname, '../src/data/vocabulary_data.json');

const MIN_COUNT = 1200;
const ALLOWED_JLPT = new Set(['N5 Core Study', 'Beginner Supplementary']);
const REQUIRED_STRINGS = ['id', 'jp', 'reading', 'romaji', 'en', 'hi', 'category', 'pos', 'jlptLevel'];

function main() {
  if (!fs.existsSync(DATA_FILE)) {
    console.error(`FAIL: Missing ${DATA_FILE}`);
    process.exit(1);
  }
  const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const categories = new Set(raw.categories || []);
  const entries = raw.entries || [];

  const errors = [];
  const ids = new Set();
  const headwords = new Map();
  const catCounts = {};
  const jlptCounts = {};
  const diffCounts = {};

  if (entries.length < MIN_COUNT) {
    errors.push(`Expected >= ${MIN_COUNT} entries, found ${entries.length}`);
  }

  for (let i = 0; i < entries.length; i += 1) {
    const e = entries[i];
    if (!e || typeof e !== 'object') {
      errors.push(`Row ${i}: not an object`);
      continue;
    }

    for (const field of REQUIRED_STRINGS) {
      if (typeof e[field] !== 'string' || !e[field].trim()) {
        errors.push(`Row ${i} (${e.id || 'no-id'}): missing/empty "${field}"`);
      }
    }

    if (ids.has(e.id)) errors.push(`Duplicate ID: ${e.id}`);
    ids.add(e.id);

    const jpKey = e.jp?.trim();
    if (headwords.has(jpKey)) {
      errors.push(`Duplicate headword "${jpKey}": ${headwords.get(jpKey)} and ${e.id}`);
    } else {
      headwords.set(jpKey, e.id);
    }

    if (!categories.has(e.category)) {
      errors.push(`${e.id}: unknown category "${e.category}"`);
    }
    if (!ALLOWED_JLPT.has(e.jlptLevel)) {
      errors.push(`${e.id}: invalid jlptLevel "${e.jlptLevel}"`);
    }
    if (![1, 2, 3].includes(e.difficulty)) {
      errors.push(`${e.id}: invalid difficulty ${e.difficulty}`);
    }
    if (!e.example || !e.example.jp?.trim() || !e.example.en?.trim() || !e.example.hi?.trim()) {
      errors.push(`${e.id}: missing example sentence (jp/en/hi)`);
    }

    // Check for suspicious placeholder words
    if (/placeholder|lorem|todo|tbd|sample word/i.test(`${e.en} ${e.jp} ${e.example?.en}`)) {
      errors.push(`${e.id}: suspicious placeholder text detected`);
    }

    catCounts[e.category] = (catCounts[e.category] || 0) + 1;
    jlptCounts[e.jlptLevel] = (jlptCounts[e.jlptLevel] || 0) + 1;
    diffCounts[e.difficulty] = (diffCounts[e.difficulty] || 0) + 1;
  }

  console.log('=== ZERO TO JAPAN VOCABULARY VALIDATION ===');
  console.log(`Total Entries: ${entries.length}`);
  console.log(`Unique IDs: ${ids.size}`);
  console.log(`Unique Headwords: ${headwords.size}`);
  console.log('JLPT Classification:', jlptCounts);
  console.log('Difficulty Distribution:', diffCounts);
  console.log('Categories Distribution:');
  for (const c of raw.categories) {
    console.log(`  - ${c}: ${catCounts[c] || 0}`);
  }

  if (errors.length > 0) {
    console.error(`\nFAIL: ${errors.length} validation error(s):`);
    errors.slice(0, 30).forEach((err) => console.error(`  • ${err}`));
    process.exit(1);
  }
  console.log('\nPASS: All vocabulary validation checks passed with 0 errors!');
}

main();
