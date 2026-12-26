import React, { useState } from 'react';
import { Sun, Moon, BookOpenCheck, Volume2, RotateCcw, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getJapaneseVoices, speakJapanese } from '../utils/audio';

const LEARNING_MODES = [
  { id: 'beginner', title: 'Beginner Mode', desc: 'Detailed English explanations, Hiragana, Romaji, and Hinglish hints.' },
  { id: 'immersion', title: 'Japanese Immersion Mode', desc: 'Hides romaji & Hinglish to gently strengthen direct Japanese reading.' },
  { id: 'revision', title: 'Revision Mode', desc: 'Highlights review queues and difficult items across lessons.' },
  { id: 'quiz', title: 'Quiz Mode', desc: 'Hides quiz feedback until the end, showing full explanations during review.' },
  { id: 'challenge', title: 'Challenge Mode', desc: 'Ideal for mixed drills and timed practice.' },
];

export default function SettingsPage() {
  const { state, updateSettings, resetProgress, showToast } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);
  const jaVoices = getJapaneseVoices();

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings & Learning Modes <span className="jp-sub">せってい</span></h1>
          <p className="page-subtitle">
            Customize themes, reading support, audio speed, daily study target, and learning style. All preferences save automatically in your browser.
          </p>
        </div>
      </div>

      {/* Theme Picker */}
      <div className="card mb-4">
        <h2 className="card-title mb-3">Visual Theme</h2>
        <div className="grid-3">
          {[
            { id: 'light', label: 'Light Mode', desc: 'Cream white & soft sakura pastel', icon: Sun },
            { id: 'reading', label: 'Comfortable Reading', desc: 'Warm sepia washi paper for long study', icon: BookOpenCheck },
            { id: 'dark', label: 'Dark Mode', desc: 'Cozy warm ink for evening reading', icon: Moon },
          ].map((t) => {
            const Icon = t.icon;
            const active = state.settings.theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                className="card card-interactive"
                style={{ textAlign: 'left', border: `2px solid ${active ? 'var(--sakura)' : 'var(--border)'}`, background: active ? 'var(--sakura-soft)' : undefined }}
                onClick={() => updateSettings({ theme: t.id })}
              >
                <Icon size={20} color="var(--sakura-deep)" />
                <div className="font-bold mt-2">{t.label}</div>
                <div className="text-xs text-soft mt-1">{t.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Learning Mode */}
      <div className="card mb-4">
        <h2 className="card-title mb-3">Learning Mode</h2>
        <div className="grid-2">
          {LEARNING_MODES.map((m) => {
            const active = state.settings.learningMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => updateSettings({ learningMode: m.id })}
                style={{
                  textAlign: 'left', padding: 14, borderRadius: 16,
                  border: `2px solid ${active ? 'var(--matcha)' : 'var(--border)'}`,
                  background: active ? 'var(--matcha-soft)' : 'var(--surface-paper)',
                }}
              >
                <div className="font-bold text-sm">{m.title}</div>
                <div className="text-xs text-soft mt-1">{m.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Toggles & Preferences */}
      <div className="card mb-4">
        <h2 className="card-title mb-3">Reading & Study Preferences</h2>
        <div className="flex flex-col gap-3">
          {[
            { key: 'showRomaji', label: 'Show Romaji reading aid', desc: 'Overridden automatically in Japanese Immersion Mode.' },
            { key: 'showFurigana', label: 'Show Hiragana reading support', desc: 'Displays kana readings below kanji sentences.' },
            { key: 'showHinglish', label: 'Show simple Hinglish hints', desc: 'Optional Hindi-English beginner memory cues.' },
            { key: 'reduceMotion', label: 'Reduce animations', desc: 'Softens transitions and hover movements.' },
          ].map((item) => (
            <label key={item.key} className="flex items-center justify-between gap-3" style={{ padding: '10px 12px', borderRadius: 12, background: 'var(--bg-subtle)', cursor: 'pointer' }}>
              <div>
                <div className="font-bold text-sm">{item.label}</div>
                <div className="text-xs text-muted">{item.desc}</div>
              </div>
              <input
                type="checkbox"
                checked={!!state.settings[item.key]}
                onChange={(e) => updateSettings({ [item.key]: e.target.checked })}
                style={{ width: 20, height: 20, accentColor: 'var(--sakura)' }}
              />
            </label>
          ))}

          <div style={{ padding: '12px', borderRadius: 12, background: 'var(--bg-subtle)' }}>
            <div className="flex items-center justify-between mb-1">
              <strong className="text-sm">Daily Learning Goal (XP)</strong>
              <span className="chip chip-sakura">{state.settings.dailyGoalXp} XP / day</span>
            </div>
            <input
              type="range" min="20" max="150" step="10"
              value={state.settings.dailyGoalXp}
              onChange={(e) => updateSettings({ dailyGoalXp: Number(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--sakura)' }}
            />
          </div>

          <div style={{ padding: '12px', borderRadius: 12, background: 'var(--bg-subtle)' }}>
            <div className="flex items-center justify-between mb-1">
              <strong className="text-sm">Japanese Audio Playback Speed</strong>
              <span className="chip chip-blue">{state.settings.audioRate}x</span>
            </div>
            <input
              type="range" min="0.6" max="1.2" step="0.05"
              value={state.settings.audioRate}
              onChange={(e) => updateSettings({ audioRate: Number(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--baby-blue)' }}
            />
            <div className="flex items-center justify-between mt-2" style={{ flexWrap: 'wrap', gap: 8 }}>
              <span className="text-xs text-muted">
                {jaVoices.length > 0 ? `Detected Japanese voice: ${jaVoices[0].name}` : 'No dedicated ja-JP voice detected yet (browser default or text fallback will be used).'}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => speakJapanese('こんにちは。今日もがんばりましょう！', { rate: state.settings.audioRate, onError: (m) => showToast(m) })}
              >
                <Volume2 size={14} /> Test Audio
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Data Reset */}
      <div className="card" style={{ borderColor: 'var(--danger)' }}>
        <h2 className="card-title mb-2" style={{ color: 'var(--danger)' }}><AlertTriangle size={18} /> Reset Learning Progress</h2>
        <p className="text-sm text-soft mb-3">
          This permanently clears local browser data including completed lessons, Kana mastery, Known/Difficult markers, bookmarks, SM-2 flashcard history, quiz logs, mock exams, XP, and streaks. This action cannot be undone.
        </p>
        {!confirmReset ? (
          <button type="button" className="btn btn-secondary" onClick={() => setConfirmReset(true)}>
            <RotateCcw size={15} /> Reset All Progress...
          </button>
        ) : (
          <div className="btn-group">
            <button type="button" className="btn btn-danger" onClick={() => { resetProgress(); setConfirmReset(false); }}>
              Yes, Permanently Reset Everything
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setConfirmReset(false)}>Cancel</button>
          </div>
        )}
      </div>
    </div>
  );
}
