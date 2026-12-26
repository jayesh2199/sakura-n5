# SakuraN5 — Project Progress Log

**Current Stage:** QA Verification & Live Browser Testing  
**Last Updated:** 2026-12-26

## Completed Features

- [x] Vite + React project scaffolding with Vanilla CSS design system
- [x] Original mascot illustrations (`mochi.jpg`, `yuki.jpg`, `sakura.jpg`, `sensei.jpg`) & hero desk banner (`hero-desk.jpg`)
- [x] Light, Dark, and Comfortable Reading (Washi Sepia) themes persisted in `localStorage`
- [x] PWA `manifest.json` and offline caching Service Worker (`public/sw.js`)
- [x] Responsive desktop sidebar, glass topbar, mobile drawer, and bottom tab navigation
- [x] Global quick-search modal and full Dictionary page with history & bookmarks
- [x] Persistent `localStorage` state store with SM-2 inspired spaced repetition, streaks, XP, and weakness tracker
- [x] Hiragana Master Course (46 basic, 25 dakuten, 33 yōon, rules, drawing canvas, 6 practice modes)
- [x] Katakana Master Course (46 basic, 25 dakuten, 36 yōon/loanword combos, rules, confused pairs, canvas, quizzes)
- [x] Curated JLPT N5 Vocabulary Database (186 entries, 20 categories, filters, typing drill, quizzes)
- [x] Curated JLPT N5 Kanji Centre (92 entries, 10 categories, radicals, mnemonics, similar kanji, canvas, quizzes)
- [x] Complete Beginner Grammar Course (27 lessons, 15 particles, 135 examples, Hinglish tips, mini quizzes)
- [x] Interactive Sentence Builder (18 multi-order puzzles with color-coded tiles & hints)
- [x] Graded Reading Practice (6 levels, tappable word popovers, toggles, comprehension quizzes)
- [x] Listening Practice Centre (18 items, hidden transcript toggle, slow TTS playback, text fallback)
- [x] Pronunciation & Speaking Centre (mora timing, pitch accent awareness, 10 shadowing phrases)
- [x] Writing Studio & 10 Everyday Beginner Conversations
- [x] 3D Flip Flashcards with SM-2 scheduling across 9 decks
- [x] JLPT N5 Exam Centre (official structure reference + 3-section timed practice mock)
- [x] Personal Progress Dashboard (real completion metrics, 7-day SVG chart, weakness detector, badges)
- [x] Settings & 5 Learning Modes with safe two-step progress reset
- [x] Automated data integrity audit & production build check

## Remaining / Future Enhancement Ideas

- [ ] Expand curated vocabulary database toward 500–800 entries over future study releases
- [ ] Add animated SVG stroke-path rendering (currently provides textual stroke order sequence + interactive tracing canvas)
- [ ] Add optional native-speaker recorded audio files alongside browser `ja-JP` Web Speech synthesis
- [ ] Add additional full-length JLPT N5 mock exam sets (Set B, Set C)
- [ ] Add automated Vite route/chunk code-splitting to keep main JS bundle under 500 KB

## Known Blockers

- None for core offline self-study functionality.
- Browser Web Speech API voice availability varies by user OS/browser; honest text-based alternatives are displayed when unavailable.
