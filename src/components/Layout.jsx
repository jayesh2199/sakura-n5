import React, { useState, useEffect } from 'react';
import {
  Home, BookOpen, Languages, Sparkles, BookMarked, Layers, Blocks,
  FileText, Headphones, Mic, PenTool, WalletCards, GraduationCap,
  BarChart3, Search, Settings, Menu, X, Flame, Star, Sun, Moon,
  BookOpenCheck, WifiOff, AlertTriangle, CalendarCheck, RotateCcw, Map, FolderDown, User, LogIn,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import SearchModal from './SearchModal';

export const NAV_GROUPS = [
  {
    label: 'Home',
    items: [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'daily-practice', label: 'Daily Practice', icon: CalendarCheck },
      { id: 'dashboard', label: 'Progress', icon: BarChart3 },
    ],
  },
  {
    label: 'Learn',
    items: [
      { id: 'hiragana', label: 'Hiragana', icon: Languages, jp: 'あ' },
      { id: 'katakana', label: 'Katakana', icon: Sparkles, jp: 'ア' },
      { id: 'vocabulary', label: 'Vocabulary', icon: BookOpen },
      { id: 'grammar', label: 'Grammar', icon: Layers },
      { id: 'kanji', label: 'Kanji', icon: BookMarked, jp: '漢' },
    ],
  },
  {
    label: 'Practice',
    items: [
      { id: 'flashcards', label: 'Flashcards', icon: WalletCards },
      { id: 'sentence-builder', label: 'Sentence Builder', icon: Blocks },
      { id: 'reading', label: 'Reading', icon: FileText },
      { id: 'listening', label: 'Listening', icon: Headphones },
      { id: 'speaking', label: 'Speaking', icon: Mic },
      { id: 'writing', label: 'Writing & Chats', icon: PenTool },
    ],
  },
  {
    label: 'Test',
    items: [
      { id: 'exams', label: 'JLPT N5 Mock Exams', icon: GraduationCap },
      { id: 'mistakes', label: 'Mistake Review', icon: RotateCcw },
    ],
  },
  {
    label: 'My Learning',
    items: [
      { id: 'curriculum', label: 'Curriculum Map', icon: Map },
      { id: 'resources', label: 'Resource Library', icon: FolderDown },
      { id: 'dictionary', label: 'Dictionary', icon: Search },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
  },
];

const MOBILE_TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'hiragana', label: 'Learn', icon: Languages },
  { id: 'daily-practice', label: 'Daily', icon: CalendarCheck },
  { id: 'resources', label: 'Library', icon: FolderDown },
  { id: 'dashboard', label: 'Progress', icon: BarChart3 },
];

export default function Layout({ children }) {
  const { state, session, openAuth, saveStatus, saveError, currentPage, navigate, isOnline, updateSettings, setSearchOpen } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setSidebarOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sidebarOpen]);

  const openMistakes = (state.mistakes || []).filter((m) => !m.resolved).length;

  const cycleTheme = () => {
    const order = ['light', 'reading', 'dark'];
    const next = order[(order.indexOf(state.settings.theme) + 1) % order.length];
    updateSettings({ theme: next });
  };

  const themeIcon =
    state.settings.theme === 'dark' ? <Moon size={18} /> :
    state.settings.theme === 'reading' ? <BookOpenCheck size={18} /> :
    <Sun size={18} />;

  const handleNav = (id) => {
    navigate(id);
    setSidebarOpen(false);
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Primary navigation">
        <div className="sidebar-brand">
          <img src={`${import.meta.env.BASE_URL}images/mochi.jpg`} alt="Mochi mascot" className="sidebar-logo" />
          <div style={{ minWidth: 0 }}>
            <div className="brand-title" style={{ fontSize: '0.96rem', flexWrap: 'wrap', gap: 4 }}>
              ZERO TO JAPAN
            </div>
            <div className="brand-sub"><span className="jp" style={{ color: 'var(--sakura-deep)', fontWeight: 700 }}>さくらN5</span> · Beginner</div>
          </div>
          <button
            type="button"
            className="icon-btn"
            style={{ marginLeft: 'auto', display: sidebarOpen ? 'inline-flex' : 'none' }}
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="nav-group-label">{group.label}</div>
              <div className="nav-list">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`nav-${item.id}`}
                      type="button"
                      className={`nav-item ${active ? 'active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => handleNav(item.id)}
                    >
                      <Icon size={18} aria-hidden="true" />
                      <span>{item.label}</span>
                      {item.id === 'mistakes' && openMistakes > 0 ? (
                        <span className="nav-badge" style={{ background: 'var(--sakura-soft)', color: 'var(--sakura-deep)' }}>{openMistakes}</span>
                      ) : item.jp ? (
                        <span className="nav-badge jp">{item.jp}</span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div style={{ padding: '12px 14px', borderTop: '1px solid var(--border)' }}>
          {session ? (
            <button
              type="button"
              id="sidebar-account-btn"
              className="nav-item"
              onClick={() => handleNav('settings')}
              style={{ background: 'var(--sakura-soft)', color: 'var(--sakura-deep)' }}
            >
              <User size={18} aria-hidden="true" />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{session.displayName}</span>
            </button>
          ) : (
            <button
              type="button"
              id="sidebar-login-btn"
              className="btn btn-soft btn-sm w-full"
              onClick={() => { setSidebarOpen(false); openAuth('login'); }}
            >
              <LogIn size={15} aria-hidden="true" /> Sign In / Account
            </button>
          )}
        </div>
      </aside>

      <div className="main-wrap">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              aria-expanded={sidebarOpen}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="topbar-search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Open quick search"
            >
              <Search size={16} aria-hidden="true" />
              <span className="topbar-search-label">Search Japanese, English, हिंदी...</span>
            </button>
          </div>

          <div className="topbar-right">
            {!isOnline && (
              <span className="stat-pill offline" title="Offline mode: cached lessons & progress remain available">
                <WifiOff size={13} aria-hidden="true" /> Offline
              </span>
            )}
            <select
              className="mode-select"
              aria-label="Learning mode"
              value={state.settings.learningMode}
              onChange={(e) => updateSettings({ learningMode: e.target.value })}
            >
              <option value="beginner">Beginner Mode</option>
              <option value="immersion">Immersion Mode</option>
              <option value="revision">Revision Mode</option>
              <option value="quiz">Quiz Mode</option>
              <option value="challenge">Challenge Mode</option>
            </select>
            <span className="stat-pill streak" title="Calm study days streak (no penalty for breaks)">
              <Flame size={14} aria-hidden="true" /> {state.streak}d
            </span>
            <span className="stat-pill xp" title="Total XP earned">
              <Star size={14} aria-hidden="true" /> {state.xp} XP
            </span>
            <button
              type="button"
              id="topbar-auth-btn"
              className={session ? 'stat-pill' : 'btn btn-soft btn-sm'}
              style={session ? { background: 'var(--sakura-soft)', color: 'var(--sakura-deep)', cursor: 'pointer', border: '1px solid var(--sakura-mid)' } : { minHeight: 36, padding: '5px 10px', fontSize: '0.8rem' }}
              onClick={() => (session ? navigate('settings') : openAuth('login'))}
              aria-label={session ? `Account: ${session.displayName}` : 'Sign in or create account'}
              title={session ? `Signed in as ${session.displayName}` : 'Sign in or create local profile'}
            >
              {session ? <><User size={14} aria-hidden="true" /><span className="auth-btn-label">{session.displayName.slice(0, 10)}</span></> : <><LogIn size={14} aria-hidden="true" /><span className="auth-btn-label">Sign In</span></>}
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={cycleTheme}
              title={`Theme: ${state.settings.theme} (click to switch)`}
              aria-label={`Switch color theme (current: ${state.settings.theme})`}
            >
              {themeIcon}
            </button>
          </div>
        </header>

        {saveStatus === 'error' && (
          <div className="notice notice-sakura" style={{ margin: '12px 16px 0', borderColor: 'var(--danger)', color: 'var(--danger)' }} role="alert">
            <AlertTriangle size={18} />
            <span><strong>Progress Not Saved:</strong> {saveError}</span>
          </div>
        )}

        <main id="main-content" className="page-content" tabIndex={-1}>{children}</main>
      </div>

      <nav className="bottom-nav" aria-label="Mobile quick navigation">
        {MOBILE_TABS.map((t) => {
          const Icon = t.icon;
          const active =
            currentPage === t.id ||
            (t.id === 'hiragana' && ['katakana', 'vocabulary', 'grammar', 'kanji'].includes(currentPage));
          return (
            <button
              key={t.id}
              type="button"
              className={`bottom-nav-btn ${active ? 'active' : ''}`}
              onClick={() => handleNav(t.id)}
            >
              <Icon size={20} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </nav>

      <SearchModal />
    </div>
  );
}
