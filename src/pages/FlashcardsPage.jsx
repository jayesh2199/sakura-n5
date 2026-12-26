import React, { useState, useMemo } from 'react';
import { Shuffle, RotateCcw, Bookmark } from 'lucide-react';
import { HIRAGANA_BASIC } from '../data/hiragana';
import { KATAKANA_BASIC } from '../data/katakana';
import { VOCABULARY } from '../data/vocabulary';
import { KANJI_LIST } from '../data/kanji';
import { GRAMMAR_LESSONS } from '../data/grammar';
import { SENTENCE_PUZZLES } from '../data/sentenceBuilder';
import { shuffleArray } from '../utils/storage';
import { useApp } from '../context/AppContext';
import AudioButton from '../components/AudioButton';
import MascotCallout from '../components/MascotCallout';

export default function FlashcardsPage() {
  const { state, rateSrsCard, effectiveRomaji, effectiveHinglish } = useApp();
  const [deckType, setDeckType] = useState('vocab');
  const [flipped, setFlipped] = useState(false);
  const [idx, setIdx] = useState(0);
  const [shuffleKey, setShuffleKey] = useState(0);
  const [sessionCount, setSessionCount] = useState(0);

  const allCards = useMemo(() => {
    const hira = HIRAGANA_BASIC.map((h) => ({ id: `h:${h.char}`, type: 'hiragana', front: h.char, sub: 'Hiragana', backMain: h.romaji, backExtra: h.mnemonic, audio: h.char }));
    const kata = KATAKANA_BASIC.map((k) => ({ id: `k:${k.char}`, type: 'katakana', front: k.char, sub: 'Katakana', backMain: k.romaji, backExtra: k.mnemonic, audio: k.char }));
    const vocab = VOCABULARY.map((v) => ({ id: `v:${v.id}`, type: 'vocab', front: v.jp, sub: v.category, backMain: v.en, reading: v.reading, romaji: v.romaji, backExtra: effectiveHinglish ? `${v.hinglish} · ${v.example.jp}` : v.example.jp, audio: v.reading }));
    const kanji = KANJI_LIST.map((k) => ({ id: `kj:${k.id}`, type: 'kanji', front: k.char, sub: `Kanji · ${k.strokes} str.`, backMain: k.meaning, reading: [...k.onyomi, ...k.kunyomi].join('・'), backExtra: k.mnemonic, audio: k.kunyomi[0]?.replace('-', '') || k.char }));
    const gram = GRAMMAR_LESSONS.map((g) => ({ id: `g:${g.id}`, type: 'grammar', front: g.title, sub: g.category, backMain: g.formula, backExtra: g.keyTakeaway }));
    const sent = SENTENCE_PUZZLES.map((s) => ({ id: `s:${s.id}`, type: 'sentence', front: s.jp, sub: s.level, backMain: s.en, reading: s.reading, romaji: s.romaji, backExtra: s.exp, audio: s.jp }));
    return [...hira, ...kata, ...vocab, ...kanji, ...gram, ...sent];
  }, [effectiveHinglish]);

  const deckCards = useMemo(() => {
    let pool = [];
    const now = Date.now();
    if (deckType === 'due') {
      pool = allCards.filter((c) => state.srsCards[c.id] && state.srsCards[c.id].dueDate <= now);
    } else if (deckType === 'difficult') {
      pool = allCards.filter((c) => {
        const s = state.srsCards[c.id];
        return s?.lastRating === 'again' || s?.lastRating === 'difficult' || state.vocabDifficult.includes(c.id.replace('v:', ''));
      });
    } else if (deckType === 'bookmarked') {
      pool = allCards.filter((c) => {
        if (c.type === 'vocab') return state.bookmarks.vocab.includes(c.id.replace('v:', ''));
        if (c.type === 'kanji') return state.bookmarks.kanji.includes(c.id.replace('kj:', ''));
        if (c.type === 'grammar') return state.bookmarks.grammar.includes(c.id.replace('g:', ''));
        return false;
      });
    } else {
      pool = allCards.filter((c) => c.type === deckType);
    }
    return shuffleKey > 0 ? shuffleArray(pool) : pool;
  }, [deckType, allCards, state.srsCards, state.vocabDifficult, state.bookmarks, shuffleKey]);

  const current = deckCards[idx % Math.max(1, deckCards.length)];
  const dueCount = allCards.filter((c) => state.srsCards[c.id] && state.srsCards[c.id].dueDate <= Date.now()).length;
  const reviewedTotal = state.reviewHistory.length;

  const rate = (rating) => {
    if (!current) return;
    rateSrsCard(current.id, current.type, rating);
    setSessionCount((c) => c + 1);
    setFlipped(false);
    setTimeout(() => setIdx((i) => (i + 1) % deckCards.length), 140);
  };

  const decks = [
    { id: 'due', label: `Due (${dueCount})` },
    { id: 'vocab', label: 'Vocabulary' },
    { id: 'hiragana', label: 'Hiragana' },
    { id: 'katakana', label: 'Katakana' },
    { id: 'kanji', label: 'Kanji' },
    { id: 'grammar', label: 'Grammar' },
    { id: 'sentence', label: 'Sentences' },
    { id: 'difficult', label: 'Difficult' },
    { id: 'bookmarked', label: 'Bookmarked' },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Flashcards & Spaced Repetition <span className="jp-sub">たんごちょう</span></h1>
          <p className="page-subtitle">
            Review cards using SM-2 inspired scheduling: rate each card honestly so difficult items return sooner and easy ones rest longer!
          </p>
        </div>
        <div className="flex gap-2">
          <span className="chip chip-sakura">Due: {dueCount}</span>
          <span className="chip chip-matcha">Reviews: {reviewedTotal}</span>
        </div>
      </div>

      <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
        {decks.map((d) => (
          <button key={d.id} type="button" className={`filter-chip ${deckType === d.id ? 'active' : ''}`} onClick={() => { setDeckType(d.id); setIdx(0); setFlipped(false); }}>
            {d.label}
          </button>
        ))}
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setShuffleKey((k) => k + 1); setIdx(0); setFlipped(false); }}>
          <Shuffle size={14} /> Shuffle
        </button>
      </div>

      {!current ? (
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <MascotCallout mascot="mochi">
            {deckType === 'due'
              ? 'All caught up! No cards are due right now. Try studying a Vocabulary, Kanji, or Hiragana deck!'
              : deckType === 'bookmarked'
              ? 'You haven’t bookmarked any items yet. Tap the bookmark icon inside Vocabulary, Kanji, or Grammar to build your personal deck!'
              : 'No cards in this deck yet.'}
          </MascotCallout>
          <button type="button" className="btn btn-primary" onClick={() => setDeckType('vocab')}>Switch to Vocabulary Deck</button>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-3" style={{ maxWidth: 540, margin: '0 auto 12px' }}>
            <span className="text-sm font-bold text-muted">Card {(idx % deckCards.length) + 1} / {deckCards.length}</span>
            <span className="text-xs text-soft">Reviewed this session: {sessionCount}</span>
          </div>

          <div className="flashcard-scene">
            <div className={`flashcard-3d ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped((f) => !f)}>
              <div className="flashcard-face">
                <span className="chip chip-lavender">{current.sub}</span>
                <div className="jp" style={{ fontSize: current.front.length > 10 ? '1.35rem' : current.front.length > 4 ? '2.1rem' : '3.6rem', fontWeight: 600 }}>
                  {current.front}
                </div>
                {current.audio && <AudioButton text={current.audio} label="Hear Hint" />}
                <span className="text-xs text-muted mt-2">Tap card to flip & reveal answer</span>
              </div>

              <div className="flashcard-face flashcard-back">
                <span className="chip chip-matcha">{current.sub}</span>
                <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{current.backMain}</div>
                {current.reading && (
                  <div className="text-sm jp">
                    {current.reading}
                    {effectiveRomaji && current.romaji && <span> · {current.romaji}</span>}
                  </div>
                )}
                {current.backExtra && <div className="text-xs text-soft mt-1" style={{ maxWidth: '42ch' }}>{current.backExtra}</div>}
                {current.audio && <AudioButton text={current.audio} compact />}
                {state.srsCards[current.id] && (
                  <div className="text-xs text-muted">
                    Interval: {state.srsCards[current.id].interval}d · Ease: {state.srsCards[current.id].ease}
                  </div>
                )}
              </div>
            </div>
          </div>

          {flipped ? (
            <div className="grid-4" style={{ maxWidth: 540, margin: '0 auto' }}>
              <button type="button" className="btn" style={{ background: 'var(--danger-soft)', color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={() => rate('again')}>
                Again<span className="text-xs" style={{ display: 'none' }}>10m</span>
              </button>
              <button type="button" className="btn" style={{ background: 'var(--peach-soft)', color: 'var(--peach-deep)', borderColor: 'var(--peach)' }} onClick={() => rate('difficult')}>
                Difficult
              </button>
              <button type="button" className="btn" style={{ background: 'var(--baby-blue-soft)', color: 'var(--baby-blue-deep)', borderColor: 'var(--baby-blue)' }} onClick={() => rate('good')}>
                Good
              </button>
              <button type="button" className="btn btn-matcha" onClick={() => rate('easy')}>
                Easy
              </button>
            </div>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <button type="button" className="btn btn-primary" onClick={() => setFlipped(true)}>
                <RotateCcw size={16} /> Show Answer
              </button>
            </div>
          )}
          <div className="text-xs text-muted mt-3" style={{ textAlign: 'center' }}>
            Again → ~10 min · Difficult → ~1 day · Good → 1–3+ days · Easy → 4–7+ days
          </div>
        </div>
      )}
    </div>
  );
}
