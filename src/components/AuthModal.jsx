import React, { useState, useEffect } from 'react';
import { X, LogIn, UserPlus, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { listAccountsSummary } from '../utils/auth';

export default function AuthModal() {
  const { authOpen, setAuthOpen, authMode, setAuthMode, signIn, signUp, state } = useApp();
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [carryGuest, setCarryGuest] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setAuthOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [authOpen, setAuthOpen]);

  if (!authOpen) return null;

  const existingAccounts = listAccountsSummary();
  const hasGuestProgress = state.xp > 0 || state.vocabKnown.length > 0 || state.grammarCompleted.length > 0;

  const resetForm = () => {
    setError('');
    setPassword('');
    setConfirmPw('');
  };

  const switchMode = (m) => {
    setAuthMode(m);
    resetForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setError('');

    if (authMode === 'signup' && password !== confirmPw) {
      setError('Passwords do not match.');
      return;
    }

    setBusy(true);
    try {
      const res = authMode === 'signup'
        ? await signUp({ displayName, username, password, carryGuestProgress: carryGuest })
        : await signIn({ username, password });

      if (!res.ok) {
        setError(res.error || 'Could not sign in.');
      } else {
        setDisplayName('');
        setUsername('');
        setPassword('');
        setConfirmPw('');
        setAuthOpen(false);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title" onClick={() => setAuthOpen(false)}>
      <div className="modal-card" style={{ maxWidth: 460, padding: '18px 22px', maxHeight: '94vh' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header" style={{ marginBottom: 10 }}>
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}images/mochi.jpg`}
              alt="Mochi mascot"
              style={{ width: 42, height: 42, borderRadius: 13, border: '2px solid var(--sakura-mid)' }}
            />
            <div>
              <h2 id="auth-modal-title" style={{ fontSize: '1.22rem' }}>
                {authMode === 'signup' ? 'Create Account' : 'Sign In'} <span className="jp" style={{ fontSize: '0.82rem', color: 'var(--sakura-deep)' }}>アカウント</span>
              </h2>
              <div className="text-xs text-muted">Private local profile on this device</div>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={() => setAuthOpen(false)} aria-label="Close login dialog">
            <X size={18} />
          </button>
        </div>

        <div className="tabs" style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', marginBottom: 12 }}>
          <button type="button" className={`tab-btn ${authMode === 'login' ? 'active' : ''}`} onClick={() => switchMode('login')}>
            <LogIn size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Sign In
          </button>
          <button type="button" className={`tab-btn ${authMode === 'signup' ? 'active' : ''}`} onClick={() => switchMode('signup')}>
            <UserPlus size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          {authMode === 'signup' && (
            <div>
              <label className="text-xs font-bold text-soft" htmlFor="auth-name">Display Name</label>
              <input
                id="auth-name"
                className="input mt-1"
                placeholder="e.g. Jayesh"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                autoComplete="name"
                required
              />
            </div>
          )}

          <div>
            <label className="text-xs font-bold text-soft" htmlFor="auth-user">Username or Email</label>
            <input
              id="auth-user"
              className="input mt-1"
              placeholder="e.g. jayesh21"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-soft" htmlFor="auth-pass">Password (min 6 characters)</label>
            <div style={{ position: 'relative', marginTop: 4 }}>
              <input
                id="auth-pass"
                className="input"
                type={showPw ? 'text' : 'password'}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={authMode === 'signup' ? 'new-password' : 'current-password'}
                style={{ paddingRight: 44 }}
                required
              />
              <button
                type="button"
                aria-label={showPw ? 'Hide password' : 'Show password'}
                onClick={() => setShowPw((v) => !v)}
                style={{
                  position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', color: 'var(--text-muted)', padding: 4,
                }}
              >
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {authMode === 'signup' && (
            <>
              <div>
                <label className="text-xs font-bold text-soft" htmlFor="auth-confirm">Confirm Password</label>
                <input
                  id="auth-confirm"
                  className="input mt-1"
                  type={showPw ? 'text' : 'password'}
                  placeholder="Re-enter password"
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>

              {hasGuestProgress && (
                <label className="flex items-center gap-2 text-xs text-soft" style={{ padding: '8px 10px', borderRadius: 10, background: 'var(--matcha-soft)', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={carryGuest}
                    onChange={(e) => setCarryGuest(e.target.checked)}
                    style={{ width: 17, height: 17, accentColor: 'var(--matcha)' }}
                  />
                  <span>Copy my current Guest progress ({state.xp} XP) into this account</span>
                </label>
              )}
            </>
          )}

          {error && <div className="notice notice-sakura" role="alert" style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}>{error}</div>}

          <button type="submit" className="btn btn-primary w-full" disabled={busy}>
            {busy ? 'Checking securely…' : authMode === 'signup' ? 'Create Local Account' : 'Sign In'}
          </button>
        </form>

        {authMode === 'login' && existingAccounts.length > 0 && (
          <div className="mt-3">
            <div className="text-xs font-bold text-muted mb-1">SAVED PROFILES ON THIS DEVICE</div>
            <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
              {existingAccounts.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  className="filter-chip"
                  onClick={() => setUsername(a.username)}
                >
                  {a.displayName} ({a.username})
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="notice notice-info mt-4" style={{ fontSize: '0.78rem' }}>
          <ShieldCheck size={16} style={{ flexShrink: 0 }} />
          <span>
            Passwords are protected with salted <strong>PBKDF2-SHA256</strong> hashing and stay strictly on this browser (no cloud server). To move progress between phones, use <strong>Settings → Export Progress</strong>.
          </span>
        </div>

        <button type="button" className="btn btn-secondary btn-sm w-full mt-3" onClick={() => setAuthOpen(false)}>
          Continue as Guest
        </button>
      </div>
    </div>
  );
}
