# SakuraN5 — Project Progress Log

**Current Stage:** v2 Ultimate Beginner Learning Ecosystem (Deployed & Verified)  
**Last Updated:** 2026-12-29

## Completed in v2 Transformation

- [x] Safe git checkpoint branch `backup-v1` at `e08c0a1`
- [x] Verified *Minna no Nihongo I* (1998 1st Ed.) PDF TOC (Lessons 1–25) for independent high-level topic alignment
- [x] Dual-layer persistence: `localStorage` + `IndexedDB` mirror (`src/utils/db.js`, `src/utils/storage.js` Schema v2)
- [x] Safe non-destructive `v1 → v2` migration, backup recovery, quota-error banner, and **JSON Export/Import**
- [x] Expanded original content: **226 vocab**, **102 kanji**, **37 grammar lessons (185 examples)**, **6 dictation drills**
- [x] **10-stage Curriculum Map** (`CurriculumMapPage.jsx`) with level badges & honest textbook source status
- [x] **5 generated Unicode PDFs** + **3 generated PPTX slide decks** in `public/resources/` (`scripts/generate_resources.py`)
- [x] **Resource Library** with search/filters, inline PDF/note preview, download & private **IndexedDB upload system**
- [x] **5-step skippable Beginner Onboarding** (`OnboardingModal.jsx`)
- [x] **Daily Practice** (`DailyPracticePage.jsx`) & auto-captured **Mistake Review** (`MistakeReviewPage.jsx`)
- [x] Beginner-first grouped navigation (`HOME / LEARN / PRACTICE / TEST / MY LEARNING`) + simplified **HomePage**
- [x] Collapsible grammar explanations & Next Lesson navigation
- [x] Image optimization: `2.5 MB → 198 KB` (`-92%`) + `React.lazy` route-level code splitting
- [x] Security scan (`0` npm vulns, `0` unsafe DOM sinks) & Persistence unit tests (`ALL PASSED`)
- [x] Production build & GitHub Pages redeploy

## Future Optional Enhancements

- [ ] Map **Genki** high-level topics once edition & TOC photos are provided
- [ ] Optional cloud database backend for automatic cross-device sync
- [ ] Expand vocabulary database toward 500–800 entries
- [ ] Add animated SVG stroke-order playback alongside existing tracing canvas
