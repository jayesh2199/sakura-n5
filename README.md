# SakuraN5 (さくらN5) — Complete JLPT N5 Japanese Learning Platform

A calm, cheerful, mobile-first Japanese self-study platform designed for absolute beginners preparing for **JLPT N5**. Styled with a soft Japanese stationery aesthetic (sakura pink, lavender, baby blue, matcha green, cream white, peach, and butter yellow) and four original mascots: **Mochi**, **Yuki**, **Sakura**, and **Sensei**.

> **Important JLPT Accuracy Notice:** The official JLPT does not publish a definitive exhaustive vocabulary, kanji, or grammar syllabus for N5. All word/kanji/grammar lists in SakuraN5 are **curated beginner study references**, exam questions are **100% original practice items**, and practice percentages are **raw self-study scores** (not official scaled JLPT scores).

## Technology Stack

- **Frontend:** React 19 + Vite 8 (JavaScript/JSX)
- **Styling:** Vanilla CSS design system (`src/index.css`) with Light, Dark, and Comfortable Reading (Washi Sepia) themes
- **Icons:** `lucide-react`
- **Fonts:** Google Fonts (`Nunito`, `Zen Maru Gothic`, `Noto Sans JP`) with graceful Japanese fallbacks
- **Audio:** Browser Web Speech API (`ja-JP`) with slow playback toggle and honest fallback notices
- **Storage & Offline:** Local-first `localStorage` persistence + SM-2 inspired Spaced Repetition + PWA `manifest.json` & Service Worker (`public/sw.js`)

## Setup & Run Instructions

```bash
cd sakura-n5
npm install
npm run dev
```

To build for production and test offline service worker caching:

```bash
npm run build
npm run preview
```

## Learning Modules Included

1. **Home** — Hero banner, daily XP goal, streak, daily curated Word/Kanji/Grammar picks, module progress bars, and guided learning path.
2. **Hiragana Master Course (`あ`)** — All 46 basic characters, 25 dakuten/handakuten, 33 yōon combinations, pronunciation rules, confused pairs, stroke-order sequence guides, interactive drawing canvas, and 6 practice modes (Recognition, Recall, Audio, Matching, Timed Speed Quiz, Writing Pad).
3. **Katakana Master Course (`ア`)** — Complete 46 basic, 25 dakuten/handakuten, 36 yōon/loanword combos, long-vowel mark `ー`, confused-pair tricks (`シ/ツ`, `ン/ソ`), audio, drawing canvas, and full quizzes.
4. **Vocabulary Database (`ごい`)** — 186 curated N5 words across 20 categories with kanji, hiragana reading, romaji, English meaning, optional Hinglish hint, part of speech, usage notes, natural example sentences, search/filter/sort/shuffle, bookmarks, known/difficult tracking, MCQ/Listening quizzes, and typing drill.
5. **Kanji Learning Centre (`かんじ`)** — 92 curated N5 kanji across 10 categories with onyomi, kunyomi, stroke count, radical, component breakdown, memory mnemonic, common compounds, similar-kanji warnings, tracing canvas, and 4 quiz modes.
6. **Grammar Course (`ぶんぽう`)** — 27 structured lessons covering foundations (word order, `です`, `ます`), all **15 essential particles** (`は が を に へ で と も の から まで か ね よ や`), and core N5 patterns (`これ/それ/あれ`, `あります/います`, い/な-adjectives, verb groups, て-form, permission/prohibition, たい/ませんか/ましょう, comparisons & conjunctions), totaling 135 example sentences with breakdowns, Hinglish tips, and mini quizzes.
7. **Sentence Builder (`さくぶん`)** — 18 interactive word/particle tile puzzles with multiple valid accepted word orders, hints, audio, and grammar explanations.
8. **Reading Practice (`どっかい`)** — 6 graded passages (Level 1 Hiragana through Level 6 N5 paragraph) with tappable dictionary popovers, reading/romaji/translation toggles, notes, and comprehension quizzes.
9. **Listening Centre (`ちょうかい`)** — 18 exercises across 6 categories with TTS playback, slow mode, replay, hidden transcript toggle before attempt, and honest text-mode fallback.
10. **Pronunciation & Speaking (`はつおん`)** — Vowel/consonant guides, mora timing, beginner pitch awareness, 10 repeat-after-audio shadowing phrases, and honest no-fake-mic notice.
11. **Writing & Conversations (`かいわ`)** — Script tracing studio (Hiragana/Katakana/Kanji), 8 spelling/particle drills, and 10 everyday beginner dialogues.
12. **Flashcards & SRS (`たんごちょう`)** — 3D flip cards across 9 decks (Due, Vocab, Hiragana, Katakana, Kanji, Grammar, Sentences, Difficult, Bookmarked) using SM-2 scheduling (`Again`, `Difficult`, `Good`, `Easy`).
13. **JLPT N5 Exam Centre (`しけん`)** — Official timing reference (`20m + 40m + 30m`) + 25 original practice questions across 3 timed sections with question navigator, review mode, and score analysis.
14. **Progress Dashboard (`しんちょく`)** — Real module completion bars, 7-day SVG XP bar chart, quiz accuracy, badges, weakness detector, and personalized recommendations.
15. **Dictionary & Bookmarks (`じしょ`)** — Global search across all content modules, filters, bookmarks tab, and clearable search history.
16. **Settings (`せってい`)** — Light/Dark/Reading themes, 5 learning modes (`Beginner`, `Immersion`, `Revision`, `Quiz`, `Challenge`), display toggles, audio rate + voice check, daily goal slider, reduced motion, and confirmed two-step progress reset.
