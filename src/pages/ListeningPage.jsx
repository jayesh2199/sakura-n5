import React, { useState } from 'react';
import { Eye, EyeOff, RotateCcw, ArrowRight, Headphones, Keyboard } from 'lucide-react';
import { LISTENING_EXERCISES, LISTENING_CATEGORIES, DICTATION_EXERCISES } from '../data/listening';
import { useApp } from '../context/AppContext';
import { isSpeechSupported, speakJapanese } from '../utils/audio';
import AudioButton from '../components/AudioButton';
import MascotCallout from '../components/MascotCallout';

export default function ListeningPage() {
  const { state, markComplete, recordWeakness, recordMistake } = useApp();
  const [mode, setMode] = useState('quiz'); // 'quiz' | 'dictation'
  const [category, setCategory] = useState('All');
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  // Dictation state
  const [dIdx, setDIdx] = useState(0);
  const [dInput, setDInput] = useState('');
  const [dResult, setDResult] = useState(null);

  const list = category === 'All' ? LISTENING_EXERCISES : LISTENING_EXERCISES.filter((e) => e.category === category);
  const cur = list[idx % list.length] || LISTENING_EXERCISES[0];
  const dCur = DICTATION_EXERCISES[dIdx % DICTATION_EXERCISES.length];
  const speechOk = isSpeechSupported();

  const submit = () => {
    if (selected === null) return;
    setSubmitted(true);
    const ok = selected === cur.answer;
    recordWeakness(`listen:${cur.id}`, `Listening: ${cur.category}`, 'listening', ok);
    if (ok) markComplete('listeningCompleted', cur.id, 10, cur.category);
    else {
      recordMistake({
        id: `listen:${cur.id}`,
        module: 'listening',
        prompt: cur.q,
        yourAnswer: cur.options[selected],
        correctAnswer: cur.options[cur.answer],
        explanation: `${cur.transcript} — ${cur.exp}`,
      });
    }
  };

  const next = () => {
    setIdx((i) => (i + 1) % list.length);
    setSelected(null);
    setSubmitted(false);
    setShowTranscript(false);
  };

  const checkDictation = (e) => {
    e.preventDefault();
    const cleaned = dInput.trim().toLowerCase().replace(/[。、.!?\s]/g, '');
    const ok = dCur.accepted.some((a) => a.toLowerCase().replace(/[。、.!?\s]/g, '') === cleaned);
    setDResult(ok);
    if (ok) markComplete('listeningCompleted', `dict-${dCur.id}`, 10, 'Dictation');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Listening &amp; Dictation <span className="jp-sub">ちょうかい</span></h1>
          <p className="page-subtitle">
            Practice Hiragana, Katakana, numbers, quick responses, short dialogues, and type-what-you-hear dictation.
          </p>
        </div>
        <span className="chip chip-matcha" style={{ padding: '8px 14px' }}>
          {state.listeningCompleted.length} / {LISTENING_EXERCISES.length + DICTATION_EXERCISES.length} Completed
        </span>
      </div>

      {!speechOk && (
        <div className="notice notice-warn mb-3">
          <span><strong>Text-Based Alternative:</strong> Browser speech synthesis is unavailable on this device. Use the “Show Transcript” button below to practice in reading mode.</span>
        </div>
      )}

      <div className="tabs">
        <button type="button" className={`tab-btn ${mode === 'quiz' ? 'active' : ''}`} onClick={() => setMode('quiz')}>
          <Headphones size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Listening Quiz ({LISTENING_EXERCISES.length})
        </button>
        <button type="button" className={`tab-btn ${mode === 'dictation' ? 'active' : ''}`} onClick={() => setMode('dictation')}>
          <Keyboard size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Dictation ({DICTATION_EXERCISES.length})
        </button>
      </div>

      {mode === 'dictation' ? (
        <div className="card" style={{ maxWidth: 620, margin: '0 auto' }}>
          <span className="chip chip-lavender mb-2">Dictation {(dIdx % DICTATION_EXERCISES.length) + 1} / {DICTATION_EXERCISES.length}</span>
          <h2 style={{ fontSize: '1.25rem' }}>Listen and type what you hear</h2>
          <p className="text-xs text-muted mt-1">Accepts Hiragana, Kanji, or Romaji. Hint: {dCur.hint}</p>

          <div className="btn-group mt-3 mb-3">
            <AudioButton text={dCur.audioText} label="Play Audio" />
            <AudioButton text={dCur.audioText} slow />
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => speakJapanese(dCur.audioText, { rate: 0.9 })}>
              <RotateCcw size={14} /> Replay
            </button>
          </div>

          <form onSubmit={checkDictation} className="flex flex-col gap-3">
            <input className="input jp" placeholder="Type Japanese or romaji..." value={dInput} onChange={(e) => setDInput(e.target.value)} />
            {dResult === null ? (
              <button type="submit" className="btn btn-primary" disabled={!dInput.trim()}>Check Dictation</button>
            ) : (
              <div>
                <div className={`notice mb-3 ${dResult ? 'notice-success' : 'notice-sakura'}`}>
                  <span>{dResult ? 'Exact match!' : 'Close!'} <strong className="jp">{dCur.display}</strong> — {dCur.en}</span>
                </div>
                <button type="button" className="btn btn-matcha w-full" onClick={() => { setDResult(null); setDInput(''); setDIdx((i) => (i + 1) % DICTATION_EXERCISES.length); }}>
                  Next Dictation <ArrowRight size={15} />
                </button>
              </div>
            )}
          </form>
        </div>
      ) : (
        <div>
          <MascotCallout mascot="sakura">
            Audio uses your browser’s <strong>Japanese text-to-speech voice</strong> (not a studio recording). Listen once normally, then Slow!
          </MascotCallout>

          <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
            {LISTENING_CATEGORIES.map((cat) => (
              <button key={cat} type="button" className={`filter-chip ${category === cat ? 'active' : ''}`} onClick={() => { setCategory(cat); setIdx(0); setSelected(null); setSubmitted(false); setShowTranscript(false); }}>
                {cat}
              </button>
            ))}
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-3" style={{ flexWrap: 'wrap', gap: 8 }}>
              <div className="flex items-center gap-2">
                <span className="chip chip-blue">{cur.category}</span>
                <span className="chip chip-neutral">{cur.type}</span>
              </div>
              <span className="text-sm font-bold text-muted">Item {(idx % list.length) + 1} / {list.length}</span>
            </div>

            <div style={{ padding: '22px 16px', borderRadius: 18, background: 'var(--baby-blue-soft)', textAlign: 'center' }} className="mb-4">
              <Headphones size={28} color="var(--baby-blue-deep)" />
              <div className="btn-group mt-3" style={{ justifyContent: 'center' }}>
                <AudioButton text={cur.audioText} label="Play Audio" />
                <AudioButton text={cur.audioText} slow />
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => speakJapanese(cur.audioText, { rate: 0.9 })}><RotateCcw size={14} /> Replay</button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowTranscript((v) => !v)}>
                  {showTranscript ? <EyeOff size={14} /> : <Eye size={14} />}
                  <span>{showTranscript ? 'Hide Transcript' : 'Show Transcript'}</span>
                </button>
              </div>
              {(showTranscript || submitted) && (
                <div className="jp mt-3" style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--bg-elevated)', whiteSpace: 'pre-line', display: 'inline-block' }}>
                  {cur.transcript}
                </div>
              )}
            </div>

            <h2 style={{ fontSize: '1.2rem' }}>{cur.q}</h2>

            <div className="quiz-options">
              {cur.options.map((opt, oi) => {
                let cls = 'quiz-option';
                if (submitted) {
                  if (oi === cur.answer) cls += ' correct';
                  else if (oi === selected) cls += ' incorrect';
                } else if (oi === selected) {
                  cls += ' selected';
                }
                return (
                  <button key={oi} type="button" className={cls} disabled={submitted} onClick={() => setSelected(oi)}>
                    <span className="chip chip-neutral">{String.fromCharCode(65 + oi)}</span>
                    <span className="jp">{opt}</span>
                  </button>
                );
              })}
            </div>

            {!submitted ? (
              <div className="mt-4">
                <button type="button" className="btn btn-primary" disabled={selected === null} onClick={submit}>
                  Submit Answer
                </button>
              </div>
            ) : (
              <div className={`notice mt-4 ${selected === cur.answer ? 'notice-success' : 'notice-sakura'}`} style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                <strong>{selected === cur.answer ? 'Great listening!' : `Correct answer: ${cur.options[cur.answer]}`}</strong>
                <div className="mt-1">{cur.exp}</div>
                <button type="button" className="btn btn-matcha btn-sm mt-3" onClick={next}>
                  Next Exercise <ArrowRight size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
