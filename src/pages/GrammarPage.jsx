import React, { useState } from 'react';
import { CheckCircle2, Bookmark, ArrowLeft, Layers } from 'lucide-react';
import { GRAMMAR_LESSONS, GRAMMAR_CATEGORIES } from '../data/grammar';
import { useApp } from '../context/AppContext';
import AudioButton from '../components/AudioButton';
import MascotCallout from '../components/MascotCallout';
import QuizEngine from '../components/QuizEngine';

export default function GrammarPage() {
  const { state, markComplete, toggleBookmark, effectiveRomaji, effectiveFurigana, effectiveHinglish } = useApp();
  const [category, setCategory] = useState('All');
  const [activeId, setActiveId] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);

  const activeLesson = GRAMMAR_LESSONS.find((g) => g.id === activeId);
  const filtered = category === 'All' ? GRAMMAR_LESSONS : GRAMMAR_LESSONS.filter((g) => g.category === category);

  if (activeLesson) {
    const done = state.grammarCompleted.includes(activeLesson.id);
    const bookmarked = state.bookmarks.grammar.includes(activeLesson.id);
    const curPos = GRAMMAR_LESSONS.findIndex((g) => g.id === activeLesson.id);
    const nextLesson = GRAMMAR_LESSONS[(curPos + 1) % GRAMMAR_LESSONS.length];
    return (
      <div>
        <button type="button" className="btn btn-secondary btn-sm mb-3" onClick={() => { setActiveId(null); setShowQuiz(false); }}>
          <ArrowLeft size={15} /> All Grammar Lessons
        </button>

        <div className="card mb-4">
          <div className="flex items-center justify-between gap-2 mb-2" style={{ flexWrap: 'wrap' }}>
            <div className="flex items-center gap-2" style={{ flexWrap: 'wrap' }}>
              <span className="chip chip-lavender">{activeLesson.category}</span>
              <span className={`chip ${activeLesson.level === 'Beginner Supplementary' ? 'chip-blue' : 'chip-matcha'}`}>
                {activeLesson.level || 'JLPT N5'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className={`icon-btn ${bookmarked ? 'active' : ''}`} onClick={() => toggleBookmark('grammar', activeLesson.id, activeLesson.title)} aria-label="Bookmark lesson">
                <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                className={`btn btn-sm ${done ? 'btn-matcha' : 'btn-primary'}`}
                onClick={() => markComplete('grammarCompleted', activeLesson.id, 20, activeLesson.title)}
              >
                <CheckCircle2 size={15} /> {done ? 'Completed' : 'Mark Complete'}
              </button>
            </div>
          </div>

          <h1 style={{ fontSize: '1.65rem' }}>{activeLesson.title}</h1>
          <div className="text-sm font-bold mt-2" style={{ color: 'var(--sakura-deep)' }}>
            What you will learn:{' '}
            <span style={{ color: 'var(--text-soft)', fontWeight: 600 }}>
              {activeLesson.objective || activeLesson.keyTakeaway}
            </span>
          </div>
          <p className="text-soft mt-2">{activeLesson.summary}</p>
          {effectiveHinglish && activeLesson.hinglish && (
            <div className="text-sm mt-2 hi" style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--butter-soft)', border: '1px solid var(--butter)' }}>
              <strong>Hindi / Hinglish Explanation:</strong> {activeLesson.hinglish}
            </div>
          )}

          <div style={{ marginTop: 14, padding: '12px 16px', borderRadius: 14, background: 'var(--sakura-soft)', border: '1px solid var(--sakura-mid)' }}>
            <div className="text-xs font-bold" style={{ color: 'var(--sakura-deep)' }}>SENTENCE FORMULA</div>
            <div className="jp font-bold mt-1" style={{ fontSize: '1.05rem' }}>{activeLesson.formula}</div>
          </div>

          <details style={{ marginTop: 14, padding: '10px 14px', borderRadius: 12, background: 'var(--bg-subtle)' }}>
            <summary style={{ fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer' }}>When to use it &amp; extra tips (tap to expand)</summary>
            <div className="mt-2 text-sm text-soft">
              <div><strong>When to use it:</strong> {activeLesson.whenToUse}</div>
              {activeLesson.prerequisite && <div className="mt-2"><strong>Helpful first:</strong> {activeLesson.prerequisite}</div>}
            </div>
          </details>
        </div>

        <h2 style={{ fontSize: '1.2rem', marginBottom: 12 }}>Example Sentences ({activeLesson.examples.length})</h2>
        <div className="flex flex-col gap-3 mb-4">
          {activeLesson.examples.map((ex, i) => (
            <div key={i} className="card" style={{ padding: 16 }}>
              <div className="flex items-center justify-between gap-2">
                <div className="jp font-bold" style={{ fontSize: '1.18rem' }}>{ex.jp}</div>
                <div className="flex gap-1">
                  <AudioButton text={ex.jp} compact />
                  <AudioButton text={ex.jp} slow compact />
                </div>
              </div>
              {effectiveFurigana && <div className="text-xs text-muted jp mt-1">{ex.reading}</div>}
              {effectiveRomaji && <div className="text-xs text-soft mt-1">{ex.romaji}</div>}
              <div className="font-bold text-sm mt-2">{ex.en}</div>
              <div className="text-xs text-soft mt-2" style={{ padding: '6px 10px', borderRadius: 10, background: 'var(--bg-subtle)' }}>
                <strong>Breakdown:</strong> {ex.breakdown}
              </div>
            </div>
          ))}
        </div>

        <details className="card mb-4" style={{ cursor: 'pointer' }}>
          <summary style={{ fontWeight: 800, fontSize: '0.98rem' }}>Common mistakes, comparison &amp; summary</summary>
          <div className="grid-2 mt-3" style={{ cursor: 'default' }}>
            <div style={{ padding: 14, borderRadius: 14, background: 'var(--sakura-soft)' }}>
              <div className="font-bold text-sm mb-2">Common Mistakes</div>
              <ul style={{ margin: 0, paddingLeft: 18 }} className="text-sm text-soft">
                {activeLesson.mistakes.map((m, i) => <li key={i} style={{ marginBottom: 6 }}>{m}</li>)}
              </ul>
            </div>
            <div style={{ padding: 14, borderRadius: 14, background: 'var(--baby-blue-soft)' }}>
              <div className="font-bold text-sm mb-2">Comparison &amp; Summary</div>
              <p className="text-sm text-soft mb-2">{activeLesson.comparison}</p>
              <div className="notice notice-success"><span><strong>Remember:</strong> {activeLesson.keyTakeaway}</span></div>
            </div>
          </div>
        </details>

        {showQuiz ? (
          <QuizEngine
            title={`${activeLesson.title} Mini Quiz`}
            questions={activeLesson.quiz.map((q) => ({ prompt: q.q, options: q.options, answer: q.answer, exp: q.exp, weakKey: `grammar:${activeLesson.id}`, weakLabel: activeLesson.title }))}
            module="grammar"
            onComplete={({ score, total }) => {
              if (score === total) markComplete('grammarCompleted', activeLesson.id, 20, activeLesson.title);
            }}
            onExit={() => setShowQuiz(false)}
          />
        ) : (
          <MascotCallout
            mascot="sensei"
            action={<button type="button" className="btn btn-primary btn-sm" onClick={() => setShowQuiz(true)}>Take Mini Quiz</button>}
          >
            Ready to test what you just read? Pass the quick mini quiz to lock this pattern into memory!
          </MascotCallout>
        )}

        <div className="flex items-center justify-between gap-2 mt-4" style={{ flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setActiveId(null); setShowQuiz(false); }}>
            Back to All Lessons
          </button>
          <button type="button" className="btn btn-matcha btn-sm" onClick={() => { setActiveId(nextLesson.id); setShowQuiz(false); window.scrollTo({ top: 0, behavior: 'instant' }); }}>
            Next Lesson: {nextLesson.title.slice(0, 28)}…
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Japanese Grammar Course <span className="jp-sub">ぶんぽう</span></h1>
          <p className="page-subtitle">
            Structured from absolute zero: word order, all <strong>15 essential particles</strong>, polite endings, adjectives, verb groups, て-form, and everyday patterns.
          </p>
        </div>
        <span className="chip chip-butter" style={{ padding: '8px 14px' }}>
          {state.grammarCompleted.length} / {GRAMMAR_LESSONS.length} Completed
        </span>
      </div>

      <MascotCallout mascot="yuki">
        Start with <strong>Foundations</strong>, then learn the <strong>15 Particles</strong> one calm lesson at a time — they are the glue that unlocks every Japanese sentence!
      </MascotCallout>

      <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
        {['All', ...GRAMMAR_CATEGORIES].map((cat) => (
          <button key={cat} type="button" className={`filter-chip ${category === cat ? 'active' : ''}`} onClick={() => setCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {filtered.map((g) => {
          const done = state.grammarCompleted.includes(g.id);
          return (
            <button
              key={g.id}
              type="button"
              className="card card-interactive"
              style={{ textAlign: 'left', borderColor: done ? 'var(--matcha)' : undefined }}
              onClick={() => setActiveId(g.id)}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className={`chip ${g.category === 'Particles' ? 'chip-sakura' : g.category === 'Foundations' ? 'chip-blue' : 'chip-lavender'}`}>{g.category}</span>
                {done && <span className="chip chip-matcha"><CheckCircle2 size={13} /> Done</span>}
              </div>
              <div className="font-bold" style={{ fontSize: '1.08rem' }}>{g.title}</div>
              <p className="text-sm text-soft mt-1">{g.summary.slice(0, 115)}…</p>
              <div className="text-xs text-muted mt-2" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Layers size={13} /> {g.examples.length} examples · {g.quiz.length} quiz Qs
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
