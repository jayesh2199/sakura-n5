import React from 'react';
import { Flame, Star, Target, AlertTriangle, CheckCircle2, ArrowRight, Trophy } from 'lucide-react';
import { HIRAGANA_BASIC } from '../data/hiragana';
import { KATAKANA_BASIC } from '../data/katakana';
import { VOCABULARY } from '../data/vocabulary';
import { KANJI_LIST } from '../data/kanji';
import { GRAMMAR_LESSONS } from '../data/grammar';
import { READING_PASSAGES } from '../data/reading';
import { LISTENING_EXERCISES } from '../data/listening';
import { SPEAKING_PHRASES } from '../data/pronunciation';
import { WRITING_DRILLS, CONVERSATION_DIALOGUES } from '../data/writingConversations';
import { useApp } from '../context/AppContext';
import MascotCallout from '../components/MascotCallout';

export default function DashboardPage() {
  const { state, navigate } = useApp();

  const pct = (d, t) => (t > 0 ? Math.min(100, Math.round((d / t) * 100)) : 0);

  const modules = [
    { label: 'Hiragana', done: HIRAGANA_BASIC.filter((h) => state.hiraganaStats[h.char]?.mastered).length, total: HIRAGANA_BASIC.length, color: '', page: 'hiragana' },
    { label: 'Katakana', done: KATAKANA_BASIC.filter((k) => state.katakanaStats[k.char]?.mastered).length, total: KATAKANA_BASIC.length, color: 'blue', page: 'katakana' },
    { label: 'Vocabulary', done: state.vocabKnown.length, total: VOCABULARY.length, color: 'matcha', page: 'vocabulary' },
    { label: 'Kanji', done: state.kanjiKnown.length, total: KANJI_LIST.length, color: 'lavender', page: 'kanji' },
    { label: 'Grammar', done: state.grammarCompleted.length, total: GRAMMAR_LESSONS.length, color: 'butter', page: 'grammar' },
    { label: 'Reading', done: state.readingCompleted.length, total: READING_PASSAGES.length, color: '', page: 'reading' },
    { label: 'Listening', done: state.listeningCompleted.length, total: LISTENING_EXERCISES.length, color: 'blue', page: 'listening' },
    { label: 'Speaking', done: state.speakingPracticed.length, total: SPEAKING_PHRASES.length, color: 'lavender', page: 'speaking' },
    { label: 'Writing & Dialogues', done: state.writingCompleted.length, total: WRITING_DRILLS.length + CONVERSATION_DIALOGUES.length, color: 'matcha', page: 'writing' },
  ];

  const overall = Math.round(modules.reduce((acc, m) => acc + pct(m.done, m.total), 0) / modules.length);
  const dueCards = Object.values(state.srsCards).filter((c) => c.dueDate <= Date.now()).length;
  const avgAccuracy = state.quizHistory.length > 0
    ? Math.round(state.quizHistory.reduce((a, q) => a + q.accuracy, 0) / state.quizHistory.length)
    : null;

  // Real weakness detection strictly from recorded errors!
  const weaknesses = Object.values(state.weakTopics || {})
    .filter((w) => w.errors > 0)
    .sort((a, b) => b.errors - a.errors)
    .slice(0, 6);

  // Last 7 days XP bar chart
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { label: d.toLocaleDateString(undefined, { weekday: 'short' }), xp: state.dailyLog[key]?.xp || 0 };
  });
  const maxXp = Math.max(state.settings.dailyGoalXp, ...last7.map((d) => d.xp), 20);

  // Real achievements
  const badges = [
    { name: 'First Step', unlocked: state.xp >= 10, desc: 'Earn your first 10 XP' },
    { name: 'Kana Explorer', unlocked: modules[0].done >= 10, desc: 'Master 10 Hiragana' },
    { name: 'Word Collector', unlocked: state.vocabKnown.length >= 20, desc: 'Mark 20 words Known' },
    { name: 'Quiz Champion', unlocked: state.quizHistory.some((q) => q.accuracy >= 90), desc: 'Score 90%+ on a quiz' },
    { name: 'Streak Sprout', unlocked: state.streak >= 3, desc: 'Study 3 days in a row' },
    { name: 'Exam Brave', unlocked: state.mockHistory.length >= 1, desc: 'Complete a mock test' },
  ];

  // Dynamic recommendations based on real learner data
  const recommendations = [];
  if (dueCards > 0) recommendations.push({ text: `Review ${dueCards} due flashcard${dueCards > 1 ? 's' : ''} in Spaced Repetition.`, page: 'flashcards', cta: 'Review Cards' });
  if (weaknesses.length > 0) recommendations.push({ text: `Revisit “${weaknesses[0].label}” (${weaknesses[0].errors} recent error${weaknesses[0].errors > 1 ? 's' : ''}).`, page: weaknesses[0].module === 'sentence' ? 'sentence-builder' : weaknesses[0].module === 'listen' ? 'listening' : weaknesses[0].module, cta: 'Practice Now' });
  if (modules[0].done < 46) recommendations.push({ text: `Keep building Hiragana mastery (${modules[0].done}/46 mastered).`, page: 'hiragana', cta: 'Open Hiragana' });
  if (state.grammarCompleted.length < 3) recommendations.push({ text: 'Learn Japanese word order & core particles は / が / を.', page: 'grammar', cta: 'Open Grammar' });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Personal Progress Dashboard <span className="jp-sub">しんちょく</span></h1>
          <p className="page-subtitle">
            Every number below comes strictly from your real completed lessons, quizzes, flashcards, and practice sessions. Zero invented stats!
          </p>
        </div>
        <span className="chip chip-matcha" style={{ padding: '8px 14px' }}>Overall: {overall}%</span>
      </div>

      {/* KPI Strip */}
      <div className="grid-4 mb-4">
        <div className="card card-soft-sakura">
          <div className="text-xs font-bold text-muted">OVERALL COMPLETION</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 4 }}>{overall}%</div>
          <div className="progress-track mt-2"><div className="progress-fill" style={{ width: `${overall}%` }} /></div>
        </div>
        <div className="card card-soft-peach">
          <div className="text-xs font-bold text-muted flex items-center gap-1"><Flame size={14} /> STREAK</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 4 }}>{state.streak}d</div>
          <div className="text-xs text-soft mt-1">{state.totalSessions} total study days</div>
        </div>
        <div className="card card-soft-blue">
          <div className="text-xs font-bold text-muted flex items-center gap-1"><Target size={14} /> QUIZ ACCURACY</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 4 }}>{avgAccuracy !== null ? `${avgAccuracy}%` : '—'}</div>
          <div className="text-xs text-soft mt-1">{state.quizHistory.length} quizzes taken</div>
        </div>
        <div className="card card-soft-butter">
          <div className="text-xs font-bold text-muted flex items-center gap-1"><Star size={14} /> DUE REVISION</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 4 }}>{dueCards}</div>
          <div className="text-xs text-soft mt-1">{state.xp} total XP earned</div>
        </div>
      </div>

      <div className="grid-2 mb-4">
        {/* All Modules Completion */}
        <div className="card">
          <h2 className="card-title mb-3">Module-by-Module Progress</h2>
          <div className="flex flex-col gap-3">
            {modules.map((m) => {
              const p = pct(m.done, m.total);
              return (
                <button key={m.label} type="button" onClick={() => navigate(m.page)} style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', width: '100%' }}>
                  <div className="flex items-center justify-between text-sm font-bold mb-1">
                    <span>{m.label}</span>
                    <span className="text-muted">{m.done} / {m.total} ({p}%)</span>
                  </div>
                  <div className="progress-track"><div className={`progress-fill ${m.color}`} style={{ width: `${p}%` }} /></div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Last 7 Days SVG Bar Chart */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h2 className="card-title mb-1">Last 7 Days Activity (XP)</h2>
            <p className="text-xs text-muted mb-3">Daily goal line: {state.settings.dailyGoalXp} XP</p>
          </div>
          <svg viewBox="0 0 360 175" style={{ width: '100%', height: 'auto' }} role="img" aria-label="Last 7 days XP bar chart">
            <line
              x1="12"
              y1={140 - (state.settings.dailyGoalXp / maxXp) * 110}
              x2="348"
              y2={140 - (state.settings.dailyGoalXp / maxXp) * 110}
              stroke="var(--sakura)"
              strokeDasharray="5 5"
              strokeWidth="1.5"
            />
            {last7.map((d, i) => {
              const barH = Math.max(4, (d.xp / maxXp) * 110);
              const x = 22 + i * 48;
              return (
                <g key={i}>
                  <rect x={x} y={140 - barH} width="30" height={barH} rx="8" fill={d.xp >= state.settings.dailyGoalXp ? 'var(--matcha)' : 'var(--baby-blue)'} />
                  <text x={x + 15} y={133 - barH} textAnchor="middle" fontSize="10" fill="var(--text-soft)" fontWeight="700">{d.xp > 0 ? d.xp : ''}</text>
                  <text x={x + 15} y="160" textAnchor="middle" fontSize="11" fill="var(--text-muted)" fontWeight="700">{d.label}</text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Weakness Detection & Personalized Recommendations */}
      <div className="grid-2 mb-4">
        <div className="card">
          <h2 className="card-title mb-3"><AlertTriangle size={18} color="var(--warning)" /> Weakness Detector</h2>
          {weaknesses.length === 0 ? (
            <p className="text-sm text-soft">No recurring mistakes detected yet! Take a few quizzes in Hiragana, Vocabulary, Grammar, or Kanji and tricky items will appear here automatically.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {weaknesses.map((w, i) => (
                <div key={i} className="flex items-center justify-between" style={{ padding: '10px 12px', borderRadius: 12, background: 'var(--danger-soft)' }}>
                  <span className="font-bold text-sm jp">{w.label}</span>
                  <span className="chip chip-sakura">{w.errors} miss{w.errors > 1 ? 'es' : ''}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="card-title mb-3"><CheckCircle2 size={18} color="var(--matcha-deep)" /> Recommended Next Steps</h2>
          <div className="flex flex-col gap-2">
            {recommendations.map((r, i) => (
              <div key={i} className="flex items-center justify-between gap-2" style={{ padding: '10px 12px', borderRadius: 12, background: 'var(--bg-subtle)' }}>
                <span className="text-sm">{r.text}</span>
                <button type="button" className="btn btn-soft btn-sm" onClick={() => navigate(r.page)} style={{ flexShrink: 0 }}>
                  {r.cta} <ArrowRight size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="card mb-4">
        <h2 className="card-title mb-3"><Trophy size={18} color="var(--butter-deep)" /> Milestones & Badges</h2>
        <div className="grid-3">
          {badges.map((b) => (
            <div key={b.name} style={{ padding: 14, borderRadius: 16, border: `1px solid ${b.unlocked ? 'var(--butter)' : 'var(--border)'}`, background: b.unlocked ? 'var(--butter-soft)' : 'var(--bg-subtle)', opacity: b.unlocked ? 1 : 0.65 }}>
              <div className="font-bold text-sm">{b.unlocked ? '★ ' : '○ '}{b.name}</div>
              <div className="text-xs text-soft mt-1">{b.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <MascotCallout mascot="mochi">
        Slow, steady study beats cramming every single time. Celebrate every tiny percentage point — you’re building a real skill!
      </MascotCallout>
    </div>
  );
}
