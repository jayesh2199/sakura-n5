import React, { useState } from 'react';
import {
  Home, BookOpen, Languages, Sparkles, BookMarked, Layers, Blocks,
  FileText, Headphones, Mic, PenTool, WalletCards, GraduationCap,
  BarChart3, Search, Settings, Menu, X, Flame, Star, Sun, Moon,
  BookOpenCheck, WifiOff,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import SearchModal from './SearchModal';

export const NAV_GROUPS = [
  {
    label: 'Start Here',
    items: [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'hiragana', label: 'Hiragana', icon: Languages, jp: 'あ' },
      { id: 'katakana', label: 'Katakana', icon: Sparkles, jp: 'ア' },
    ],
  },
  {
    label: 'Core JLPT N5',
    items: [
      { id: 'vocabulary', label: 'Vocabulary', icon: BookOpen },
      { id: 'kanji', label: 'Kanji', icon: BookMarked, jp: '漢' },
      { id: 'grammar', label: 'Grammar', icon: Layers },
      { id: 'sentence-builder', label: 'Sentence Builder', icon: Blocks },
    ],
  },
  {
    label: 'Skills Practice',
    items: [
      { id: 'reading', label: 'Reading', icon: FileText },
      { id: 'listening', label: 'Listening', icon: Headphones },
      { id: 'speaking', label: 'Speaking', icon: Mic },
      { id: 'writing', label: 'Writing & Chats', icon: PenTool },
    ],
  },
  {
    label: 'Review & Exams',
    items: [
      { id: 'flashcards', label: 'Flashcards', icon: WalletCards },
      { id: 'exams', label: 'JLPT Exam Centre', icon: GraduationCap },
      { id: 'dashboard', label: 'Progress Dashboard', icon: BarChart3 },
      { id: 'dictionary', label: 'Dictionary', icon: Search },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
  },
];

const MOBILE_TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'hiragana', label: 'Kana', icon: Languages },
  { id: 'vocabulary', label: 'Vocab', icon: BookOpen },
  { id: 'flashcards', label: 'Cards', icon: WalletCards },
  { id: 'dashboard', label: 'Progress', icon: BarChart3 },
];

export default function Layout({ children }) {
  const { state, currentPage, navigate, isOnline, updateSettings, setSearchOpen } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Primary navigation">
        <div className="sidebar-brand">
          <img src={`${import.meta.env.BASE_URL}images/mochi.jpg`} alt="Mochi mascot" className="sidebar-logo" />
          <div style={{ minWidth: 0 }}>
            <div className="brand-title">
              SakuraN5 <span className="brand-jp">さくら</span>
            </div>
            <div className="brand-sub">Gentle JLPT N5 Companion</div>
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
                      onClick={() => handleNav(item.id)}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                      {item.jp && <span className="nav-badge jp">{item.jp}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      <div className="main-wrap">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <button
              type="button"
              className="topbar-search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Open quick search"
            >
              <Search size={16} />
              <span className="topbar-search-label">Search vocab, kanji, grammar...</span>
            </button>
          </div>

          <div className="topbar-right">
            {!isOnline && (
              <span className="stat-pill offline" title="Offline mode: cached lessons & progress remain available">
                <WifiOff size={13} /> Offline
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
            <span className="stat-pill streak" title="Study streak">
              <Flame size={14} /> {state.streak}d
            </span>
            <span className="stat-pill xp" title="Total XP earned">
              <Star size={14} /> {state.xp} XP
            </span>
            <button
              type="button"
              className="icon-btn"
              onClick={cycleTheme}
              title={`Theme: ${state.settings.theme} (click to switch)`}
              aria-label="Switch color theme"
            >
              {themeIcon}
            </button>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>

      <nav className="bottom-nav" aria-label="Mobile quick navigation">
        {MOBILE_TABS.map((t) => {
          const Icon = t.icon;
          const active = currentPage === t.id || (t.id === 'hiragana' && currentPage === 'katakana');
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
