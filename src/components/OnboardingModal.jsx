import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const EXPERIENCE_OPTIONS = [
  { id: 'absolute', title: 'Absolute Beginner', desc: 'I have never studied Japanese before.', next: 'hiragana', nextLabel: 'Hiragana Master Course' },
  { id: 'hiragana', title: 'I know Hiragana', desc: 'I can read basic あいうえお and want Katakana next.', next: 'katakana', nextLabel: 'Katakana Master Course' },
  { id: 'kana', title: 'I know Hiragana & Katakana', desc: 'I can read both scripts and want vocabulary & grammar.', next: 'grammar', nextLabel: 'Beginner Grammar Course' },
  { id: 'basic', title: 'I know basic Japanese', desc: 'I know some words/sentences and want N5 practice & exams.', next: 'daily-practice', nextLabel: 'Daily Practice Session' },
];

const GOALS = [
  { xp: 30, label: 'Calm · 5–10 min/day', desc: '30 XP daily target' },
  { xp: 50, label: 'Steady · 15 min/day', desc: '50 XP daily target (Recommended)' },
  { xp: 90, label: 'Focused · 25+ min/day', desc: '90 XP daily target' },
];

export default function OnboardingModal() {
  const { state, completeOnboarding, skipOnboarding } = useApp();
  const [step, setStep] = useState(1);
  const [exp, setExp] = useState('absolute');
  const [goalXp, setGoalXp] = useState(50);

  useEffect(() => {
    if (state.onboardingCompleted) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') skipOnboarding(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.onboardingCompleted, skipOnboarding]);

  if (state.onboardingCompleted) return null;

  const pickedExp = EXPERIENCE_OPTIONS.find((o) => o.id === exp) || EXPERIENCE_OPTIONS[0];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="onboard-title">
      <div className="modal-card" style={{ maxWidth: 540 }}>
        <div className="flex items-center justify-between mb-3">
          <span className="chip chip-sakura">Step {step} of 5</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={skipOnboarding}>
            <X size={14} /> Skip
          </button>
        </div>

        <div className="progress-track mb-4">
          <div className="progress-fill" style={{ width: `${(step / 5) * 100}%` }} />
        </div>

        {step === 1 && (
          <div style={{ textAlign: 'center', padding: '6px 0' }}>
            <img
              src={`${import.meta.env.BASE_URL}images/mochi.jpg`}
              alt="Mochi mascot"
              style={{ width: 96, height: 96, borderRadius: 28, margin: '0 auto 14px', border: '3px solid var(--sakura-mid)' }}
            />
            <h2 id="onboard-title" style={{ fontSize: '1.5rem' }}>Welcome to ZERO TO JAPAN <span className="jp">さくら</span></h2>
            <p className="text-soft mt-2">
              Your safe, calm, beginner-friendly home for learning Japanese from zero — completely free, ad-free, offline-ready, and saved privately on your device.
            </p>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 id="onboard-title" style={{ fontSize: '1.35rem' }}>How ZERO TO JAPAN Helps You Learn</h2>
            <p className="text-sm text-soft mt-1 mb-3">Everything follows one gentle path:</p>
            <div className="flex flex-col gap-2">
              <div style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--sakura-soft)' }}><strong>1. Learn:</strong> Hiragana, Katakana, Vocabulary, Grammar & Kanji</div>
              <div style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--baby-blue-soft)' }}><strong>2. Practice:</strong> Flashcards, Sentence Builder, Reading & Listening</div>
              <div style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--matcha-soft)' }}><strong>3. Test & Keep:</strong> N5 Mock Exams, Mistake Review & Printable PDFs</div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 id="onboard-title" style={{ fontSize: '1.35rem' }}>Where are you starting from?</h2>
            <p className="text-sm text-soft mt-1 mb-3">We’ll suggest the best first lesson (you can still explore everything freely).</p>
            <div className="flex flex-col gap-2">
              {EXPERIENCE_OPTIONS.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setExp(o.id)}
                  style={{
                    textAlign: 'left', padding: '12px 14px', borderRadius: 14,
                    border: `2px solid ${exp === o.id ? 'var(--sakura)' : 'var(--border)'}`,
                    background: exp === o.id ? 'var(--sakura-soft)' : 'var(--surface-paper)',
                  }}
                >
                  <div className="font-bold text-sm">{o.title}</div>
                  <div className="text-xs text-soft mt-1">{o.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 id="onboard-title" style={{ fontSize: '1.35rem' }}>Pick a gentle daily goal</h2>
            <p className="text-sm text-soft mt-1 mb-3">No stress — missing a day never deletes your progress.</p>
            <div className="flex flex-col gap-2">
              {GOALS.map((g) => (
                <button
                  key={g.xp}
                  type="button"
                  onClick={() => setGoalXp(g.xp)}
                  style={{
                    textAlign: 'left', padding: '12px 14px', borderRadius: 14,
                    border: `2px solid ${goalXp === g.xp ? 'var(--matcha)' : 'var(--border)'}`,
                    background: goalXp === g.xp ? 'var(--matcha-soft)' : 'var(--surface-paper)',
                  }}
                >
                  <div className="font-bold text-sm">{g.label}</div>
                  <div className="text-xs text-soft mt-1">{g.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div style={{ textAlign: 'center', padding: '6px 0' }}>
            <Sparkles size={36} color="var(--sakura-deep)" style={{ margin: '0 auto 10px' }} />
            <h2 id="onboard-title" style={{ fontSize: '1.45rem' }}>Your First Recommended Step</h2>
            <p className="text-soft mt-2">
              Based on your choice, we recommend starting with:
            </p>
            <div style={{ margin: '16px 0', padding: '14px 18px', borderRadius: 16, background: 'var(--sakura-soft)', border: '1px solid var(--sakura-mid)' }}>
              <strong style={{ fontSize: '1.1rem', color: 'var(--sakura-deep)' }}>{pickedExp.nextLabel}</strong>
              <div className="text-xs text-soft mt-1">Daily target: {goalXp} XP · Saved automatically on this device</div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-4" style={{ gap: 10 }}>
          {step > 1 ? (
            <button type="button" className="btn btn-secondary" onClick={() => setStep((s) => s - 1)}>Back</button>
          ) : (
            <button type="button" className="btn btn-secondary" onClick={skipOnboarding}>Explore Freely</button>
          )}

          {step < 5 ? (
            <button type="button" className="btn btn-primary" onClick={() => setStep((s) => s + 1)}>
              Next <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => completeOnboarding({ experienceLevel: exp, dailyGoalXp: goalXp, recommendedPage: pickedExp.next })}
            >
              Start Learning Japanese <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
