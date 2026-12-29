import React, { useMemo } from 'react';
import {
  ArrowRight, Flame, Star, Sparkles, BookOpen, BookMarked, Layers,
  CheckCircle2, CalendarCheck, FolderDown, BarChart3, Map, RotateCcw,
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
  const { state, navigate, effectiveRomaji, effectiveHindi, effectiveHinglish, effectiveGuidance } = useApp();

  const dayIndex = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / (1000 * 60 * 60 * 24));
  }, []);

  const dailyVocab = VOCABULARY[dayIndex % VOCABULARY.length];
  const dailyKanji = KANJI_LIST[dayIndex % KANJI_LIST.length];

  const hiraMastered = HIRAGANA_BASIC.filter((h) => state.hiraganaStats[h.char]?.mastered).length;
  const kataMastered = KATAKANA_BASIC.filter((k) => state.katakanaStats[k.char]?.mastered).length;
  const vocabKnown = state.vocabKnown.length;
  const kanjiKnown = state.kanjiKnown.length;
  const grammarDone = state.grammarCompleted.length;
  const readingDone = state.readingCompleted.length;
  const listeningDone = state.listeningCompleted.length;

  const pct = (done, total) => (total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0);
  const overallPct = Math.round(
    (pct(hiraMastered, HIRAGANA_BASIC.length) +
      pct(kataMastered, KATAKANA_BASIC.length) +
      pct(vocabKnown, VOCABULARY.length) +
      pct(kanjiKnown, KANJI_LIST.length) +
      pct(grammarDone, GRAMMAR_LESSONS.length) +
      pct(readingDone, READING_PASSAGES.length) +
      pct(listeningDone, LISTENING_EXERCISES.length)) / 7
  );

  const goalPct = pct(state.todayXp, state.settings.dailyGoalXp);
  const isBrandNew = state.xp === 0 && hiraMastered === 0 && vocabKnown === 0;
  const continuePage = state.lastPage && state.lastPage !== 'home' ? state.lastPage : (hiraMastered < 46 ? 'hiragana' : 'vocabulary');

  const pathSteps = [
    { label: 'Start here — Learn Hiragana first', meta: `${hiraMastered}/${HIRAGANA_BASIC.length} mastered`, page: 'hiragana', done: hiraMastered >= 40, icon: Sparkles },
    { label: 'Learn Katakana', meta: `${kataMastered}/${KATAKANA_BASIC.length} mastered`, page: 'katakana', done: kataMastered >= 40, icon: Sparkles },
    { label: 'Practice your first 10 Japanese words', meta: `${vocabKnown}/${VOCABULARY.length} known`, page: 'vocabulary', done: vocabKnown >= 10, icon: BookOpen },
    { label: 'Learn Beginner Grammar', meta: `${grammarDone}/${GRAMMAR_LESSONS.length} done`, page: 'grammar', done: grammarDone >= 10, icon: Layers },
    { label: 'Discover Essential Kanji', meta: `${kanjiKnown}/${KANJI_LIST.length} known`, page: 'kanji', done: kanjiKnown >= 25, icon: BookMarked },
    { label: 'Test & Revise Difficult Words', meta: `${(state.mistakes || []).filter((m) => !m.resolved).length} waiting`, page: 'mistakes', done: false, icon: RotateCcw },
  ];

  return (
    <div>
      {/* Calm Beginner-First Hero */}
      <section className="hero-banner">
        <img src={`${import.meta.env.BASE_URL}images/hero-desk.jpg`} alt="" className="hero-bg-img" aria-hidden="true" />
        <div className="hero-overlay" />
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>ZERO TO JAPAN <span className="jp" style={{ fontSize: '0.78em', color: 'var(--sakura-deep)' }}>さくらN5</span></h1>
            <p>
              Learn Japanese from zero, one calm step at a time. Built for complete beginners with <strong>Hiragana</strong>, <strong>Katakana</strong>, <strong>{VOCABULARY.length} words</strong> (English{effectiveHindi ? ' & हिंदी' : ''}), <strong>Kanji</strong>, <strong>Grammar</strong>, flashcards, and quizzes — safe, free, and ad-free.
            </p>
            <div className="btn-group">
              <button type="button" className="btn btn-primary" onClick={() => navigate(isBrandNew ? 'hiragana' : continuePage)}>
                {isBrandNew ? 'Start Learning Japanese' : 'Continue Learning'} <ArrowRight size={17} aria-hidden="true" />
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate('daily-practice')}>
                <CalendarCheck size={16} aria-hidden="true" /> Daily Practice
              </button>
            </div>
          </div>
          <div className="hero-mascot-wrap">
            <img src={`${import.meta.env.BASE_URL}images/mochi.jpg`} alt="Mochi the white cat guide" />
          </div>
        </div>
      </section>

      {effectiveGuidance && (
        <div className="notice notice-sakura mb-4">
          <Sparkles size={17} aria-hidden="true" style={{ flexShrink: 0 }} />
          <span>
            <strong>New to Japanese?</strong> Follow Steps 1 → 6 below! You never have to rush — missing a day never deletes your progress or punishes you.
          </span>
        </div>
      )}

      {/* Simple 3-Stat Bar */}
      <div className="grid-3 mb-4">
        <div className="card card-soft-sakura">
          <div className="flex items-center justify-between mb-1">
            <span className="card-title"><Star size={17} color="var(--sakura-deep)" aria-hidden="true" /> Daily Goal</span>
            <span className="chip chip-sakura">{goalPct}%</span>
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>
            {state.todayXp} <span className="text-sm text-soft">/ {state.settings.dailyGoalXp} XP</span>
          </div>
          <div className="progress-track mt-2"><div className="progress-fill" style={{ width: `${goalPct}%` }} /></div>
        </div>

        <div className="card card-soft-peach">
          <div className="flex items-center justify-between mb-1">
            <span className="card-title"><Flame size={17} color="var(--peach-deep)" aria-hidden="true" /> Learning Days</span>
            <span className="chip chip-peach">Best: {state.longestStreak}d</span>
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{state.streak} {state.streak === 1 ? 'day' : 'days'}</div>
          <div className="text-xs text-soft mt-1">Study at your own calm pace</div>
        </div>

        <div className="card card-soft-matcha">
          <div className="flex items-center justify-between mb-1">
            <span className="card-title"><CheckCircle2 size={17} color="var(--matcha-deep)" aria-hidden="true" /> Course Progress</span>
            <span className="chip chip-matcha">{overallPct}%</span>
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{overallPct}%</div>
          <div className="progress-track mt-2"><div className="progress-fill matcha" style={{ width: `${overallPct}%` }} /></div>
        </div>
      </div>

      {/* Clear Next Actions */}
      <div className="grid-2 mb-4">
        <div className="card">
          <h2 className="card-title mb-3">Your Simple Learning Path</h2>
          <div className="flex flex-col gap-2">
            {pathSteps.map((st, idx) => {
              const Icon = st.icon;
              return (
                <button
                  key={st.label}
                  type="button"
                  onClick={() => navigate(st.page)}
                  className="flex items-center gap-3"
                  style={{
                    width: '100%', padding: '10px 12px', minHeight: 48, borderRadius: 14,
                    border: `1px solid ${st.done ? 'var(--matcha)' : 'var(--border)'}`,
                    background: st.done ? 'var(--matcha-soft)' : 'var(--surface-paper)',
                    textAlign: 'left',
                  }}
                >
                  <span style={{
                    width: 32, height: 32, borderRadius: 10, display: 'inline-flex',
                    alignItems: 'center', justifyContent: 'center',
                    background: st.done ? 'var(--matcha)' : 'var(--sakura-soft)',
                    color: st.done ? '#fff' : 'var(--sakura-deep)', flexShrink: 0,
                  }}>
                    {st.done ? <CheckCircle2 size={17} aria-hidden="true" /> : <Icon size={17} aria-hidden="true" />}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div className="font-bold text-sm">{idx + 1}. {st.label}</div>
                    <div className="text-xs text-muted">{st.meta}</div>
                  </div>
                  <ArrowRight size={15} color="var(--text-muted)" aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <button type="button" className="btn btn-secondary btn-sm mt-3 w-full" onClick={() => navigate('curriculum')}>
            <Map size={14} aria-hidden="true" /> View Full 10-Stage Curriculum Map
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <div className="card">
            <div className="flex items-center justify-between mb-1">
              <span className="chip chip-matcha">Word of the Day</span>
              <AudioButton text={dailyVocab.reading} compact />
            </div>
            <div className="jp-lg">{dailyVocab.jp}</div>
            <div className="text-sm text-muted">
              <span className="jp">{dailyVocab.reading}</span>
              {effectiveRomaji && <span> · {dailyVocab.romaji}</span>}
            </div>
            <div className="font-bold mt-1">{dailyVocab.en}</div>
            {effectiveHindi && dailyVocab.hi && <div className="text-sm hi text-soft mt-1">{dailyVocab.hi}</div>}
            {effectiveHinglish && dailyVocab.hinglish && <div className="text-xs text-muted mt-1">Hint: {dailyVocab.hinglish}</div>}
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-1">
              <span className="chip chip-lavender">Kanji of the Day</span>
              <span className="chip chip-neutral">{dailyKanji.strokes} strokes</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="jp-lg">{dailyKanji.char}</span>
              <div>
                <div className="font-bold">{dailyKanji.meaning}</div>
                <div className="text-xs text-soft">{dailyKanji.mnemonic}</div>
              </div>
            </div>
          </div>

          <div className="grid-2" style={{ gap: 10 }}>
            <button type="button" className="card card-interactive" style={{ textAlign: 'left', padding: 14 }} onClick={() => navigate('dashboard')}>
              <BarChart3 size={18} color="var(--baby-blue-deep)" aria-hidden="true" />
              <div className="font-bold text-sm mt-1">My Progress</div>
            </button>
            <button type="button" className="card card-interactive" style={{ textAlign: 'left', padding: 14 }} onClick={() => navigate('resources')}>
              <FolderDown size={18} color="var(--sakura-deep)" aria-hidden="true" />
              <div className="font-bold text-sm mt-1">PDFs &amp; Slides</div>
            </button>
          </div>
        </div>
      </div>

      <MascotCallout
        mascot="sakura"
        action={<button type="button" className="btn btn-soft btn-sm" onClick={() => navigate('vocabulary')}>Explore {VOCABULARY.length} Words</button>}
      >
        Not sure where to start? Press <strong>Start Learning Japanese</strong> above — or open <strong>Daily Practice</strong> for a calm 5-minute routine!
      </MascotCallout>
    </div>
  );
}
