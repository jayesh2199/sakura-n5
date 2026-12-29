import React, { useState } from 'react';
import { CheckCircle2, Trash2, RotateCcw, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MascotCallout from '../components/MascotCallout';

export default function MistakeReviewPage() {
  const { state, markMistakeResolved, clearResolvedMistakes, navigate } = useApp();
  const [filter, setFilter] = useState('open'); // 'open' | 'resolved' | 'all'

  const all = state.mistakes || [];
  const filtered = all.filter((m) => {
    if (filter === 'open') return !m.resolved;
    if (filter === 'resolved') return m.resolved;
    return true;
  });

  const openCount = all.filter((m) => !m.resolved).length;
  const resolvedCount = all.filter((m) => m.resolved).length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Mistake Review <span className="jp-sub">ふくしゅう</span></h1>
          <p className="page-subtitle">
            Every missed quiz question is saved here automatically so you can turn weak spots into strengths — no manual note-taking needed.
          </p>
        </div>
        <div className="flex gap-2">
          <span className="chip chip-sakura">To Review: {openCount}</span>
          {resolvedCount > 0 && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={clearResolvedMistakes}>
              <Trash2 size={14} /> Clear Resolved
            </button>
          )}
        </div>
      </div>

      <MascotCallout mascot="sensei">
        Mistakes are the fastest teachers in Japanese! Read the explanation slowly once, then tap <strong>Mark Mastered</strong> when it clicks.
      </MascotCallout>

      <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
        <button type="button" className={`filter-chip ${filter === 'open' ? 'active' : ''}`} onClick={() => setFilter('open')}>Needs Review ({openCount})</button>
        <button type="button" className={`filter-chip ${filter === 'resolved' ? 'active' : ''}`} onClick={() => setFilter('resolved')}>Mastered ({resolvedCount})</button>
        <button type="button" className={`filter-chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All ({all.length})</button>
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <AlertCircle size={28} color="var(--text-muted)" style={{ margin: '0 auto 10px' }} />
          <div className="font-bold">
            {filter === 'open' ? 'No mistakes waiting right now!' : 'Nothing in this filter yet.'}
          </div>
          <p className="text-sm text-soft mt-1 mb-3">
            Take a quiz in Hiragana, Vocabulary, Kanji, Grammar, or Reading — any missed question appears here automatically.
          </p>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate('grammar')}>
            <RotateCcw size={14} /> Practice Grammar Quizzes
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((m) => (
            <div key={m.id} className="card" style={{ borderColor: m.resolved ? 'var(--matcha)' : 'var(--sakura-mid)' }}>
              <div className="flex items-center justify-between gap-2 mb-2" style={{ flexWrap: 'wrap' }}>
                <div className="flex items-center gap-2">
                  <span className="chip chip-lavender">{m.module}</span>
                  <span className="chip chip-peach">Missed {m.count}×</span>
                </div>
                {m.resolved ? (
                  <span className="chip chip-matcha"><CheckCircle2 size={13} /> Mastered</span>
                ) : (
                  <button type="button" className="btn btn-matcha btn-sm" onClick={() => markMistakeResolved(m.id)}>
                    <CheckCircle2 size={14} /> Mark Mastered
                  </button>
                )}
              </div>
              <div className="jp font-bold" style={{ fontSize: '1.08rem' }}>{m.prompt}</div>
              <div className="text-sm mt-2">
                <span style={{ color: 'var(--danger)' }}>Your answer: <span className="jp">{m.yourAnswer}</span></span>
                {m.correctAnswer && (
                  <span> · <strong style={{ color: 'var(--matcha-deep)' }}>Correct: <span className="jp">{m.correctAnswer}</span></strong></span>
                )}
              </div>
              {m.explanation && <div className="text-xs text-soft mt-2" style={{ padding: '8px 12px', borderRadius: 10, background: 'var(--bg-subtle)' }}>{m.explanation}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
