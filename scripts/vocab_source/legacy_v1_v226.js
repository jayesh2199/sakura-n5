// Canonical Curated JLPT N5 & Beginner Vocabulary Database (JSON-backed)
// IMPORTANT: The official JLPT does not publish an exhaustive vocabulary list.
// Every entry is clearly classified as "N5 Core Study" or "Beginner Supplementary".
// Validate anytime with: npm run validate:vocab

import vocabData from './vocabulary_data.json' with { type: 'json' };

export const VOCAB_CATEGORIES = vocabData.categories;
export const VOCABULARY = vocabData.entries;
export const VOCAB_META = {
  schemaVersion: vocabData.schemaVersion,
  total: vocabData.entries.length,
  n5CoreCount: vocabData.entries.filter((v) => v.jlptLevel === 'N5 Core Study').length,
  supplementaryCount: vocabData.entries.filter((v) => v.jlptLevel === 'Beginner Supplementary').length,
};
