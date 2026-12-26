import React, { useState, useMemo } from 'react';
import {
  Search, Bookmark, Check, AlertCircle, Shuffle, BookOpen, Volume2, X, Keyboard,
} from 'lucide-react';
import { VOCABULARY, VOCAB_CATEGORIES } from '../data/vocabulary';
import { useApp } from '../context/AppContext';
import { shuffleArray } from '../utils/storage';
import AudioButton from '../components/AudioButton';
import MascotCallout from '../components/MascotCallout';
import QuizEngine from '../components/QuizEngine';

export default function VocabularyPage() {
  const {
    state, toggleBookmark, toggleWordStatus, recordWeakness,
    awardXp, effectiveRomaji, effectiveHinglish, showToast,
  } = useApp();

  const [tab, setTab] = useState('browse'); // browse | practice | typing
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All'); // All | Bookmarked | Known | Difficult
  const [sortBy, setSortBy] = useState('default'); // default | az | diff
  const [shuffledIds, setShuffledIds] = useState(null);
  const [activeWord, setActiveWord] = useState(null);
  const [quizConfig, setQuizConfig] = useState(null);

  // Typing drill state
  const [typingPool, setTypingPool] = useState(() => shuffleArray(VOCABULARY).slice(0, 12));
  const [typeIdx, setTypeIdx] = useState(0);
  const [typeInput, setTypeInput] = useState('');
  const [typeResult, setTypeResult] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = VOCABULARY.filter((v) => {
      if (category !== 'All' && v.category !== category) return false;
      if (difficulty !== 'All' && String(v.difficulty) !== difficulty) return false;
      if (statusFilter === 'Bookmarked' && !state.bookmarks.vocab.includes(v.id)) return false;
      if (statusFilter === 'Known' && !state.vocabKnown.includes(v.id)) return false;
      if (statusFilter === 'Difficult' && !state.vocabDifficult.includes(v.id)) return false;
      if (!q) return true;
      return (
        v.jp.includes(q) || v.reading.includes(q) ||
        v.romaji.toLowerCase().includes(q) || v.en.toLowerCase().includes(q) ||
        v.hinglish.toLowerCase().includes(q)
      );
    });

    if (shuffledIds) {
      const rank = Object.fromEntries(shuffledIds.map((id, i) => [id, i]));
      list = [...list].sort((a, b) => (rank[a.id] ?? 999) - (rank[b.id] ?? 999));
    } else if (sortBy === 'az') {
      list = [...list].sort((a, b) => a.en.localeCompare(b.en));
    } else if (sortBy === 'diff') {
      list = [...list].sort((a, b) => a.difficulty - b.difficulty);
    }
    return list;
  }, [search, category, difficulty, statusFilter, sortBy, shuffledIds, state.bookmarks.vocab, state.vocabKnown, state.vocabDifficult]);

  const startVocabQuiz = (mode) => {
    const pool = filtered.length >= 6 ? shuffleArray(filtered).slice(0, 10) : shuffleArray(VOCABULARY).slice(0, 10);
    const qs = pool.map((target) => {
      const distractors = shuffleArray(VOCABULARY.filter((v) => v.id !== target.id)).slice(0, 3);
      const opts = shuffleArray([target, ...distractors]);
      const ans = opts.findIndex((o) => o.id === target.id);
      if (mode === 'listen') {
        return {
          prompt: 'Listen carefully and choose the English meaning:',
          audioText: target.reading,
          options: opts.map((o) => o.en),
          answer: ans,
          weakKey: `vocab:${target.id}`,
          weakLabel: `${target.jp} (${target.en})`,
          exp: `${target.jp} (${target.reading} · ${target.romaji}) = ${target.en}`,
        };
      }
      if (mode === 'en2jp') {
        return {
          prompt: `Which Japanese word means “${target.en}”?`,
          options: opts.map((o) => `${o.jp} (${o.reading})`),
          answer: ans,
          weakKey: `vocab:${target.id}`,
          weakLabel: `${target.jp} (${target.en})`,
          exp: `${target.jp} reads ${target.reading}. Example: ${target.example.jp}`,
        };
      }
      return {
        bigDisplay: target.jp,
        prompt: `What does ${target.jp} mean?`,
        audioText: target.reading,
        options: opts.map((o) => o.en),
        answer: ans,
        weakKey: `vocab:${target.id}`,
        weakLabel: `${target.jp} (${target.en})`,
        exp: `${target.jp} (${target.reading} · ${target.romaji}) = ${target.en}. ${target.note}`,
      };
    });

    setQuizConfig({
      title: mode === 'listen' ? 'Vocabulary Listening Quiz' : mode === 'en2jp' ? 'English → Japanese Recall' : 'Vocabulary Meaning Quiz',
      questions: qs,
    });
  };

  const checkTyping = (e) => {
    e.preventDefault();
    const cur = typingPool[typeIdx];
    const clean = typeInput.trim().toLowerCase();
    const accepted = [
      cur.reading.toLowerCase(),
      cur.jp.toLowerCase(),
      cur.romaji.toLowerCase(),
      ...cur.romaji.toLowerCase().split('/').map((s) => s.trim()),
    ];
    const ok = accepted.includes(clean);
    setTypeResult(ok);
    recordWeakness(`vocab:${cur.id}`, `${cur.jp} (${cur.en})`, 'vocabulary', ok);
    if (ok) awardXp(5, `Typed ${cur.jp} correctly`);
    else showToast(`Expected: ${cur.reading} (${cur.romaji})`);
  };

  const nextTyping = () => {
    setTypeResult(null);
    setTypeInput('');
    if (typeIdx + 1 >= typingPool.length) {
      setTypingPool(shuffleArray(VOCABULARY).slice(0, 12));
      setTypeIdx(0);
    } else {
      setTypeIdx((i) => i + 1);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Vocabulary Database <span className="jp-sub">ごい</span></h1>
          <p className="page-subtitle">
            {VOCABULARY.length} curated beginner JLPT N5 study words across {VOCAB_CATEGORIES.length} categories with example sentences, readings, usage notes, and Hinglish hints.
          </p>
        </div>
        <span className="chip chip-matcha" style={{ padding: '8px 14px' }}>
          {state.vocabKnown.length} / {VOCABULARY.length} Known
        </span>
      </div>

      <div className="notice notice-info mb-3">
        <span><strong>Honest JLPT Note:</strong> The official JLPT does not publish an exhaustive N5 vocabulary list. This database is a carefully researched, curated beginner study list.</span>
      </div>

      <div className="tabs">
        <button type="button" className={`tab-btn ${tab === 'browse' ? 'active' : ''}`} onClick={() => { setTab('browse'); setQuizConfig(null); }}>Browse ({filtered.length})</button>
        <button type="button" className={`tab-btn ${tab === 'practice' ? 'active' : ''}`} onClick={() => setTab('practice')}>Quizzes & Listening</button>
        <button type="button" className={`tab-btn ${tab === 'typing' ? 'active' : ''}`} onClick={() => setTab('typing')}>Typing Practice</button>
      </div>

      {tab === 'browse' && (
        <div>
          <div className="search-row">
            <div className="search-input-wrap">
              <Search size={16} />
              <input className="input" placeholder="Search Japanese, romaji, English, or Hinglish..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <select className="select" style={{ width: 'auto', minWidth: 165 }} value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
              <option value="All">All Categories</option>
              {VOCAB_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select className="select" style={{ width: 'auto' }} value={difficulty} onChange={(e) => setDifficulty(e.target.value)} aria-label="Filter by difficulty">
              <option value="All">Any Level</option>
              <option value="1">Starter</option>
              <option value="2">Core N5</option>
            </select>
            <select className="select" style={{ width: 'auto' }} value={sortBy} onChange={(e) => { setSortBy(e.target.value); setShuffledIds(null); }} aria-label="Sort vocabulary">
              <option value="default">Default Order</option>
              <option value="az">English A–Z</option>
              <option value="diff">Difficulty</option>
            </select>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShuffledIds(shuffleArray(VOCABULARY).map((v) => v.id))}>
              <Shuffle size={14} /> Shuffle
            </button>
          </div>

          <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
            {['All', 'Bookmarked', 'Known', 'Difficult'].map((sf) => (
              <button key={sf} type="button" className={`filter-chip ${statusFilter === sf ? 'active' : ''}`} onClick={() => setStatusFilter(sf)}>
                {sf}
                {sf === 'Bookmarked' ? ` (${state.bookmarks.vocab.length})` : ''}
                {sf === 'Known' ? ` (${state.vocabKnown.length})` : ''}
                {sf === 'Difficult' ? ` (${state.vocabDifficult.length})` : ''}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 32 }}>
              <p className="text-soft">No words match your filters. Try clearing the search box or switching categories.</p>
            </div>
          ) : (
            <div className="grid-auto">
              {filtered.map((v) => {
                const bookmarked = state.bookmarks.vocab.includes(v.id);
                const known = state.vocabKnown.includes(v.id);
                const difficult = state.vocabDifficult.includes(v.id);
                return (
                  <div
                    key={v.id}
                    className="card card-interactive"
                    style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 6, cursor: 'pointer' }}
                    onClick={() => setActiveWord(v)}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="chip chip-neutral" style={{ fontSize: '0.7rem' }}>{v.category}</span>
                      <div className="flex items-center gap-1">
                        <AudioButton text={v.reading} compact />
                        <button
                          type="button"
                          className={`icon-btn ${bookmarked ? 'active' : ''}`}
                          style={{ width: 30, height: 30 }}
                          onClick={(e) => { e.stopPropagation(); toggleBookmark('vocab', v.id, v.jp); }}
                          aria-label={`Bookmark ${v.jp}`}
                        >
                          <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </div>

                    <div className="jp" style={{ fontSize: '1.55rem', fontWeight: 600 }}>{v.jp}</div>
                    <div className="text-xs text-muted">
                      <span className="jp">{v.reading}</span>
                      {effectiveRomaji && <span> · {v.romaji}</span>}
                    </div>
                    <div className="font-bold">{v.en}</div>
                    {effectiveHinglish && <div className="text-xs text-soft">HI: {v.hinglish}</div>}

                    <div className="flex gap-2 mt-2" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        className={`filter-chip ${known ? 'active' : ''}`}
                        style={{ flex: 1, fontSize: '0.74rem', padding: '5px 8px', background: known ? 'var(--matcha-soft)' : undefined, borderColor: known ? 'var(--matcha)' : undefined, color: known ? 'var(--matcha-deep)' : undefined }}
                        onClick={() => toggleWordStatus('vocab', v.id, 'Known')}
                      >
                        <Check size={12} /> Known
                      </button>
                      <button
                        type="button"
                        className={`filter-chip ${difficult ? 'active' : ''}`}
                        style={{ flex: 1, fontSize: '0.74rem', padding: '5px 8px', background: difficult ? 'var(--danger-soft)' : undefined, borderColor: difficult ? 'var(--danger)' : undefined, color: difficult ? 'var(--danger)' : undefined }}
                        onClick={() => toggleWordStatus('vocab', v.id, 'Difficult')}
                      >
                        <AlertCircle size={12} /> Hard
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'practice' && (
        quizConfig ? (
          <QuizEngine
            title={quizConfig.title}
            questions={quizConfig.questions}
            module="vocabulary"
            onExit={() => setQuizConfig(null)}
          />
        ) : (
          <div>
            <MascotCallout mascot="yuki">
              Quizzes use your currently filtered category ({category}) so you can drill Food, Verbs, Time, or all {VOCABULARY.length} words!
            </MascotCallout>
            <div className="grid-3">
              <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => startVocabQuiz('jp2en')}>
                <BookOpen size={22} color="var(--sakura-deep)" />
                <div className="font-bold mt-2">Japanese → English</div>
                <div className="text-sm text-soft mt-1">10 multiple-choice questions with audio and usage notes.</div>
              </button>
              <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => startVocabQuiz('en2jp')}>
                <Keyboard size={22} color="var(--matcha-deep)" />
                <div className="font-bold mt-2">English → Japanese</div>
                <div className="text-sm text-soft mt-1">Practice active recall from English prompts.</div>
              </button>
              <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => startVocabQuiz('listen')}>
                <Volume2 size={22} color="var(--baby-blue-deep)" />
                <div className="font-bold mt-2">Listening Recognition</div>
                <div className="text-sm text-soft mt-1">Hear Japanese words without seeing kanji first!</div>
              </button>
            </div>
          </div>
        )
      )}

      {tab === 'typing' && (
        <div className="card" style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>
          <span className="chip chip-lavender mb-2">Word {typeIdx + 1} / {typingPool.length}</span>
          <h2 style={{ fontSize: '1.5rem' }}>{typingPool[typeIdx].en}</h2>
          <p className="text-sm text-muted mt-1">{typingPool[typeIdx].category} · {typingPool[typeIdx].pos}</p>
          <div className="mt-3">
            <AudioButton text={typingPool[typeIdx].reading} label="Hint Audio" />
          </div>
          <form onSubmit={checkTyping} className="mt-4 flex flex-col gap-3">
            <input
              className="input jp"
              style={{ textAlign: 'center', fontSize: '1.15rem' }}
              placeholder="Type Hiragana or romaji..."
              value={typeInput}
              onChange={(e) => setTypeInput(e.target.value)}
            />
            {typeResult === null ? (
              <button type="submit" className="btn btn-primary" disabled={!typeInput.trim()}>Check Answer</button>
            ) : (
              <div>
                <div className={`notice mb-3 ${typeResult ? 'notice-success' : 'notice-sakura'}`}>
                  <span>
                    {typeResult ? 'Exact match!' : 'Close!'} <strong>{typingPool[typeIdx].jp}</strong> ({typingPool[typeIdx].reading} · {typingPool[typeIdx].romaji})
                  </span>
                </div>
                <button type="button" className="btn btn-matcha w-full" onClick={nextTyping}>Next Word</button>
              </div>
            )}
          </form>
        </div>
      )}

      {/* Detail Modal */}
      {activeWord && (
        <div className="modal-backdrop" onClick={() => setActiveWord(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 540 }}>
            <div className="modal-header">
              <div>
                <span className="chip chip-lavender mb-2">{activeWord.category} · {activeWord.pos}</span>
                <div className="jp-lg">{activeWord.jp}</div>
                <div className="text-soft">
                  <span className="jp">{activeWord.reading}</span> · {activeWord.romaji}
                </div>
              </div>
              <button type="button" className="icon-btn" onClick={() => setActiveWord(null)} aria-label="Close"><X size={18} /></button>
            </div>
            <div className="btn-group mb-3">
              <AudioButton text={activeWord.reading} />
              <AudioButton text={activeWord.reading} slow />
            </div>
            <div style={{ padding: 14, borderRadius: 14, background: 'var(--bg-subtle)' }} className="mb-3">
              <div className="font-bold" style={{ fontSize: '1.1rem' }}>{activeWord.en}</div>
              <div className="text-sm text-soft mt-1">Hinglish: {activeWord.hinglish}</div>
              <div className="text-xs text-muted mt-1">{activeWord.pron}</div>
            </div>
            <div style={{ padding: 14, borderRadius: 14, background: 'var(--surface-paper)', border: '1px solid var(--border)' }} className="mb-3">
              <div className="text-xs font-bold text-muted mb-1">EXAMPLE SENTENCE</div>
              <div className="flex items-center justify-between gap-2">
                <div className="jp font-bold">{activeWord.example.jp}</div>
                <AudioButton text={activeWord.example.jp} compact />
              </div>
              <div className="text-sm text-soft mt-1">{activeWord.example.en}</div>
            </div>
            <div className="notice notice-warn mb-3">
              <span><strong>Usage Note:</strong> {activeWord.note}</span>
            </div>
            {activeWord.related?.length > 0 && (
              <div className="text-sm text-soft">
                <strong>Related words:</strong> <span className="jp">{activeWord.related.join(' · ')}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
