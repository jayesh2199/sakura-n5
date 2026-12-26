# SakuraN5 — Content Coverage Audit

> **Disclaimer:** The JLPT does not publish an official exhaustive vocabulary, kanji, or grammar list for N5. Counts below represent the verified, duplicate-free curated content currently shipped inside `src/data/`.

## Quantitative Coverage Summary

| Module | File | Count | Duplicates | Verification Status |
| :--- | :--- | ---: | ---: | :--- |
| Hiragana Basic | `src/data/hiragana.js` | 46 / 46 | 0 | Verified |
| Hiragana Dakuten / Handakuten | `src/data/hiragana.js` | 25 / 25 | 0 | Verified |
| Hiragana Yōon Combos | `src/data/hiragana.js` | 33 / 33 | 0 | Verified |
| Katakana Basic | `src/data/katakana.js` | 46 / 46 | 0 | Verified |
| Katakana Dakuten / Handakuten | `src/data/katakana.js` | 25 / 25 | 0 | Verified |
| Katakana Yōon & Loanword Combos | `src/data/katakana.js` | 36 | 0 | Verified |
| Vocabulary (Curated N5) | `src/data/vocabulary.js` | 186 | 0 | Verified (20 categories) |
| Kanji (Curated N5) | `src/data/kanji.js` | 92 | 0 | Verified (10 categories) |
| Grammar Lessons | `src/data/grammar.js` | 27 | 0 | Verified (includes all 15 particles) |
| Grammar Example Sentences | `src/data/grammar.js` | 135 | 0 | Verified (fixed `p-ya` typo & romaji) |
| Sentence Builder Puzzles | `src/data/sentenceBuilder.js` | 18 | 0 | Verified (multi-order accepted) |
| Reading Passages (Levels 1–6) | `src/data/reading.js` | 6 | 0 | Verified (12 questions) |
| Listening Exercises | `src/data/listening.js` | 18 | 0 | Verified (6 categories) |
| Speaking / Shadowing Phrases | `src/data/pronunciation.js` | 10 | 0 | Verified (+4 guide sections) |
| Everyday Dialogues | `src/data/writingConversations.js` | 10 | 0 | Verified |
| Writing / Spelling Drills | `src/data/writingConversations.js` | 8 | 0 | Verified |
| JLPT Mock Exam Questions | `src/data/exams.js` | 25 | 0 | Original items across 3 sections |

## Areas Marked for Future Content Expansion

1. **Vocabulary expansion:** Currently 186 core curated words covering all 20 requested beginner categories. Expanding to 500–800 entries is planned for future curriculum packs.
2. **Additional Kanji:** Currently 92 curated essential N5 kanji (roughly matching typical study lists of ~80–110 characters). Optional extra compounds can be added over time.
3. **Additional Mock Sets:** Currently 1 full 3-section practice mock exam (25 items). Adding more mid-length reading passages and full 60+ question marathon sets would further increase exam stamina practice.
4. **Native Audio Recordings:** Audio currently relies honestly on the browser's `ja-JP` Web Speech API TTS engine rather than bundled studio MP3s.
5. **Stroke Order Animation:** Character modals provide verified stroke counts, written stroke-by-step sequence guides, and an interactive tracing canvas rather than animated stroke SVGs.
