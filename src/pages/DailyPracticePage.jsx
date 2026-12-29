import React, { useState, useMemo } from 'react';
import { CheckCircle2, Sparkles, ArrowRight, Flame } from 'lucide-react';
import { VOCABULARY } from '../data/vocabulary';
import { GRAMMAR_LESSONS } from '../data/grammar';
import { LISTENING_EXERCISES } from '../data/listening';
import { getTodayStr } from '../utils/storage';
import { useApp } from '../context/AppContext';
import AudioButton from '../components/AudioButton';
import MascotCallout from '../components/MascotCallout';

export default function DailyPracticePage() {
  const { state, markDailyPracticeDone, navigate } = useApp();
  const today = getTodayStr();
  const alreadyDone = (state.dailyPracticeCompletedDates || []).includes(today);

  const seed = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / (1000 * 60 * 60 * 24));
  }, []);

  const words = useMemo(() => Array.from({ length: 3 }, (_, i) => VOCABULARY[(seed * 3 + i) % VOCABULARY.length]), [seed]);
  const grammar = GRAMMAR_LESSONS[seed % GRAMMAR_LESSONS.length];
  const listenItem = LISTENING_EXERCISES[seed % LISTENING_EXERCISES.length];

  const [checks, setChecks] = useState({ vocab: false, grammar: false, listen: false });
  const [gChoice, setGChoice] = useState(null);
  const [lChoice, setLChoice] = useState(null);

  const allChecked = checks.vocab && checks.grammar && checks.listen;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Daily Practice <span className="jp-sub">まいにち</span></h1>
          <p className="page-subtitle">A calm 5-minute guided routine: 3 words, 1 grammar check, and 1 listening ear-warmup.</p>
        </div>
        <span className="stat-pill streak" title="No penalty for taking a rest day"><Flame size={15} aria-hidden="true" /> {state.streak} learning {state.streak === 1 ? 'day' : 'days'}</span>
      </div>

      {alreadyDone && (
        <div className="notice notice-success mb-4">
          <CheckCircle2 size={18} />
          <span><strong>Today’s Daily Practice is complete!</strong> Come back tomorrow for fresh items, or explore any lesson below.</span>
        </div>
      )}

      <MascotCallout mascot="sakura">
        Small daily wins beat long cramming sessions. Complete all 3 short steps below to earn <strong>+25 XP</strong>!
      </MascotCallout>

      {/* Step 1: 3 Daily Words */}
      <div className="card mb-4">
        <div className="flex items-center justify-between mb-3" style={{ flexWrap: 'wrap', gap: 8 }}>
          <h2 className="card-title">Step 1 · Review 3 Today’s Words</h2>
          {checks.vocab && <span className="chip chip-matcha"><CheckCircle2 size={13} /> Done</span>}
        </div>
        <div className="grid-3 mb-3">
          {words.map((w) => (
            <div key={w.id} style={{ padding: 12, borderRadius: 14, background: 'var(--bg-subtle)' }}>
              <div className="flex items-center justify-between">
                <span className="jp font-bold" style={{ fontSize: '1.25rem' }}>{w.jp}</span>
                <AudioButton text={w.reading} compact />
              </div>
              <div className="text-xs text-muted jp">{w.reading} · {w.romaji}</div>
              <div className="text-sm font-bold mt-1">{w.en}</div>
            </div>
          ))}
        </div>
        <button
          type="button"
          className={`btn btn-sm ${checks.vocab ? 'btn-matcha' : 'btn-primary'}`}
          onClick={() => setChecks((c) => ({ ...c, vocab: true }))}
        >
          {checks.vocab ? 'Words Reviewed ✓' : 'I Read & Heard All 3 Words'}
        </button>
      </div>

      {/* Step 2: 1 Grammar Check */}
      <div className="card mb-4">
        <div className="flex items-center justify-between mb-2" style={{ flexWrap: 'wrap', gap: 8 }}>
          <h2 className="card-title">Step 2 · Quick Grammar Check</h2>
          {checks.grammar && <span className="chip chip-matcha"><CheckCircle2 size={13} /> Done</span>}
        </div>
        <div className="text-xs text-muted mb-1">{grammar.title}</div>
        <div className="jp font-bold" style={{ fontSize: '1.05rem' }}>{grammar.quiz[0].q}</div>
        <div className="quiz-options">
          {grammar.quiz[0].options.map((opt, idx) => {
            let cls = 'quiz-option';
            if (gChoice !== null) {
              if (idx === grammar.quiz[0].answer) cls += ' correct';
              else if (idx === gChoice) cls += ' incorrect';
            }
            return (
              <button
                key={idx}
                type="button"
                className={cls}
                onClick={() => {
                  setGChoice(idx);
                  setChecks((c) => ({ ...c, grammar: true }));
                }}
              >
                <span className="jp">{opt}</span>
              </button>
            );
          })}
        </div>
        {gChoice !== null && (
          <div className="text-xs text-soft mt-2">{grammar.quiz[0].exp}</div>
        )}
      </div>

      {/* Step 3: 1 Listening Warmup */}
      <div className="card mb-4">
        <div className="flex items-center justify-between mb-2" style={{ flexWrap: 'wrap', gap: 8 }}>
          <h2 className="card-title">Step 3 · Quick Listening Warmup</h2>
          {checks.listen && <span className="chip chip-matcha"><CheckCircle2 size={13} /> Done</span>}
        </div>
        <div className="btn-group mb-3">
          <AudioButton text={listenItem.audioText} label="Play Audio" />
          <AudioButton text={listenItem.audioText} slow />
        </div>
        <div className="jp font-bold">{listenItem.q}</div>
        <div className="quiz-options">
          {listenItem.options.map((opt, idx) => {
            let cls = 'quiz-option';
            if (lChoice !== null) {
              if (idx === listenItem.answer) cls += ' correct';
              else if (idx === lChoice) cls += ' incorrect';
            }
            return (
              <button
                key={idx}
                type="button"
                className={cls}
                onClick={() => {
                  setLChoice(idx);
                  setChecks((c) => ({ ...c, listen: true }));
                }}
              >
                <span className="jp">{opt}</span>
              </button>
            );
          })}
        </div>
        {lChoice !== null && (
          <div className="text-xs text-soft mt-2">{listenItem.transcript} — {listenItem.exp}</div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3" style={{ flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn btn-primary"
          disabled={!allChecked || alreadyDone}
          onClick={markDailyPracticeDone}
        >
          <Sparkles size={16} /> {alreadyDone ? 'Completed Today' : 'Finish Daily Practice (+25 XP)'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('flashcards')}>
          Review Flashcards <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
