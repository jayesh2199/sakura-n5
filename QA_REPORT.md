# SakuraN5 — Quality Assurance Report (4 Cycles)

**Date:** 2026-12-26  
**Target:** `http://localhost:5173` (Desktop `1280×712` & Mobile Portrait `390×844`)  
**Tools Used:** Vite Production Build, Automated Node.js Data Integrity Audit, Live Browser Subagent (`browser`)

---

## QA Cycle 1 — Functional Testing (Live Browser)

| Feature / Page | Result | Evidence / Notes |
| :--- | :---: | :--- |
| Home Page (`#home`) | **PASS** | Hero, Mochi & Sakura mascots, daily goal (`0→25/50 XP`), streak (`0d→1d`), curated picks, module progress, learning path rendered cleanly. |
| Hiragana (`#nav-hiragana`) | **PASS** | All 46 basic characters rendered. Modal for `あ` opened with pronunciation, mnemonic, stroke sequence, examples, and tracing canvas. Quiz `Hiragana → Romaji` showed feedback & mnemonic explanation. |
| Vocabulary (`#nav-vocabulary`) | **PASS** | Search (`"water"` → `水`), category filter (`Food & Drinks`), and bookmark toggle all functioned. *(Found duplicate toast under StrictMode — fixed in Cycle 4).* |
| Kanji (`#nav-kanji`) | **PASS** | 92 kanji cards rendered; `水` detail modal showed readings (`スイ` / `みず`), radical, components, mnemonic, vocab, and canvas. |
| Grammar (`#nav-grammar`) | **PASS** | `Particle は (wa)` opened with 5 examples, Hinglish tip, mistakes, comparison takeaway, and mini quiz button. |
| Sentence Builder (`#nav-sentence-builder`) | **PASS** | Built `私は水を飲みます。` via tiles, clicked Check → `"Natural Japanese!"` and `+12 XP`. |
| Reading (`#nav-reading`) | **PASS** | Opened Level 1 passage, tapped `ねこ` → dictionary popover displayed, toggled English translation. |
| Listening (`#nav-listening`) | **PASS** | Audio controls rendered, `Show Transcript` revealed `あめ (ame)`, submitted answer → `"Great listening!"` and `+10 XP`. |
| Flashcards (`#nav-flashcards`) | **PASS** | Flipped `おはようございます`, rated `Good` → `Reviews: 1`, `Interval: 1d`, `Ease: 2.5`, `+3 XP`. |
| JLPT Exam Centre (`#nav-exams`) | **PASS** | All 3 official structure sections shown (`20m / 40m / 30m`); started Section 1 `10-Q Mini Mock` with live countdown timer (`20:00`). |
| Progress Dashboard (`#nav-dashboard`) | **PASS** | Real stats reflected session actions (`Overall: 1%`, `1d`, `25 XP`, `Listening 1/18`, SVG chart bar at `25`, `First Step` badge unlocked). |
| Dictionary (`#nav-dictionary`) | **PASS** | Search & category/bookmark filters loaded across all modules. |
| Settings (`#nav-settings`) | **PASS** | Switched cleanly across Light, Dark, and Comfortable Reading themes. |
| `localStorage` Refresh Persistence | **PASS** | Reload preserved `1d`, `25 XP`, `50%` daily goal, `Listening 1/18`, `Bookmarked (1)`, and `Reviews: 1`. |

---

## QA Cycle 2 — Educational Accuracy & Data Audit (Automated Node Script)

- **Script Output:** `dupVocab: []`, `dupKanji: []`, `dupHira: []`, `dupKata: []`, `badQuiz: []`.
- **Verified Counts:** 46 Hiragana basic + 25 dakuten + 33 yōon; 46 Katakana basic + 25 dakuten + 36 yōon/loanword combos; 186 Vocabulary; 92 Kanji; 27 Grammar lessons (all 15 particles, 135 example sentences); 18 Sentence Puzzles; 6 Reading Passages (12 Qs); 18 Listening Drills; 10 Speaking Phrases; 10 Dialogues; 8 Writing Drills; 25 Mock Exam Questions.
- **Educational Bug Caught & Fixed:** In `src/data/grammar.js` (`p-ya` Particle や):
  - Fixed romaji tense mismatch: `Ringo ya mikan o kaimasu.` → `Ringo ya mikan o kaimashita.` (to match `買いました`).
  - Fixed Japanese typo: `日本ですしゃラーメンなどを食べました。` → `日本で、すしやラーメンなどを食べました。`.

---

## QA Cycle 3 — UI/UX & Mobile Layout Testing (`390×844`)

- **Horizontal Overflow:** **PASS** — `main` width measured `375px` across Home, Writing & Chats, and Settings within `390×844`.
- **Japanese Font Rendering & Bottom Nav:** **PASS** — Readable Japanese characters across mobile views; bottom quick navigation bar visible at `50px` tap height.
- **Issues Found & Fixed:**
  1. Inline Japanese badge wraps mid-word (`さくら`, `せってい`, `かいわ`) → Added `white-space: nowrap` and `flex-wrap` alignment.
  2. Tall oval outer border-radius on stacked mobile `.tabs` in Writing & Chats → Changed mobile `.tabs` to `border-radius: var(--radius-md); width: 100%;`.
  3. Small secondary tap targets (`28–35px`) → Raised `.btn-sm`/`.tab-btn` to `40px`, `.filter-chip` to `38px`, `.audio-btn` to `36px`, and Home module progress rows to `minHeight: 42px`.
  4. Responsive `.dialogue-layout` class replaced inline `gridTemplateColumns` in `WritingPage.jsx`.

---

## QA Cycle 4 — Final Regression Testing

| Fix Re-Tested | Result | Verified Outcome |
| :--- | :---: | :--- |
| Clean Production Build (`npm run build`) | **PASS** | `dist/` built cleanly in `532ms`; eliminated Vite dynamic-import warning by switching `KanaCoursePage.jsx` and `ListeningPage.jsx` to static `speakJapanese` imports. |
| Duplicate Bookmark Toast (`StrictMode`) | **PASS** | Moved `showToast()` outside `setState` updater in `AppContext.jsx`; verified `toastCount === 1` (`"Bookmarked こんにちは"`). |
| Mobile Heading Wrap, Tabs & Touch Targets | **PASS** | Confirmed single-line `さくら`/`かいわ`/`せってい`, rounded rectangular stacked mobile tabs, enlarged tap targets, and `0px` horizontal overflow. |
| Scroll Reset on SPA Navigation (Kanji → Grammar) | **PASS** | Fixed via `useEffect` on `currentPage` calling `window.scrollTo({ top: 0, left: 0, behavior: 'instant' })` + `history.pushState` / `popstate` sync. Verified `scrollY = 0` (`grammarMainAfter.y = 64` right beneath `64px` sticky top bar; `<h1>` at `y = 88`, fully visible). |

---

## Known Limitations (Transparently Documented)

1. **Audio Playback:** Uses browser Web Speech API (`ja-JP`), which varies by OS/browser and is not studio-recorded native audio. Honest text alternatives are provided where unavailable.
2. **Speech Recognition:** Live microphone grading is intentionally omitted (no fake mic button); shadowing + slow playback is provided instead.
3. **Stroke Order Animation:** Modals provide stroke counts, step-by-step written stroke sequence guides, and an interactive tracing canvas rather than animated vector stroke playback.
4. **Bundle Chunking:** Main JS bundle is ~596 kB minified (~182 kB gzipped) containing the entire offline-ready N5 database; route-level code splitting is noted as a future optimization.
5. **Curated JLPT Coverage:** Lists are curated beginner N5 references (186 vocab, 92 kanji, 27 grammar lessons), not claimed as an exhaustive official JLPT syllabus.
