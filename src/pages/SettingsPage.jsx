import React, { useState, useRef } from 'react';
import { Sun, Moon, BookOpenCheck, Volume2, RotateCcw, AlertTriangle, Download, Upload, ShieldCheck, Sparkles, User, LogIn, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getJapaneseVoices, speakJapanese } from '../utils/audio';
import { exportProgressJson, parseImportedProgress } from '../utils/storage';

const LEARNING_MODES = [
  { id: 'beginner', title: 'Beginner Mode', desc: 'Detailed English explanations, Hiragana, Romaji, and Hinglish hints.' },
  { id: 'immersion', title: 'Japanese Immersion Mode', desc: 'Hides romaji & Hinglish to gently strengthen direct Japanese reading.' },
  { id: 'revision', title: 'Revision Mode', desc: 'Highlights review queues and difficult items across lessons.' },
  { id: 'quiz', title: 'Quiz Mode', desc: 'Hides quiz feedback until the end, showing full explanations during review.' },
  { id: 'challenge', title: 'Challenge Mode', desc: 'Ideal for mixed drills and timed practice.' },
];

export default function SettingsPage() {
  const {
    state, session, openAuth, signOut, editDisplayName, changePassword, removeAccount,
    replayOnboarding, saveStatus, updateSettings, importState, resetProgress, showToast,
  } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);
  const [importMsg, setImportMsg] = useState('');
  const [newName, setNewName] = useState(session?.displayName || '');
  const [curPw, setCurPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [delPw, setDelPw] = useState('');
  const [showDelete, setShowDelete] = useState(false);
  const [accMsg, setAccMsg] = useState('');
  const fileRef = useRef(null);
  const jaVoices = getJapaneseVoices();

  const handleExport = () => {
    const json = exportProgressJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zero-to-japan-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast('Progress backup downloaded!');
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportMsg('');
    try {
      const text = await file.text();
      const parsed = parseImportedProgress(text);
      if (!parsed.ok) {
        setImportMsg(parsed.error);
        return;
      }
      importState(parsed.state);
      setImportMsg('Backup imported and saved safely!');
    } catch {
      setImportMsg('Could not read the selected file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleNameSave = (e) => {
    e.preventDefault();
    const res = editDisplayName(newName);
    setAccMsg(res.ok ? 'Display name updated!' : res.error);
  };

  const handlePwSave = async (e) => {
    e.preventDefault();
    const res = await changePassword(curPw, newPw);
    setAccMsg(res.ok ? 'Password changed securely!' : res.error);
    if (res.ok) { setCurPw(''); setNewPw(''); }
  };

  const handleDeleteAcc = async (e) => {
    e.preventDefault();
    const res = await removeAccount(delPw);
    if (!res.ok) setAccMsg(res.error);
    else { setDelPw(''); setShowDelete(false); setAccMsg(''); }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings &amp; Account <span className="jp-sub">せってい</span></h1>
          <p className="page-subtitle">
            Manage your local profile, themes, reading support, audio speed, learning mode, and progress backups.
          </p>
        </div>
        <span className={`chip ${saveStatus === 'error' ? 'chip-sakura' : 'chip-matcha'}`} style={{ padding: '7px 12px' }}>
          <ShieldCheck size={14} /> {saveStatus === 'error' ? 'Save Error' : 'Auto-Saved Locally'}
        </span>
      </div>

      {/* Account & Profile Card */}
      <div className="card card-soft-sakura mb-4">
        <div className="flex items-center justify-between gap-2 mb-2" style={{ flexWrap: 'wrap' }}>
          <h2 className="card-title"><User size={18} color="var(--sakura-deep)" /> Local Account &amp; Profile</h2>
          <span className="chip chip-neutral">{session ? 'Signed In' : 'Guest Mode'}</span>
        </div>

        {!session ? (
          <div>
            <p className="text-sm text-soft mb-3">
              You are studying as a <strong>Guest</strong>. Create a free local account to give each friend or family member on this device their own separate progress, streak, bookmarks, and mistakes — protected with salted <strong>PBKDF2-SHA256</strong> password hashing.
            </p>
            <div className="btn-group">
              <button type="button" className="btn btn-primary btn-sm" onClick={() => openAuth('login')}>
                <LogIn size={14} /> Sign In
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => openAuth('signup')}>
                Create Account
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2" style={{ flexWrap: 'wrap' }}>
              <div>
                <div className="font-bold" style={{ fontSize: '1.1rem' }}>{session.displayName}</div>
                <div className="text-xs text-muted">Username: {session.username} · Stored privately on this device</div>
              </div>
              <button type="button" className="btn btn-secondary btn-sm" onClick={signOut}>
                <LogOut size={14} /> Sign Out
              </button>
            </div>

            <form onSubmit={handleNameSave} className="flex gap-2" style={{ flexWrap: 'wrap' }}>
              <input className="input" style={{ maxWidth: 260 }} placeholder="New display name" value={newName} onChange={(e) => setNewName(e.target.value)} />
              <button type="submit" className="btn btn-soft btn-sm">Update Name</button>
            </form>

            <details style={{ padding: '10px 12px', borderRadius: 12, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
              <summary style={{ fontWeight: 800, fontSize: '0.86rem', cursor: 'pointer' }}>Change Password</summary>
              <form onSubmit={handlePwSave} className="flex gap-2 mt-2" style={{ flexWrap: 'wrap' }}>
                <input className="input" style={{ maxWidth: 200 }} type="password" placeholder="Current password" value={curPw} onChange={(e) => setCurPw(e.target.value)} required />
                <input className="input" style={{ maxWidth: 200 }} type="password" placeholder="New password (6+ chars)" value={newPw} onChange={(e) => setNewPw(e.target.value)} required />
                <button type="submit" className="btn btn-primary btn-sm">Save Password</button>
              </form>
            </details>

            {!showDelete ? (
              <button type="button" className="btn btn-secondary btn-sm" style={{ width: 'fit-content', color: 'var(--danger)' }} onClick={() => setShowDelete(true)}>
                Delete This Account…
              </button>
            ) : (
              <form onSubmit={handleDeleteAcc} className="flex gap-2" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
                <input className="input" style={{ maxWidth: 220 }} type="password" placeholder="Confirm password to delete" value={delPw} onChange={(e) => setDelPw(e.target.value)} required />
                <button type="submit" className="btn btn-danger btn-sm">Confirm Delete</button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowDelete(false)}>Cancel</button>
              </form>
            )}

            {accMsg && <div className="text-xs font-bold">{accMsg}</div>}
          </div>
        )}
      </div>

      {/* Backup & Persistence Notice */}
      <div className="card card-soft-matcha mb-4">
        <h2 className="card-title mb-2"><ShieldCheck size={18} color="var(--matcha-deep)" /> Progress Backup &amp; Sync</h2>
        <p className="text-sm text-soft mb-3">
          Your progress is stored in <strong>dual browser storage</strong> (<code>localStorage</code> + <code>IndexedDB</code> mirror), so it survives page refreshes, closing the browser, and website redeployments. Note: clearing browser site data or switching phones requires exporting a JSON backup below.
        </p>
        <div className="btn-group">
          <button type="button" className="btn btn-matcha btn-sm" onClick={handleExport}>
            <Download size={14} /> Export Progress (JSON)
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => fileRef.current?.click()}>
            <Upload size={14} /> Import Backup
          </button>
          <button type="button" className="btn btn-soft btn-sm" onClick={replayOnboarding}>
            <Sparkles size={14} /> Replay Beginner Guide
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" style={{ display: 'none' }} onChange={handleImportFile} />
        </div>
        {importMsg && <div className="text-xs font-bold mt-2">{importMsg}</div>}
        {state.lastSavedAt && (
          <div className="text-xs text-muted mt-2">Last verified save: {new Date(state.lastSavedAt).toLocaleString()}</div>
        )}
      </div>

      {/* Child-Friendly Privacy Guarantee */}
      <div className="card card-soft-blue mb-4">
        <h2 className="card-title mb-2"><ShieldCheck size={18} color="var(--baby-blue-deep)" aria-hidden="true" /> Safe &amp; Child-Friendly Privacy</h2>
        <ul style={{ margin: 0, paddingLeft: 18 }} className="text-sm text-soft">
          <li><strong>No personal info collected:</strong> No phone numbers, home addresses, or GPS location requested.</li>
          <li><strong>No strangers or chat rooms:</strong> Zero public chat, direct messaging, or public leaderboards.</li>
          <li><strong>No ads or tracking:</strong> Zero ad trackers, hidden analytics, or third-party tracking scripts.</li>
          <li><strong>Stays on your device:</strong> Learning progress and optional local profiles stay private inside this browser.</li>
        </ul>
      </div>

      {/* Theme Picker */}
      <div className="card mb-4">
        <h2 className="card-title mb-3">Visual Theme</h2>
        <div className="grid-3">
          {[
            { id: 'light', label: 'Light Mode', desc: 'Cream white & soft sakura pastel', icon: Sun },
            { id: 'reading', label: 'Sepia Reading', desc: 'Warm sepia washi paper for long study', icon: BookOpenCheck },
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
                <Icon size={20} color="var(--sakura-deep)" aria-hidden="true" />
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

      {/* Reading & Audio Toggles */}
      <div className="card mb-4">
        <h2 className="card-title mb-3">Reading &amp; Study Preferences</h2>
        <div className="flex flex-col gap-3">
          {[
            { key: 'showGuidance', label: 'Beginner Guidance Mode', desc: 'Shows calm "Start here" and step-by-step helper tips across pages.' },
            { key: 'showRomaji', label: 'Show Romaji reading aid', desc: 'Overridden automatically in Japanese Immersion Mode.' },
            { key: 'showFurigana', label: 'Show Hiragana reading support', desc: 'Displays kana readings below kanji sentences.' },
            { key: 'showHindi', label: 'Show Hindi (हिंदी) meanings', desc: 'Displays Devanagari Hindi meanings alongside English.' },
            { key: 'showHinglish', label: 'Show simple Hinglish hints', desc: 'Optional Hindi-English beginner memory cues.' },
            { key: 'reduceMotion', label: 'Reduce animations', desc: 'Softens transitions and hover movements (also follows OS setting).' },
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

      {/* Safe Manual Reset */}
      <div className="card" style={{ borderColor: 'var(--danger)' }}>
        <h2 className="card-title mb-2" style={{ color: 'var(--danger)' }}><AlertTriangle size={18} /> Reset Learning Progress</h2>
        <p className="text-sm text-soft mb-3">
          This permanently clears local browser data (<code>localStorage</code> + <code>IndexedDB</code> state mirror) including completed lessons, Kana mastery, bookmarks, flashcard history, mistakes, quiz logs, XP, and streaks.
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
