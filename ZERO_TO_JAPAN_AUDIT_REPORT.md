# ZERO TO JAPAN — Audit, Security, 1,351 Vocabulary & QA Report

**Date:** 2026-12-29  
**Live URL:** https://jayesh2199.github.io/sakura-n5/  
**Git Backup Checkpoint:** `backup-pre-1200` (`c643516`)

---

## 1. Issue Checklist & Repairs

### CRITICAL
- **C1 — Vocabulary Database Below 1,200:** Expanded from 226 entries to **1,351 genuine, distinct Japanese words** across 20 categories (931 N5 Core Study + 420 Beginner Supplementary) backed by `src/data/vocabulary_data.json`. Preserved legacy IDs `v1`–`v226` so existing user progress is untouched. Verified with `npm run validate:vocab` (`0` errors, `0` duplicate IDs/headwords, `0` missing Devanagari Hindi meanings or JP/EN/HI examples).

### HIGH
- **H1 — Security & Child-Safe Hardening:**
  - Added strict Content Security Policy (`default-src 'self'`, `script-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`) and `referrer="no-referrer"` in `index.html`.
  - Created `src/utils/security.js`: plain-text control-char sanitizer, basename/traversal filename sanitizer, prototype-pollution key stripper (`__proto__`, `constructor`, `prototype`), safe URL validator, and upload magic-byte verification (`%PDF-`, ZIP/PK for PPTX, OLE for PPT, NUL-byte block for TXT/MD).
  - Hardened `src/utils/storage.js`: strict allowlists/bounds on `settings`, array string deduplication & type filtering, `mistakes` sanitization, `dailyLog` pruning (>365 days), 2 MB import size cap, backward compatibility for both `'ZeroToJapan'` and `'SakuraN5'` backup JSONs.
  - Hardened `src/utils/auth.js`: strict account record schema validation on load + 256-character password cap to avoid client-side PBKDF2 slowdown.
  - Verified `npm audit --audit-level=low` = `0 vulnerabilities`, zero `dangerouslySetInnerHTML`/`innerHTML`/`eval`/analytics trackers.
- **H2 — Timed Quiz Save Bug (`QuizEngine.jsx`):** Fixed bug where timed quiz expiration set `finished=true` without calling `finishQuiz()`, causing scores/XP/mistakes not to be saved.
- **H3 — Vocabulary DOM Performance (`VocabularyPage.jsx`):** Added **48-per-page pagination** so only 48 word cards mount at once out of 1,351 words.
- **H4 — Brand Consistency:** Updated visible branding to **ZERO TO JAPAN (`さくらN5`)** while keeping repository path `/sakura-n5/` and `sakura_n5_*` storage keys for zero data/link loss.
- **H5 — Flashcards (`FlashcardsPage.jsx`):** Added 20-category dropdown, Previous/Next buttons, clear `Know This Word (1–3d+)` / `Need More Practice (~10m)` buttons, Hindi meaning on back, and keyboard flip (`Enter`/`Space`).
- **H6 — Modal & Keyboard Accessibility:** Added `role="dialog"`, `aria-modal="true"`, `Escape` close handlers across Search, Onboarding, Auth, Vocabulary, Kanji, Kana (`KanaCoursePage` fixed after live QA catch!), Resource preview, and mobile sidebar.

### MEDIUM
- **M1 — Beginner Guidance & Hindi Support:** Added `showGuidance` (default `true`) and `showHindi` (default `true`) toggles in Settings, clear beginner guidance banners on Home/Vocabulary/Flashcards, Devanagari font loading (`Noto Sans Devanagari`), and visible Hindi/Hinglish explanations on Grammar lessons.
- **M2 — Child-Friendly Privacy Card (`SettingsPage.jsx`):** Explicit plain-English guarantee (no phone/address/GPS, no public chats/leaderboards, no ads/trackers, local-only data).
- **M3 — PWA Icons & SW v5:** Generated true `192x192`, `512x512`, and `maskable 512x512` PNG icons (replacing mismatched `420x420` JPEG declaration), updated `public/manifest.json`, and bumped `public/sw.js` to `zero-to-japan-v5`.
- **M4 — WCAG 2.2 AA Contrast & Motion:** Added `.skip-link`, `:focus-visible` outlines, `@media (prefers-reduced-motion: reduce)`, `aria-current="page"`, `aria-expanded`, keyboard-accessible tappable words in Reading, and darkened/lightened `--text-muted` across Light/Dark/Sepia themes.
- **M5 — Route Allowlist & Smart Revision Breakdown:** Added `VALID_PAGES` allowlist in `AppContext.jsx` and **Smart Revision Status** (New / Learning / Difficult / Due / Mastered) across 1,351 words in `DashboardPage.jsx`.

### LOW
- Export backup filename updated to `zero-to-japan-backup-YYYY-MM-DD.json`.
- Removed impure `Date.now()` render warning in `FlashcardsPage` and `DashboardPage`.
- Split Vite chunks (`vocab-db`: `131.63 kB` gzip, `vendor-react`: `65.60 kB` gzip, `vendor-icons`: `10.05 kB` gzip).

---

## 2. Testing & Verification Results

- **Automated Vocabulary Validation (`npm run validate:vocab`):** PASS (`1,351` entries, `0` errors).
- **Automated Security, Persistence, SRS & Auth Suite (20 assertions in Node):** PASS (XSS/traversal/URL/prototype-pollution/magic-byte checks, legacy SakuraN5 import, corrupt JSON backup recovery, double-corrupt graceful fallback, SM-2 intervals, malformed accounts filter, >256 char password cap, 365-day log pruning).
- **Lint (`npm run lint`):** `0 errors`, `6 warnings` (React Compiler hints / Fast Refresh).
- **Dependency Audit (`npm audit --audit-level=low`):** `0 vulnerabilities`.
- **Production Build (`npm run build`):** PASS (`~583ms`, zero warnings).
- **Live Browser QA (`https://jayesh2199.github.io/sakura-n5/`):**
  - First load, `ZERO TO JAPAN` branding, Onboarding modal & Skip: PASS
  - Zero CSP violations, zero JS exceptions, zero 404s (excluding sandbox-blocked Google Fonts egress): PASS
  - Vocabulary Explorer (`1,351` words, 48 cards/page DOM, Hindi `पानी` search → 11 matches, Page 2, word detail modal JP/EN/HI + `Escape`, Known/Bookmark): PASS
  - Smart Flashcards (20-category dropdown, Animals deck, Hindi+EN answer, Prev/Next, `Know This Word` → Reviews 1, +3 XP): PASS
  - 10-Q Vocabulary Quiz completion (+12 XP, Mistakes badge `7`): PASS
  - Grammar Lesson 1 (`What you will learn:` + `Hindi / Hinglish Explanation:`): PASS
  - Reading page load: PASS
  - Dashboard Smart Revision (`1349 New / 1 Learning / 1 Mastered`): PASS
  - Settings Child-Friendly Privacy card, toggles, Dark/Sepia/Light theme switch: PASS
  - Reload persistence (XP, Known, Bookmark, Sepia theme survived): PASS
  - Responsive zero-overflow (`360px`, `393px`, `430px`, `768px`, `1280px`): PASS
  - **Caught & Fixed in Follow-Up:** `KanaCoursePage.jsx` Escape key close handler (dropped during an earlier parallel edit) + `SettingsPage.jsx` backup filename + `ResourceLibraryPage.jsx` brand copy.

### Honest Limitations
- Corrupted `localStorage` recovery was verified thoroughly via Node unit tests (the isolated `webview_browser` sandbox does not permit direct `page.evaluate()` `localStorage` injection).
- Local accounts are private to each browser/device (not cloud-synced across devices — use JSON Export/Import to move progress).
- Audio relies on browser/OS `ja-JP` speech synthesis (not human studio recordings).
- *Genki* textbook TOC has not been supplied, so no chapter mapping is claimed.
- `src/App.css` remains unused legacy scaffold file (harmless, not imported).
