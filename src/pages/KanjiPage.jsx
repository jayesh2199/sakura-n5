import React, { useState, useMemo, useEffect } from 'react';
import { Bookmark, Check, AlertCircle, X, BookMarked, Layers } from 'lucide-react';
import { KANJI_LIST, KANJI_CATEGORIES } from '../data/kanji';
import { useApp } from '../context/AppContext';
import { shuffleArray } from '../utils/storage';
import AudioButton from '../components/AudioButton';
import DrawingCanvas from '../components/DrawingCanvas';
import MascotCallout from '../components/MascotCallout';
import QuizEngine from '../components/QuizEngine';

export default function KanjiPage() {
  const { state, toggleBookmark, toggleWordStatus } = useApp();
  const [tab, setTab] = useState('browse'); // browse | practice
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [quizConfig, setQuizConfig] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return KANJI_LIST.filter((k) => {
      if (category !== 'All' && k.category !== category) return false;
      if (!q) return true;
      return k.char === q || k.meaning.toLowerCase().includes(q) || k.romaji.toLowerCase().includes(q) || k.readings.some((r) => r.includes(q));
    });
  }, [category, search]);

  const startQuiz = (mode) => {
    const pool = shuffleArray(filtered.length >= 6 ? filtered : KANJI_LIST).slice(0, 10);
    const qs = pool.map((target) => {
      const distractors = shuffleArray(KANJI_LIST.filter((k) => k.char !== target.char)).slice(0, 3);
      const opts = shuffleArray([target, ...distractors]);
      const ans = opts.findIndex((o) => o.char === target.char);

      if (mode === 'reading') {
        const readStr = (k) => k.kunyomi[0] || k.onyomi[0] || k.romaji;
        return {
          bigDisplay: target.char,
          prompt: `Choose a common reading of ${target.char} (${target.meaning}):`,
          options: opts.map((o) => readStr(o)),
          answer: ans,
          weakKey: `kanji:${target.char}`,
          weakLabel: `Kanji ${target.char} (${target.meaning})`,
          exp: `${target.char}: On = ${target.onyomi.join('・') || '—'}, Kun = ${target.kunyomi.join('・') || '—'}.`,
        };
      }
      if (mode === 'missing') {
        const v = target.vocab[0] || { word: target.char, reading: target.romaji, meaning: target.meaning };
        return {
          prompt: `Which kanji means “${target.meaning}” (used in ${v.reading})?`,
          options: opts.map((o) => o.char),
          answer: ans,
          weakKey: `kanji:${target.char}`,
          weakLabel: `Kanji ${target.char} (${target.meaning})`,
          exp: `${target.char} = ${target.meaning}. Mnemonic: ${target.mnemonic}`,
        };
      }
      return {
        bigDisplay: target.char,
        prompt: `What is the meaning of ${target.char}?`,
        options: opts.map((o) => o.meaning),
        answer: ans,
        weakKey: `kanji:${target.char}`,
        weakLabel: `Kanji ${target.char} (${target.meaning})`,
        exp: `${target.char} = ${target.meaning}. ${target.mnemonic}`,
      };
    });

    setQuizConfig({
      title: mode === 'reading' ? 'Kanji Reading Quiz' : mode === 'missing' ? 'Meaning → Kanji Quiz' : 'Kanji Meaning Quiz',
      questions: qs,
      timedSeconds: mode === 'timed' ? 90 : 0,
    });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Kanji Learning Centre <span className="jp-sub">かんじ</span></h1>
          <p className="page-subtitle">
            {KANJI_LIST.length} researched beginner/N5 kanji grouped by topic with radicals, components, readings, mnemonics, similar kanji alerts, and a tracing canvas.
          </p>
        </div>
        <span className="chip chip-lavender" style={{ padding: '8px 14px' }}>
          {state.kanjiKnown.length} / {KANJI_LIST.length} Known
        </span>
      </div>

      <div className="notice notice-info mb-3">
        <span><strong>Study Reference Notice:</strong> There is no single official exhaustive JLPT N5 kanji list. This collection is a curated beginner reference covering essential everyday kanji.</span>
      </div>

      <div className="tabs">
        <button type="button" className={`tab-btn ${tab === 'browse' ? 'active' : ''}`} onClick={() => { setTab('browse'); setQuizConfig(null); }}>Browse Kanji ({filtered.length})</button>
        <button type="button" className={`tab-btn ${tab === 'practice' ? 'active' : ''}`} onClick={() => setTab('practice')}>Kanji Quizzes</button>
      </div>

      {tab === 'browse' && (
        <div>
          <div className="search-row">
            <input className="input" style={{ maxWidth: 320 }} placeholder="Search kanji, meaning, or reading..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
              {['All', ...KANJI_CATEGORIES].map((cat) => (
                <button key={cat} type="button" className={`filter-chip ${category === cat ? 'active' : ''}`} onClick={() => setCategory(cat)}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-auto">
            {filtered.map((k) => {
              const known = state.kanjiKnown.includes(k.id);
              const hard = state.kanjiDifficult.includes(k.id);
              return (
                <button
                  key={k.id}
                  type="button"
                  className="card card-interactive"
                  onClick={() => setSelected(k)}
                  style={{
                    textAlign: 'left', padding: 16, display: 'flex', flexDirection: 'column', gap: 6,
                    borderColor: known ? 'var(--matcha)' : hard ? 'var(--danger)' : undefined,
                  }}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="chip chip-neutral" style={{ fontSize: '0.68rem' }}>{k.category}</span>
                    <span className="text-xs text-muted">{k.strokes} str.</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="jp" style={{ fontSize: '2.6rem', fontWeight: 500, lineHeight: 1 }}>{k.char}</span>
                    <div style={{ minWidth: 0 }}>
                      <div className="font-bold">{k.meaning}</div>
                      <div className="text-xs text-soft jp">{k.kunyomi[0] || k.onyomi[0]}</div>
                      <div className="text-xs text-muted">{k.romaji}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'practice' && (
        quizConfig ? (
          <QuizEngine title={quizConfig.title} questions={quizConfig.questions} module="kanji" timedSeconds={quizConfig.timedSeconds} onExit={() => setQuizConfig(null)} />
        ) : (
          <div>
            <MascotCallout mascot="sensei">
              Practice both recognizing meanings and choosing the right reading — kanji stick best when paired with real vocabulary compounds!
            </MascotCallout>
            <div className="grid-4">
              <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => startQuiz('meaning')}>
                <BookMarked size={22} color="var(--sakura-deep)" />
                <div className="font-bold mt-2">Meaning Quiz</div>
                <div className="text-xs text-soft mt-1">Kanji → English meaning</div>
              </button>
              <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => startQuiz('reading')}>
                <Layers size={22} color="var(--lavender-deep)" />
                <div className="font-bold mt-2">Reading Quiz</div>
                <div className="text-xs text-soft mt-1">Onyomi / Kunyomi check</div>
              </button>
              <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => startQuiz('missing')}>
                <BookMarked size={22} color="var(--matcha-deep)" />
                <div className="font-bold mt-2">Recall Kanji</div>
                <div className="text-xs text-soft mt-1">Meaning → Pick Kanji</div>
              </button>
              <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => startQuiz('timed')}>
                <Layers size={22} color="var(--peach-deep)" />
                <div className="font-bold mt-2">Timed Sprint</div>
                <div className="text-xs text-soft mt-1">90-second mixed drill</div>
              </button>
            </div>
          </div>
        )
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Kanji details: ${selected.char}`} onClick={() => setSelected(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 760 }}>
            <div className="modal-header">
              <div className="flex items-center gap-4">
                <div className="jp" style={{
                  width: 88, height: 88, borderRadius: 22, background: 'var(--lavender-soft)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.4rem',
                }}>
                  {selected.char}
                </div>
                <div>
                  <span className="chip chip-lavender mb-1">{selected.category} · {selected.strokes} strokes</span>
                  <h2 style={{ fontSize: '1.5rem' }}>{selected.meaning}</h2>
                  <div className="btn-group mt-2">
                    <button type="button" className={`filter-chip ${state.kanjiKnown.includes(selected.id) ? 'active' : ''}`} onClick={() => toggleWordStatus('kanji', selected.id, 'Known')}>
                      <Check size={13} /> Known
                    </button>
                    <button type="button" className={`filter-chip ${state.kanjiDifficult.includes(selected.id) ? 'active' : ''}`} onClick={() => toggleWordStatus('kanji', selected.id, 'Difficult')}>
                      <AlertCircle size={13} /> Difficult
                    </button>
                    <button type="button" className={`icon-btn ${state.bookmarks.kanji.includes(selected.id) ? 'active' : ''}`} onClick={() => toggleBookmark('kanji', selected.id, selected.char)} aria-label="Bookmark kanji">
                      <Bookmark size={16} fill={state.bookmarks.kanji.includes(selected.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              </div>
              <button type="button" className="icon-btn" onClick={() => setSelected(null)} aria-label="Close"><X size={18} /></button>
            </div>

            <div className="grid-2" style={{ gap: 18 }}>
              <div className="flex flex-col gap-3">
                <div style={{ padding: 12, borderRadius: 14, background: 'var(--bg-subtle)' }}>
                  <div className="text-xs font-bold text-muted">READINGS</div>
                  <div className="text-sm mt-1 jp"><strong>Onyomi:</strong> {selected.onyomi.join('・') || 'None commonly used at N5'}</div>
                  <div className="text-sm mt-1 jp"><strong>Kunyomi:</strong> {selected.kunyomi.join('・') || 'None commonly used at N5'}</div>
                </div>
                <div style={{ padding: 12, borderRadius: 14, background: 'var(--surface-paper)', border: '1px solid var(--border)' }}>
                  <div className="text-xs font-bold text-muted">RADICAL & COMPONENTS</div>
                  <div className="text-sm mt-1"><strong>Radical:</strong> {selected.radical}</div>
                  <div className="text-sm mt-1"><strong>Parts:</strong> {selected.components}</div>
                </div>
                <div style={{ padding: 12, borderRadius: 14, background: 'var(--butter-soft)' }}>
                  <div className="text-xs font-bold" style={{ color: 'var(--butter-deep)' }}>MEMORY MNEMONIC</div>
                  <div className="text-sm mt-1">{selected.mnemonic}</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-muted mb-1">COMMON VOCABULARY</div>
                  <div className="flex flex-col gap-2">
                    {selected.vocab.map((v) => (
                      <div key={v.word} className="flex items-center justify-between" style={{ padding: '8px 10px', borderRadius: 10, background: 'var(--bg-subtle)' }}>
                        <div>
                          <span className="jp font-bold">{v.word}</span> <span className="text-xs text-muted jp">({v.reading})</span> — <span className="text-sm">{v.meaning}</span>
                        </div>
                        <AudioButton text={v.reading} compact />
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ padding: 12, borderRadius: 14, background: 'var(--matcha-soft)' }}>
                  <div className="flex items-center justify-between">
                    <span className="jp font-bold">{selected.example.jp}</span>
                    <AudioButton text={selected.example.jp} compact />
                  </div>
                  <div className="text-sm text-soft mt-1">{selected.example.en}</div>
                </div>
                <div className="notice notice-sakura">
                  <span><strong>Common Mistake / Watch Out:</strong> {selected.mistakes} {selected.similar?.length > 0 && `(Similar: ${selected.similar.join(', ')})`}</span>
                </div>
              </div>

              <div className="flex flex-col items-center" style={{ padding: 14, borderRadius: 16, background: 'var(--surface-paper)', border: '1px solid var(--border)' }}>
                <div className="text-xs font-bold text-muted mb-2">TRACE & PRACTICE</div>
                <DrawingCanvas guideChar={selected.char} size={235} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
