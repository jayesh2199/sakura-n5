import React, { useState, useMemo, useEffect } from 'react';
import { X, Award, RotateCcw, Sparkles, CheckCircle2 } from 'lucide-react';
import { HIRAGANA_BASIC, HIRAGANA_GROUPS, HIRAGANA_DAKUTEN, HIRAGANA_YOON, HIRAGANA_RULES } from '../data/hiragana';
import { KATAKANA_BASIC, KATAKANA_GROUPS, KATAKANA_DAKUTEN, KATAKANA_YOON, KATAKANA_RULES } from '../data/katakana';
import { useApp } from '../context/AppContext';
import { shuffleArray } from '../utils/storage';
import { speakJapanese } from '../utils/audio';
import AudioButton from '../components/AudioButton';
import DrawingCanvas from '../components/DrawingCanvas';
import MascotCallout from '../components/MascotCallout';
import QuizEngine from '../components/QuizEngine';

export default function KanaCoursePage({ script = 'hiragana' }) {
  const isKata = script === 'katakana';
  const basic = isKata ? KATAKANA_BASIC : HIRAGANA_BASIC;
  const groups = isKata ? KATAKANA_GROUPS : HIRAGANA_GROUPS;
  const dakuten = isKata ? KATAKANA_DAKUTEN : HIRAGANA_DAKUTEN;
  const yoon = isKata ? KATAKANA_YOON : HIRAGANA_YOON;
  const rules = isKata ? KATAKANA_RULES : HIRAGANA_RULES;

  const { state, recordKanaAttempt, awardXp, showToast } = useApp();
  const statsMap = isKata ? state.katakanaStats : state.hiraganaStats;

  const [tab, setTab] = useState('chart'); // chart | dakuten | yoon | rules | practice
  const [selectedChar, setSelectedChar] = useState(null);
  const [quizConfig, setQuizConfig] = useState(null);

  useEffect(() => {
    if (!selectedChar) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setSelectedChar(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedChar]);

  // Matching game state
  const [matchMode, setMatchMode] = useState(false);
  const [matchPairs, setMatchPairs] = useState([]);
  const [pickedLeft, setPickedLeft] = useState(null);
  const [matchedChars, setMatchedChars] = useState([]);

  const charLookup = useMemo(() => {
    const m = {};
    basic.forEach((b) => { m[b.char] = b; });
    return m;
  }, [basic]);

  const masteredCount = basic.filter((b) => statsMap[b.char]?.mastered).length;
  const confusedChars = basic.filter((b) => {
    const s = statsMap[b.char];
    return s && s.wrong >= 1 && s.correct / s.attempts < 0.7;
  });

  const buildQuiz = (mode) => {
    const pool = shuffleArray(basic).slice(0, mode === 'timed' ? 12 : 10);
    const qs = pool.map((target) => {
      const distractors = shuffleArray(basic.filter((b) => b.char !== target.char)).slice(0, 3);
      const opts = shuffleArray([target, ...distractors]);
      const ans = opts.findIndex((o) => o.char === target.char);

      if (mode === 'r2k') {
        return {
          prompt: `Choose the ${isKata ? 'Katakana' : 'Hiragana'} for "${target.romaji}":`,
          options: opts.map((o) => o.char),
          answer: ans,
          char: target.char,
          weakKey: `${script}:${target.char}`,
          weakLabel: `${isKata ? 'Katakana' : 'Hiragana'} ${target.char} (${target.romaji})`,
          exp: `${target.char} = ${target.romaji}. Tip: ${target.mnemonic}`,
        };
      }
      if (mode === 'audio') {
        return {
          prompt: 'Listen carefully and pick the matching character:',
          audioText: target.char,
          options: opts.map((o) => `${o.char}`),
          answer: ans,
          char: target.char,
          weakKey: `${script}:${target.char}`,
          weakLabel: `${isKata ? 'Katakana' : 'Hiragana'} ${target.char}`,
          exp: `Audio was ${target.char} (${target.romaji}).`,
        };
      }
      return {
        bigDisplay: target.char,
        prompt: `What is the reading (romaji) of ${target.char}?`,
        audioText: target.char,
        options: opts.map((o) => o.romaji),
        answer: ans,
        char: target.char,
        weakKey: `${script}:${target.char}`,
        weakLabel: `${isKata ? 'Katakana' : 'Hiragana'} ${target.char}`,
        exp: `${target.char} reads "${target.romaji}". ${target.mnemonic}`,
      };
    });

    setQuizConfig({
      title: mode === 'r2k' ? `Romaji → ${isKata ? 'Katakana' : 'Hiragana'}` :
             mode === 'audio' ? 'Audio Recognition' :
             mode === 'timed' ? 'Timed Speed Quiz' :
             `${isKata ? 'Katakana' : 'Hiragana'} → Romaji`,
      questions: qs,
      timedSeconds: mode === 'timed' ? 90 : 0,
    });
  };

  const startMatching = () => {
    const pick = shuffleArray(basic).slice(0, 6);
    setMatchPairs({
      left: shuffleArray(pick),
      right: shuffleArray(pick),
    });
    setMatchedChars([]);
    setPickedLeft(null);
    setMatchMode(true);
  };

  const pickRight = (item) => {
    if (!pickedLeft) return;
    if (pickedLeft.char === item.char) {
      recordKanaAttempt(script, item.char, true);
      const next = [...matchedChars, item.char];
      setMatchedChars(next);
      setPickedLeft(null);
      if (next.length === 6) {
        awardXp(18, 'Completed Kana matching game!');
      }
    } else {
      recordKanaAttempt(script, pickedLeft.char, false);
      showToast(`Oops! ${pickedLeft.char} is "${pickedLeft.romaji}", try again.`);
      setPickedLeft(null);
    }
  };

  const getTileClass = (ch) => {
    const s = statsMap[ch];
    if (!s) return 'kana-tile';
    if (s.mastered) return 'kana-tile mastered';
    if (s.wrong >= 1 && s.correct / s.attempts < 0.7) return 'kana-tile confused';
    return 'kana-tile practicing';
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {isKata ? 'Katakana Master Course' : 'Hiragana Master Course'}
            <span className="jp-sub">{isKata ? 'カタカナ' : 'ひらがな'}</span>
          </h1>
          <p className="page-subtitle">
            {isKata
              ? 'Master all 46 basic Katakana, voiced sounds, long-vowel ー marks, and loanword pairs like シ/ツ and ン/ソ.'
              : 'Your gentle first step into Japanese! Learn all 46 basic Hiragana, dakuten, combined yōon sounds, stroke guides, and writing practice.'}
          </p>
        </div>
        <div className="chip chip-matcha" style={{ padding: '8px 14px', fontSize: '0.86rem' }}>
          <Award size={16} /> {masteredCount} / {basic.length} Mastered
        </div>
      </div>

      <MascotCallout mascot={isKata ? 'yuki' : 'mochi'}>
        Characters are only marked <strong>Mastered</strong> (green) after at least <strong>3 practice attempts</strong> with <strong>≥80% accuracy</strong> — never just for opening a card!
      </MascotCallout>

      <div className="tabs">
        <button type="button" className={`tab-btn ${tab === 'chart' ? 'active' : ''}`} onClick={() => { setTab('chart'); setQuizConfig(null); setMatchMode(false); }}>Basic 46 Chart</button>
        <button type="button" className={`tab-btn ${tab === 'dakuten' ? 'active' : ''}`} onClick={() => setTab('dakuten')}>Dakuten & P-Row</button>
        <button type="button" className={`tab-btn ${tab === 'yoon' ? 'active' : ''}`} onClick={() => setTab('yoon')}>Yōon Combos</button>
        <button type="button" className={`tab-btn ${tab === 'rules' ? 'active' : ''}`} onClick={() => setTab('rules')}>Rules & Traps</button>
        <button type="button" className={`tab-btn ${tab === 'practice' ? 'active' : ''}`} onClick={() => setTab('practice')}>Practice & Quizzes</button>
      </div>

      {tab === 'chart' && (
        <div>
          <div className="flex items-center gap-3 mb-3 text-xs font-bold" style={{ flexWrap: 'wrap' }}>
            <span className="chip chip-neutral">Unpracticed</span>
            <span className="chip chip-butter">Practicing</span>
            <span className="chip chip-matcha">Mastered (≥3 tries, ≥80%)</span>
            <span className="chip chip-sakura">Needs Review</span>
          </div>

          <div className="flex flex-col gap-4">
            {groups.map((grp) => (
              <div key={grp.id} className="card" style={{ padding: 16 }}>
                <div className="text-xs font-bold text-muted mb-2" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {grp.title}
                </div>
                <div className="kana-chart-grid">
                  {grp.chars.map((ch, idx) => {
                    if (!ch) return <div key={`empty-${idx}`} className="kana-tile-empty" />;
                    const info = charLookup[ch];
                    const s = statsMap[ch];
                    return (
                      <button
                        key={ch}
                        type="button"
                        className={getTileClass(ch)}
                        onClick={() => setSelectedChar(info)}
                      >
                        {s?.mastered && <span className="kana-tile-dot" style={{ background: 'var(--matcha)' }} />}
                        <span className="kana-tile-char">{ch}</span>
                        <span className="kana-tile-romaji">{info.romaji}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'dakuten' && (
        <div className="flex flex-col gap-4">
          <div className="notice notice-info">
            <span>Add two tiny marks <strong>゛ (dakuten)</strong> to soften K→G, S→Z, T→D, H→B, or a small circle <strong>゜ (handakuten)</strong> to turn H→P!</span>
          </div>
          {dakuten.map((g) => (
            <div key={g.group} className="card" style={{ padding: 16 }}>
              <h3 className="card-title mb-3">{g.group}</h3>
              <div className="kana-chart-grid">
                {g.items.map((it) => (
                  <button
                    key={it.char}
                    type="button"
                    className="kana-tile"
                    onClick={() => speakJapanese(it.char)}
                  >
                    <span className="kana-tile-char">{it.char}</span>
                    <span className="kana-tile-romaji">{it.romaji}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'yoon' && (
        <div className="card">
          <h3 className="card-title mb-2">Combined Sounds (Yōon {isKata ? '拗音' : 'ようおん'})</h3>
          <p className="text-sm text-soft mb-4">
            A small <strong>{isKata ? 'ャ・ュ・ョ' : 'ゃ・ゅ・ょ'}</strong> blends with the previous sound into ONE beat! Tap any card to listen.
          </p>
          <div className="grid-3">
            {yoon.map((row, ri) => (
              <div key={ri} className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                {row.map((cell) => {
                  const [ch, rom] = cell.split(' ');
                  return (
                    <button
                      key={cell}
                      type="button"
                      className="kana-tile"
                      style={{ flex: 1, minWidth: 74, minHeight: 72 }}
                      onClick={() => speakJapanese(ch)}
                    >
                      <span className="kana-tile-char" style={{ fontSize: '1.35rem' }}>{ch}</span>
                      <span className="kana-tile-romaji">{rom?.replace(/[()]/g, '')}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'rules' && (
        <div className="flex flex-col gap-4">
          {rules.map((r) => (
            <div key={r.title} className="card">
              <h3 className="card-title mb-2"><Sparkles size={17} color="var(--sakura-deep)" /> {r.title}</h3>
              <p className="text-sm text-soft mb-3">{r.summary}</p>
              <div className="flex flex-col gap-2">
                {r.examples.map((ex, i) => (
                  <div key={i} className="flex items-center justify-between gap-2" style={{ padding: '10px 12px', borderRadius: 12, background: 'var(--bg-subtle)' }}>
                    <div>
                      <span className="jp font-bold" style={{ fontSize: '1.08rem' }}>{ex.jp}</span>
                      <span className="text-xs text-muted" style={{ marginLeft: 8 }}>{ex.romaji}</span>
                      <div className="text-sm text-soft">{ex.meaning}</div>
                    </div>
                    <AudioButton text={ex.jp.split(' ')[0]} compact />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'practice' && (
        <div>
          {quizConfig ? (
            <QuizEngine
              title={quizConfig.title}
              questions={quizConfig.questions}
              module={script}
              timedSeconds={quizConfig.timedSeconds}
              onAnswer={(q, ok) => q.char && recordKanaAttempt(script, q.char, ok)}
              onExit={() => setQuizConfig(null)}
            />
          ) : matchMode ? (
            <div className="card">
              <div className="flex items-center justify-between mb-3">
                <h3 className="card-title">Character Matching ({matchedChars.length} / 6)</h3>
                <div className="btn-group">
                  <button type="button" className="btn btn-secondary btn-sm" onClick={startMatching}><RotateCcw size={14} /> New Set</button>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setMatchMode(false)}>Back</button>
                </div>
              </div>
              {matchedChars.length === 6 && (
                <div className="notice notice-success mb-3">
                  <CheckCircle2 size={18} /> All 6 pairs matched! You earned +18 XP.
                </div>
              )}
              <div className="grid-2">
                <div className="flex flex-col gap-2">
                  {matchPairs.left.map((it) => {
                    const done = matchedChars.includes(it.char);
                    const active = pickedLeft?.char === it.char;
                    return (
                      <button
                        key={it.char}
                        type="button"
                        disabled={done}
                        onClick={() => setPickedLeft(it)}
                        className={`quiz-option ${done ? 'correct' : active ? 'selected' : ''}`}
                        style={{ justifyContent: 'center', fontSize: '1.6rem' }}
                      >
                        <span className="jp">{it.char}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-col gap-2">
                  {matchPairs.right.map((it) => {
                    const done = matchedChars.includes(it.char);
                    return (
                      <button
                        key={it.char}
                        type="button"
                        disabled={done}
                        onClick={() => pickRight(it)}
                        className={`quiz-option ${done ? 'correct' : ''}`}
                        style={{ justifyContent: 'center', fontSize: '1.1rem' }}
                      >
                        {it.romaji}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div>
              {confusedChars.length > 0 && (
                <div className="notice notice-warn mb-4">
                  <div>
                    <strong>Frequently confused characters to revisit:</strong>{' '}
                    <span className="jp">{confusedChars.map((c) => `${c.char} (${c.romaji})`).join(' · ')}</span>
                  </div>
                </div>
              )}
              <div className="grid-3">
                <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => buildQuiz('k2r')}>
                  <span className="chip chip-sakura mb-2">Recognition</span>
                  <div className="font-bold">{isKata ? 'Katakana' : 'Hiragana'} → Romaji</div>
                  <div className="text-sm text-soft mt-1">10 mixed characters with explanations & mastery tracking.</div>
                </button>
                <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => buildQuiz('r2k')}>
                  <span className="chip chip-blue mb-2">Recall</span>
                  <div className="font-bold">Romaji → {isKata ? 'Katakana' : 'Hiragana'}</div>
                  <div className="text-sm text-soft mt-1">Pick the right Japanese glyph from its reading.</div>
                </button>
                <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => buildQuiz('audio')}>
                  <span className="chip chip-lavender mb-2">Listening</span>
                  <div className="font-bold">Audio Recognition</div>
                  <div className="text-sm text-soft mt-1">Hear Japanese TTS pronunciation and choose the character.</div>
                </button>
                <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={startMatching}>
                  <span className="chip chip-matcha mb-2">Interactive</span>
                  <div className="font-bold">Character Matching</div>
                  <div className="text-sm text-soft mt-1">Pair 6 characters with their matching readings.</div>
                </button>
                <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => buildQuiz('timed')}>
                  <span className="chip chip-peach mb-2">90 Seconds</span>
                  <div className="font-bold">Timed Speed Quiz</div>
                  <div className="text-sm text-soft mt-1">12 rapid-fire questions against the clock.</div>
                </button>
                <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => setSelectedChar(basic[0])}>
                  <span className="chip chip-butter mb-2">Canvas</span>
                  <div className="font-bold">Stroke & Writing Pad</div>
                  <div className="text-sm text-soft mt-1">Open any character card to trace it step by step.</div>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Character Detail Modal */}
      {selectedChar && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Character details: ${selectedChar.char}`} onClick={() => setSelectedChar(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="flex items-center gap-4">
                <div style={{
                  width: 84, height: 84, borderRadius: 22, background: 'var(--sakura-soft)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.2rem',
                }} className="jp">
                  {selectedChar.char}
                </div>
                <div>
                  <h2 style={{ fontSize: '1.6rem' }}>{selectedChar.romaji}</h2>
                  <div className="text-sm text-soft">{selectedChar.strokes} stroke{selectedChar.strokes > 1 ? 's' : ''} · {statsMap[selectedChar.char]?.mastered ? 'Mastered' : `${statsMap[selectedChar.char]?.attempts || 0} attempts`}</div>
                  <div className="btn-group mt-2">
                    <AudioButton text={selectedChar.char} />
                    <AudioButton text={selectedChar.char} slow />
                  </div>
                </div>
              </div>
              <button type="button" className="icon-btn" onClick={() => setSelectedChar(null)} aria-label="Close modal">
                <X size={18} />
              </button>
            </div>

            <div className="grid-2" style={{ gap: 18 }}>
              <div className="flex flex-col gap-3">
                <div style={{ padding: 12, borderRadius: 14, background: 'var(--bg-subtle)' }}>
                  <div className="text-xs font-bold text-muted">PRONUNCIATION</div>
                  <div className="text-sm mt-1">{selectedChar.pron}</div>
                </div>
                <div style={{ padding: 12, borderRadius: 14, background: 'var(--butter-soft)' }}>
                  <div className="text-xs font-bold" style={{ color: 'var(--butter-deep)' }}>MEMORY TRICK</div>
                  <div className="text-sm mt-1">{selectedChar.mnemonic}</div>
                </div>
                <div style={{ padding: 12, borderRadius: 14, background: 'var(--surface-paper)', border: '1px solid var(--border)' }}>
                  <div className="text-xs font-bold text-muted mb-1">STROKE ORDER SEQUENCE</div>
                  <ol style={{ margin: 0, paddingLeft: 18 }} className="text-sm text-soft">
                    {selectedChar.steps.map((st, idx) => <li key={idx}>{st}</li>)}
                  </ol>
                </div>
                <div>
                  <div className="text-xs font-bold text-muted mb-1">EXAMPLE WORDS</div>
                  <div className="flex flex-col gap-2">
                    {selectedChar.examples.map((ex) => (
                      <div key={ex.word} className="flex items-center justify-between" style={{ padding: '8px 10px', borderRadius: 10, background: 'var(--bg-subtle)' }}>
                        <div>
                          <span className="jp font-bold">{ex.word}</span> <span className="text-xs text-muted">({ex.romaji})</span>
                          <div className="text-xs text-soft">{ex.meaning}</div>
                        </div>
                        <AudioButton text={ex.word} compact />
                      </div>
                    ))}
                  </div>
                </div>
                {selectedChar.related?.length > 0 && (
                  <div className="text-xs text-soft">
                    <strong>Related / Easily confused:</strong> <span className="jp">{selectedChar.related.join(' · ')}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col items-center justify-between" style={{ padding: 12, borderRadius: 16, background: 'var(--surface-paper)', border: '1px solid var(--border)' }}>
                <div className="text-xs font-bold text-muted mb-2">PRACTICE WRITING</div>
                <DrawingCanvas guideChar={selectedChar.char} size={230} />
                <div className="flex gap-2 mt-3 w-full">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm w-full"
                    onClick={() => {
                      const idx = basic.findIndex((b) => b.char === selectedChar.char);
                      setSelectedChar(basic[(idx - 1 + basic.length) % basic.length]);
                    }}
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm w-full"
                    onClick={() => {
                      const idx = basic.findIndex((b) => b.char === selectedChar.char);
                      setSelectedChar(basic[(idx + 1) % basic.length]);
                    }}
                  >
                    Next Character
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
