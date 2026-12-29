import React, { useState, useMemo } from 'react';
import { Shuffle, RotateCcw, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { HIRAGANA_BASIC } from '../data/hiragana';
import { KATAKANA_BASIC } from '../data/katakana';
import { VOCABULARY, VOCAB_CATEGORIES } from '../data/vocabulary';
import { KANJI_LIST } from '../data/kanji';
import { GRAMMAR_LESSONS } from '../data/grammar';
import { SENTENCE_PUZZLES } from '../data/sentenceBuilder';
import { shuffleArray } from '../utils/storage';
import { useApp } from '../context/AppContext';
import AudioButton from '../components/AudioButton';
import MascotCallout from '../components/MascotCallout';

export default function FlashcardsPage() {
  const { state, rateSrsCard, effectiveRomaji, effectiveHindi, effectiveHinglish, effectiveGuidance } = useApp();
  const [deckType, setDeckType] = useState('vocab');
  const [vocabCat, setVocabCat] = useState('All');
  const [flipped, setFlipped] = useState(false);
  const [idx, setIdx] = useState(0);
  const [shuffledOrder, setShuffledOrder] = useState(null);
  const [sessionCount, setSessionCount] = useState(0);
  const [nowTs] = useState(() => Date.now());

  const allCards = useMemo(() => {
    const hira = HIRAGANA_BASIC.map((h) => ({ id: `h:${h.char}`, type: 'hiragana', front: h.char, sub: 'Hiragana', backMain: h.romaji, backExtra: h.mnemonic, audio: h.char }));
    const kata = KATAKANA_BASIC.map((k) => ({ id: `k:${k.char}`, type: 'katakana', front: k.char, sub: 'Katakana', backMain: k.romaji, backExtra: k.mnemonic, audio: k.char }));
    const vocab = VOCABULARY.map((v) => ({
      id: `v:${v.id}`,
      type: 'vocab',
      category: v.category,
      front: v.jp,
      sub: v.category,
      backMain: v.en,
      backHi: v.hi,
      reading: v.reading,
      romaji: v.romaji,
      backExtra: `${v.example.jp} — ${v.example.en}${effectiveHinglish && v.hinglish ? ` (${v.hinglish})` : ''}`,
      audio: v.reading,
    }));
    const kanji = KANJI_LIST.map((k) => ({ id: `kj:${k.id}`, type: 'kanji', front: k.char, sub: `Kanji · ${k.strokes} str.`, backMain: k.meaning, reading: [...k.onyomi, ...k.kunyomi].join('・'), backExtra: k.mnemonic, audio: k.kunyomi[0]?.replace('-', '') || k.char }));
    const gram = GRAMMAR_LESSONS.map((g) => ({ id: `g:${g.id}`, type: 'grammar', front: g.title, sub: g.category, backMain: g.formula, backExtra: g.keyTakeaway }));
    const sent = SENTENCE_PUZZLES.map((s) => ({ id: `s:${s.id}`, type: 'sentence', front: s.jp, sub: s.level, backMain: s.en, reading: s.reading, romaji: s.romaji, backExtra: s.exp, audio: s.jp }));
    return [...hira, ...kata, ...vocab, ...kanji, ...gram, ...sent];
  }, [effectiveHinglish]);

  const deckCards = useMemo(() => {
    let pool = [];
    if (deckType === 'due') {
      pool = allCards.filter((c) => state.srsCards[c.id] && state.srsCards[c.id].dueDate <= nowTs);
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
    } else if (deckType === 'vocab') {
      pool = allCards.filter((c) => c.type === 'vocab' && (vocabCat === 'All' || c.category === vocabCat));
    } else {
      pool = allCards.filter((c) => c.type === deckType);
    }
    if (shuffledOrder) {
      const rank = new Map(shuffledOrder.map((id, i) => [id, i]));
      return [...pool].sort((a, b) => (rank.get(a.id) ?? 9999) - (rank.get(b.id) ?? 9999));
    }
    return pool;
  }, [deckType, vocabCat, allCards, state.srsCards, state.vocabDifficult, state.bookmarks, shuffledOrder, nowTs]);

  const safeIdx = deckCards.length > 0 ? idx % deckCards.length : 0;
  const current = deckCards[safeIdx];
  const dueCount = useMemo(
    () => allCards.filter((c) => state.srsCards[c.id] && state.srsCards[c.id].dueDate <= nowTs).length,
    [allCards, state.srsCards, nowTs]
  );
  const reviewedTotal = state.reviewHistory.length;

  const rate = (rating) => {
    if (!current) return;
    rateSrsCard(current.id, current.type, rating);
    setSessionCount((c) => c + 1);
    setFlipped(false);
    setTimeout(() => setIdx((i) => (i + 1) % Math.max(1, deckCards.length)), 140);
  };

  const goPrev = () => {
    setFlipped(false);
    setIdx((i) => (i - 1 + deckCards.length) % deckCards.length);
  };

  const goNext = () => {
    setFlipped(false);
    setIdx((i) => (i + 1) % deckCards.length);
  };

  const handleShuffle = () => {
    setShuffledOrder(shuffleArray(deckCards.map((c) => c.id)));
    setIdx(0);
    setFlipped(false);
  };

  const decks = [
    { id: 'due', label: `Due (${dueCount})` },
    { id: 'vocab', label: `Vocabulary (${VOCABULARY.length})` },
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
          <h1 className="page-title">Smart Flashcards <span className="jp-sub">たんごちょう</span></h1>
          <p className="page-subtitle">
            Flip cards to study reading, Romaji, English, Hindi (<span className="hi">हिंदी</span>), and examples — cards you need practice with come back sooner!
          </p>
        </div>
        <div className="flex gap-2">
          <span className="chip chip-sakura">Due: {dueCount}</span>
          <span className="chip chip-matcha">Reviews: {reviewedTotal}</span>
        </div>
      </div>

      {effectiveGuidance && (
        <div className="notice notice-sakura mb-3">
          <Sparkles size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
          <span><strong>How it works:</strong> Tap the card (or press <strong>Show Answer</strong>). Pick <em>Need more practice</em> if unsure, or <em>Know this word</em> when you got it!</span>
        </div>
      )}

      <div className="flex gap-2 mb-3" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
        {decks.map((d) => (
          <button
            key={d.id}
            type="button"
            className={`filter-chip ${deckType === d.id ? 'active' : ''}`}
            onClick={() => { setDeckType(d.id); setShuffledOrder(null); setIdx(0); setFlipped(false); }}
          >
            {d.label}
          </button>
        ))}
        {deckType === 'vocab' && (
          <select
            className="select"
            style={{ width: 'auto', minWidth: 185 }}
            aria-label="Choose vocabulary category for flashcards"
            value={vocabCat}
            onChange={(e) => { setVocabCat(e.target.value); setShuffledOrder(null); setIdx(0); setFlipped(false); }}
          >
            <option value="All">All 20 Categories</option>
            {VOCAB_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        )}
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleShuffle}>
          <Shuffle size={14} aria-hidden="true" /> Shuffle
        </button>
      </div>

      {!current ? (
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <MascotCallout mascot="mochi">
            {deckType === 'due'
              ? 'All caught up! No cards are due right now. Try studying a Vocabulary, Kanji, or Hiragana deck!'
              : deckType === 'bookmarked'
              ? 'You have not bookmarked any items yet. Tap the bookmark icon inside Vocabulary, Kanji, or Grammar to build your personal deck!'
              : 'No cards in this deck yet.'}
          </MascotCallout>
          <button type="button" className="btn btn-primary" onClick={() => setDeckType('vocab')}>Switch to Vocabulary Deck</button>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-3" style={{ maxWidth: 540, margin: '0 auto 12px' }}>
            <span className="text-sm font-bold text-muted">Card {safeIdx + 1} / {deckCards.length}</span>
            <span className="text-xs text-soft">Reviewed this session: {sessionCount}</span>
          </div>

          <div className="flashcard-scene">
            <div
              className={`flashcard-3d ${flipped ? 'flipped' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={flipped ? 'Flashcard answer side. Press Enter or Space to flip back.' : 'Flashcard front side. Press Enter or Space to show answer.'}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped((f) => !f); } }}
            >
              <div className="flashcard-face">
                <span className="chip chip-lavender">{current.sub}</span>
                <div className="jp" style={{ fontSize: current.front.length > 10 ? '1.35rem' : current.front.length > 4 ? '2.1rem' : '3.6rem', fontWeight: 600 }}>
                  {current.front}
                </div>
                {current.audio && <AudioButton text={current.audio} label="Hear Hint" />}
                <span className="text-xs text-muted mt-2">Tap card (or press Space) to reveal answer</span>
              </div>

              <div className="flashcard-face flashcard-back">
                <span className="chip chip-matcha">{current.sub}</span>
                <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{current.backMain}</div>
                {effectiveHindi && current.backHi && <div className="text-sm hi" style={{ fontWeight: 600 }}>{current.backHi}</div>}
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

          <div className="flex items-center justify-between gap-2 mb-3" style={{ maxWidth: 540, margin: '0 auto 12px' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={goPrev}>
              <ChevronLeft size={15} /> Previous
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setFlipped((f) => !f)}>
              <RotateCcw size={15} /> {flipped ? 'Show Front' : 'Show Answer'}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={goNext}>
              Next <ChevronRight size={15} />
            </button>
          </div>

          {flipped && (
            <div className="grid-2" style={{ maxWidth: 540, margin: '0 auto', gap: 10 }}>
              <button
                type="button"
                className="btn"
                style={{ background: 'var(--danger-soft)', color: 'var(--danger)', borderColor: 'var(--danger)' }}
                onClick={() => rate('again')}
              >
                Need More Practice (~10m)
              </button>
              <button
                type="button"
                className="btn btn-matcha"
                onClick={() => rate('good')}
              >
                Know This Word (1–3d+)
              </button>
              <button
                type="button"
                className="btn btn-sm"
                style={{ background: 'var(--peach-soft)', color: 'var(--peach-deep)', borderColor: 'var(--peach)' }}
                onClick={() => rate('difficult')}
              >
                A Bit Tricky (~1d)
              </button>
              <button
                type="button"
                className="btn btn-sm"
                style={{ background: 'var(--baby-blue-soft)', color: 'var(--baby-blue-deep)', borderColor: 'var(--baby-blue)' }}
                onClick={() => rate('easy')}
              >
                Super Easy (4–7d+)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
