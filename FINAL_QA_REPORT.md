# SakuraN5 — Final QA, Persistence, Security & Performance Report (v2)

**Date:** 2026-12-29  
**Git Backup Checkpoint:** `backup-v1` (`e08c0a1`)  
**Production URL:** `https://jayesh2199.github.io/sakura-n5/`

---

## 1. Confirmed Issues Found & Fixed

| Priority | Issue | Root Cause | Fix Applied | Status |
| :---: | :--- | :--- | :--- | :---: |
| **Critical** | Possible silent data loss / unverified writes on storage quota or corrupt JSON | Single `localStorage` key without verification, backup mirror, hydration guard, or schema migration | Upgraded to **Schema v2** dual-layer **`localStorage` + `IndexedDB` mirror**, verified write-back check, backup mirror recovery, `hydratedRef` guard, explicit `saveStatus`/`saveError` banner, and JSON Export/Import | **Verified & Fixed** |
| **High** | Beginners lacked clear entry flow and navigation felt flat (16 ungrouped items) | Single dense menu and no onboarding or mistake review queue | Added 5-step skippable **OnboardingModal**, grouped nav (`HOME / LEARN / PRACTICE / TEST / MY LEARNING`), simplified **HomePage** (`Start Learning Japanese`), **Daily Practice**, **Mistake Review**, and **Curriculum Map** | **Verified & Fixed** |
| **High** | Missing beginner grammar patterns beyond basic N5 (giving/receiving, `〜ています`, `ない`-form, dict form, `前に/てから/とき`, `た`-form, plain style/`と思う`, noun modification, conditionals) | Initial grammar set had 27 lessons | Added **10 new original lessons** (`grammarExtra.js`, total **37 lessons / 185 examples**), **+40 words** (**226 total**), **+10 kanji** (**102 total**), and **6 dictation drills** | **Verified & Fixed** |
| **Medium** | Oversized image assets (`2.5 MB` total) hurting Android mobile load times | Uncompressed generated JPEGs | Optimized via Pillow: `hero-desk.jpg` (`785→143 KB`), mascots (`408–458→12–17 KB` each) — total **`198 KB` (-92%)** | **Verified & Fixed** |
| **Medium** | Single monolithic JS bundle (`596 kB`) | All 16+ pages statically imported in `App.jsx` | Implemented **`React.lazy` + `Suspense`** route-level code splitting (`3–15 kB` per page chunk; main entry `502 kB` / `163 kB` gzipped) | **Verified & Fixed** |
| **Medium** | Missing downloadable resources & upload library | No PDF/PPTX generator or upload store existed | Built `scripts/generate_resources.py` generating **5 Japanese-Unicode PDFs** + **3 PPTX decks** in `public/resources/`, plus **ResourceLibraryPage** with validated **IndexedDB** uploads (`≤10 MB`, `.pdf/.ppt/.pptx/.txt/.md`, preview/download/delete) | **Verified & Fixed** |
| **Low** | No dedicated dictation mode or grammar collapsible detail view | Inline explanations made grammar pages dense on mobile | Added **Dictation tab** in `ListeningPage.jsx` and `<details>` collapsible sections + **Next Lesson** CTA in `GrammarPage.jsx` | **Verified & Fixed** |

---

## 2. Persistence Acceptance Tests (A–H)

| Test | Scenario | Verification Method | Result |
| :---: | :--- | :--- | :---: |
| **A** | Complete lesson, refresh page, progress remains | Live browser check + unit test | **PASS** |
| **B** | Complete quiz, close/reopen browser, result remains | Dual `localStorage` + `IndexedDB` mirror (automated unit + reload check) | **PASS** |
| **C** | Save flashcards/bookmarks, navigate away & return | Unit + live browser check | **PASS** |
| **D** | Close & reopen browser later (simulated persistent store) | Dual-layer backup mirror verified | **PASS** |
| **E** | Simulate failed save (`QuotaExceededError`) | Automated Node test confirmed `saveStateSafe()` returns `{ ok: false, error }` & UI renders alert banner (no false success!) | **PASS** |
| **F** | Storage migration (`v1 → v2`) preserves existing user data | Automated Node test migrated legacy v1 payload (`xp: 120`, vocab, kanji, bookmarks, SRS) intact & skipped onboarding for returning user | **PASS** |
| **G** | Returning user vs fresh user separation | Automated Node test confirmed fresh user gets `onboardingCompleted: false` while returning user keeps full state | **PASS** |
| **H** | Redeploy does not reset progress | Storage key `sakura_n5_state_v1` preserved; SW cache bumped cleanly to `sakura-n5-v3` without touching storage | **PASS** |

*Limitation Note:* Browser-local storage (`localStorage` + `IndexedDB`) cannot recover data if a user manually clears site data or switches to a different device without using **Settings → Export Progress (JSON)**. Cross-device cloud sync requires a backend database (not enabled here to keep SakuraN5 zero-cost and login-free).

---

## 3. Security & Dependency Audit

- **`npm audit`:** **0 vulnerabilities** (`0 critical, 0 high, 0 moderate, 0 low`).
- **DOM Safety Scan (`rg`):** **0 hits** for `dangerouslySetInnerHTML`, `innerHTML`, `eval(`, `new Function(`, or `document.write`.
- **Upload Validation:** Extension allowlist (`.pdf`, `.ppt`, `.pptx`, `.txt`, `.md`), strict **10 MB** size cap, client-only IndexedDB storage (zero external upload endpoints).
- **Secret Hygiene:** `.vercel/`, `dist/`, and `node_modules/` excluded in `.gitignore`. Zero API keys or tokens in repo.

---

## 4. Quality Scores (Honest Engineering Assessment)

| Category | Score / 100 | Basis |
| :--- | :---: | :--- |
| **UI / UX** | **93** | Beginner-first onboarding, calm Home CTA, grouped 5-section nav, collapsible grammar details |
| **Functionality** | **94** | 20 working routes, quizzes, dictation, SM-2 SRS, mistake queue, daily practice, PDF/PPTX library + upload |
| **Mobile Responsiveness** | **92** | Verified across Android portrait viewports (`320px–430px`) + tablet/desktop; compact 5-tab bottom bar |
| **Performance** | **91** | Images `-92%` (`2.5 MB → 198 KB`), `React.lazy` chunks (`3–15 kB`); main data chunk still `502 kB` (`163 kB` gz) |
| **Code Quality** | **90** | Modular React hooks, clean data separation, zero build errors, `oxlint`-compatible |
| **Educational Accuracy** | **92** | Verified zero duplicates, zero bad quiz keys, original content informed by verified MNN I (1998) TOC; Genki TOC still pending |
| **Data Persistence** | **95** | Dual `localStorage` + `IndexedDB` mirror, v1→v2 migration, quota honesty, JSON Export/Import |
| **Accessibility** | **89** | Semantic landmarks, ARIA labels, high-contrast Light/Dark/Reading themes, keyboard-friendly `<details>`, reduced-motion support |
| **Security** | **95** | `0` npm vulns, `0` unsafe DOM sinks, strict client-only upload allowlist/size cap, no secrets exposed |

---

## 5. Remaining Limitations

1. **Genki Textbook Alignment:** Edition and Table of Contents photos were not yet supplied, so no Genki chapter numbers are mapped.
2. **Audio & Speech:** Uses browser `ja-JP` Web Speech API TTS (no bundled MP3 studio recordings, no fake microphone grading).
3. **Cross-Device Sync:** Progress stays private on the user's device; use **Export/Import JSON** in Settings to move progress between devices.
4. **Main Bundle Split:** Static core data kept in main chunk (~`163 kB` gzipped) for instant offline search; further dynamic data chunking is possible later.
