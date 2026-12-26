import React, { useMemo } from 'react';
import {
  ArrowRight, Flame, Star, Sparkles, BookOpen, BookMarked, Layers,
  WalletCards, CheckCircle2, RotateCcw, Headphones, FileText,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HIRAGANA_BASIC } from '../data/hiragana';
import { KATAKANA_BASIC } from '../data/katakana';
import { VOCABULARY } from '../data/vocabulary';
import { KANJI_LIST } from '../data/kanji';
import { GRAMMAR_LESSONS } from '../data/grammar';
import { READING_PASSAGES } from '../data/reading';
import { LISTENING_EXERCISES } from '../data/listening';
import MascotCallout from '../components/MascotCallout';
import AudioButton from '../components/AudioButton';

export default function HomePage() {
  const { state, navigate, effectiveRomaji, effectiveHinglish } = useApp();

  // Deterministic "Daily" picks by day of year so they feel fresh each day!
  const dayIndex = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / (1000 * 60 * 60 * 24));
  }, []);

  const dailyVocab = VOCABULARY[dayIndex % VOCABULARY.length];
  const dailyKanji = KANJI_LIST[dayIndex % KANJI_LIST.length];
  const dailyGrammar = GRAMMAR_LESSONS[dayIndex % GRAMMAR_LESSONS.length];

  // Real progress calculations — ZERO faked numbers!
  const hiraMastered = HIRAGANA_BASIC.filter((h) => state.hiraganaStats[h.char]?.mastered).length;
  const kataMastered = KATAKANA_BASIC.filter((k) => state.katakanaStats[k.char]?.mastered).length;
  const vocabKnown = state.vocabKnown.length;
  const kanjiKnown = state.kanjiKnown.length;
  const grammarDone = state.grammarCompleted.length;
  const readingDone = state.readingCompleted.length;
  const listeningDone = state.listeningCompleted.length;

  const pct = (done, total) => (total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0);
  const moduleProgress = [
    { label: 'Hiragana', done: hiraMastered, total: HIRAGANA_BASIC.length, color: '', page: 'hiragana' },
    { label: 'Katakana', done: kataMastered, total: KATAKANA_BASIC.length, color: 'blue', page: 'katakana' },
    { label: 'Vocabulary', done: vocabKnown, total: VOCABULARY.length, color: 'matcha', page: 'vocabulary' },
    { label: 'Kanji', done: kanjiKnown, total: KANJI_LIST.length, color: 'lavender', page: 'kanji' },
    { label: 'Grammar', done: grammarDone, total: GRAMMAR_LESSONS.length, color: 'butter', page: 'grammar' },
    { label: 'Reading', done: readingDone, total: READING_PASSAGES.length, color: '', page: 'reading' },
    { label: 'Listening', done: listeningDone, total: LISTENING_EXERCISES.length, color: 'blue', page: 'listening' },
  ];

  const overallPct = Math.round(
    moduleProgress.reduce((acc, m) => acc + pct(m.done, m.total), 0) / moduleProgress.length
  );

  const dueCards = Object.values(state.srsCards).filter((c) => c.dueDate <= Date.now()).length;
  const goalPct = pct(state.todayXp, state.settings.dailyGoalXp);

  const learningPath = [
    { title: '1. Hiragana Script', desc: `${hiraMastered}/${HIRAGANA_BASIC.length} mastered`, page: 'hiragana', done: hiraMastered >= 40, icon: Sparkles },
    { title: '2. Katakana Script', desc: `${kataMastered}/${KATAKANA_BASIC.length} mastered`, page: 'katakana', done: kataMastered >= 40, icon: Sparkles },
    { title: '3. Core Vocabulary', desc: `${vocabKnown}/${VOCABULARY.length} known`, page: 'vocabulary', done: vocabKnown >= 40, icon: BookOpen },
    { title: '4. Essential Grammar', desc: `${grammarDone}/${GRAMMAR_LESSONS.length} completed`, page: 'grammar', done: grammarDone >= 8, icon: Layers },
    { title: '5. Kanji Study List', desc: `${kanjiKnown}/${KANJI_LIST.length} known`, page: 'kanji', done: kanjiKnown >= 20, icon: BookMarked },
    { title: '6. Reading & Listening', desc: `${readingDone + listeningDone} completed`, page: 'reading', done: readingDone >= 4, icon: FileText },
  ];

  const continuePage = state.lastPage && state.lastPage !== 'home' ? state.lastPage : (hiraMastered < 46 ? 'hiragana' : 'vocabulary');

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-banner">
        <img src={`${import.meta.env.BASE_URL}images/hero-desk.jpg`} alt="" className="hero-bg-img" aria-hidden="true" />
        <div className="hero-overlay" />
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>Welcome to <span style={{ color: 'var(--sakura-deep)' }}>SakuraN5</span> <span className="jp" style={{ fontSize: '0.8em' }}>さくら</span></h1>
            <p>
              Take calm, joyful steps from your very first <strong>あ</strong> to reading, listening, and practicing for JLPT N5 — explained in plain English{effectiveHinglish ? ' with helpful Hinglish hints' : ''}.
            </p>
            <div className="btn-group">
              <button type="button" className="btn btn-primary" onClick={() => navigate(continuePage)}>
                Continue Learning <ArrowRight size={17} />
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate('flashcards')}>
                <RotateCcw size={16} /> Quick Revision {dueCards > 0 ? `(${dueCards} due)` : ''}
              </button>
            </div>
          </div>
          <div className="hero-mascot-wrap">
            <img src={`${import.meta.env.BASE_URL}images/mochi.jpg`} alt="Mochi the friendly white cat mascot" />
          </div>
        </div>
      </section>

      {/* Daily Goal + Streak + Overall Progress */}
      <div className="grid-3 mb-4">
        <div className="card card-soft-sakura">
          <div className="flex items-center justify-between mb-2">
            <span className="card-title"><Star size={18} color="var(--sakura-deep)" /> Daily Goal</span>
            <span className="chip chip-sakura">{goalPct}%</span>
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 800 }}>
            {state.todayXp} <span className="text-sm text-soft font-bold">/ {state.settings.dailyGoalXp} XP</span>
          </div>
          <div className="progress-track mt-2">
            <div className="progress-fill" style={{ width: `${goalPct}%` }} />
          </div>
          <p className="text-xs text-soft mt-2">
            {goalPct >= 100 ? 'Goal reached today! Take a cozy matcha break.' : 'Complete a short quiz or lesson to grow today’s bar.'}
          </p>
        </div>

        <div className="card card-soft-peach">
          <div className="flex items-center justify-between mb-2">
            <span className="card-title"><Flame size={18} color="var(--peach-deep)" /> Study Streak</span>
            <span className="chip chip-peach">Best: {state.longestStreak}d</span>
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 800 }}>
            {state.streak} {state.streak === 1 ? 'day' : 'days'}
          </div>
          <p className="text-xs text-soft mt-2">
            Missing a day never erases what you learned. Come back gently whenever you’re ready!
          </p>
        </div>

        <div className="card card-soft-matcha">
          <div className="flex items-center justify-between mb-2">
            <span className="card-title"><CheckCircle2 size={18} color="var(--matcha-deep)" /> Overall Progress</span>
            <span className="chip chip-matcha">{overallPct}%</span>
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 800 }}>
            {overallPct}% <span className="text-sm text-soft font-bold">across 7 modules</span>
          </div>
          <div className="progress-track mt-2">
            <div className="progress-fill matcha" style={{ width: `${overallPct}%` }} />
          </div>
          <button type="button" className="btn btn-secondary btn-sm mt-2" onClick={() => navigate('dashboard')}>
            View Full Dashboard
          </button>
        </div>
      </div>

      {/* Sakura Daily Challenge */}
      <MascotCallout
        mascot="sakura"
        title="Sakura · Today’s Gentle Challenge"
        action={
          <button type="button" className="btn btn-blue btn-sm" onClick={() => navigate('hiragana')}>
            Start Now
          </button>
        }
      >
        Pick just one small win today: learn <strong>5 new words</strong>, try a quick <strong>Hiragana recognition quiz</strong>, or listen to one short dialogue in the Listening Centre.
      </MascotCallout>

      {/* Daily Study Picks */}
      <h2 style={{ fontSize: '1.2rem', marginBottom: 12 }}>Today’s Curated Picks</h2>
      <div className="grid-3 mb-4">
        <div className="card card-interactive">
          <div className="flex items-center justify-between mb-2">
            <span className="chip chip-matcha">Daily Word</span>
            <AudioButton text={dailyVocab.reading} compact />
          </div>
          <div className="jp-lg">{dailyVocab.jp}</div>
          <div className="text-sm text-muted">
            <span className="jp">{dailyVocab.reading}</span>
            {effectiveRomaji && <span> · {dailyVocab.romaji}</span>}
          </div>
          <div className="font-bold mt-2">{dailyVocab.en}</div>
          {effectiveHinglish && <div className="text-xs text-soft mt-1">Hinglish: {dailyVocab.hinglish}</div>}
          <button type="button" className="btn btn-soft btn-sm mt-3 w-full" onClick={() => navigate('vocabulary')}>
            Explore Vocabulary
          </button>
        </div>

        <div className="card card-interactive">
          <div className="flex items-center justify-between mb-2">
            <span className="chip chip-lavender">Daily Kanji</span>
            <span className="chip chip-neutral">{dailyKanji.strokes} strokes</span>
          </div>
          <div className="jp-lg">{dailyKanji.char}</div>
          <div className="font-bold">{dailyKanji.meaning}</div>
          <div className="text-xs text-soft mt-1 jp">
            On: {dailyKanji.onyomi.join('・') || '—'} · Kun: {dailyKanji.kunyomi.join('・') || '—'}
          </div>
          <div className="text-xs text-muted mt-2">{dailyKanji.mnemonic}</div>
          <button type="button" className="btn btn-soft btn-sm mt-3 w-full" onClick={() => navigate('kanji')}>
            Open Kanji Centre
          </button>
        </div>

        <div className="card card-interactive">
          <div className="flex items-center justify-between mb-2">
            <span className="chip chip-butter">Daily Grammar</span>
            <span className="chip chip-neutral">{dailyGrammar.category}</span>
          </div>
          <div className="font-bold mt-1" style={{ fontSize: '1.05rem' }}>{dailyGrammar.title}</div>
          <div className="text-xs text-soft mt-2" style={{ background: 'var(--bg-subtle)', padding: '6px 10px', borderRadius: 10 }}>
            {dailyGrammar.formula}
          </div>
          <div className="text-sm text-soft mt-2">{dailyGrammar.keyTakeaway}</div>
          <button type="button" className="btn btn-soft btn-sm mt-3 w-full" onClick={() => navigate('grammar')}>
            Read Full Lesson
          </button>
        </div>
      </div>

      {/* Course Completion Bars */}
      <div className="grid-2 mb-4">
        <div className="card">
          <h2 className="card-title mb-3">Module Progress Snapshot</h2>
          <div className="flex flex-col gap-3">
            {moduleProgress.map((m) => {
              const p = pct(m.done, m.total);
              return (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => navigate(m.page)}
                  style={{ background: 'none', border: 'none', padding: '6px 0', minHeight: 42, textAlign: 'left', width: '100%' }}
                >
                  <div className="flex items-center justify-between text-sm font-bold mb-1">
                    <span>{m.label}</span>
                    <span className="text-muted">{m.done} / {m.total} ({p}%)</span>
                  </div>
                  <div className="progress-track">
                    <div className={`progress-fill ${m.color}`} style={{ width: `${p}%` }} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="card">
          <h2 className="card-title mb-3">Recommended Learning Path</h2>
          <div className="flex flex-col gap-2">
            {learningPath.map((step) => {
              const Icon = step.icon;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => navigate(step.page)}
                  className="flex items-center gap-3"
                  style={{
                    width: '100%', padding: '10px 12px', borderRadius: 14,
                    border: `1px solid ${step.done ? 'var(--matcha)' : 'var(--border)'}`,
                    background: step.done ? 'var(--matcha-soft)' : 'var(--surface-paper)',
                    textAlign: 'left',
                  }}
                >
                  <span style={{
                    width: 34, height: 34, borderRadius: 10, display: 'inline-flex',
                    alignItems: 'center', justifyContent: 'center',
                    background: step.done ? 'var(--matcha)' : 'var(--sakura-soft)',
                    color: step.done ? '#fff' : 'var(--sakura-deep)',
                  }}>
                    {step.done ? <CheckCircle2 size={18} /> : <Icon size={18} />}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div className="font-bold text-sm">{step.title}</div>
                    <div className="text-xs text-muted">{step.desc}</div>
                  </div>
                  <ArrowRight size={16} color="var(--text-muted)" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid-4">
        <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => navigate('sentence-builder')}>
          <Sparkles size={20} color="var(--sakura-deep)" />
          <div className="font-bold mt-2">Sentence Builder</div>
          <div className="text-xs text-muted">Arrange tiles into Japanese</div>
        </button>
        <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => navigate('listening')}>
          <Headphones size={20} color="var(--baby-blue-deep)" />
          <div className="font-bold mt-2">Listening Centre</div>
          <div className="text-xs text-muted">Audio drills & transcripts</div>
        </button>
        <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => navigate('flashcards')}>
          <WalletCards size={20} color="var(--matcha-deep)" />
          <div className="font-bold mt-2">Spaced Flashcards</div>
          <div className="text-xs text-muted">{dueCards} cards waiting for review</div>
        </button>
        <button type="button" className="card card-interactive" style={{ textAlign: 'left' }} onClick={() => navigate('exams')}>
          <BookMarked size={20} color="var(--lavender-deep)" />
          <div className="font-bold mt-2">JLPT Mock Exam</div>
          <div className="text-xs text-muted">Practice with section timers</div>
        </button>
      </div>
    </div>
  );
}
