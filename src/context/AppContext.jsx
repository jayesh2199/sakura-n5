import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  loadState,
  saveState,
  clearAllState,
  calculateNextReview,
  computeStreakUpdate,
} from '../utils/storage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(() => loadState());
  const [currentPage, setCurrentPage] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || 'home';
  });
  const [pageParams, setPageParams] = useState({});
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const [toasts, setToasts] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);

  // Sync theme and motion attributes to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.settings.theme || 'light');
    document.documentElement.setAttribute('data-reduce-motion', state.settings.reduceMotion ? 'true' : 'false');
  }, [state.settings.theme, state.settings.reduceMotion]);

  // Persist state on change
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Online / Offline listeners
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Hash & history navigation sync
  useEffect(() => {
    const onHashOrPop = () => {
      const h = window.location.hash.replace('#', '');
      setCurrentPage(h || 'home');
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  // Ensure scroll reliably resets to top AFTER new page DOM commits
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [currentPage]);

  const showToast = useCallback((message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const navigate = useCallback((page, params = {}) => {
    setCurrentPage(page);
    setPageParams(params);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    setState((prev) => ({ ...prev, lastPage: page }));
  }, []);

  const updateSettings = useCallback((patch) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  // Record meaningful XP activity (never fake progress!)
  const awardXp = useCallback((amount, reason) => {
    if (!amount || amount <= 0) return;
    setState((prev) => ({
      ...prev,
      ...computeStreakUpdate(prev, amount),
    }));
    if (reason) showToast(`+${amount} XP · ${reason}`);
  }, [showToast]);

  // Record Kana practice attempt; mastery requires >= 3 attempts, >= 80% accuracy
  const recordKanaAttempt = useCallback((script, char, isCorrect) => {
    const key = script === 'katakana' ? 'katakanaStats' : 'hiraganaStats';
    setState((prev) => {
      const map = { ...(prev[key] || {}) };
      const cur = map[char] || { attempts: 0, correct: 0, wrong: 0, mastered: false };
      const attempts = cur.attempts + 1;
      const correct = cur.correct + (isCorrect ? 1 : 0);
      const wrong = cur.wrong + (isCorrect ? 0 : 1);
      const mastered = attempts >= 3 && correct / attempts >= 0.8;
      map[char] = { attempts, correct, wrong, mastered, lastAttempt: Date.now() };

      const weakTopics = { ...(prev.weakTopics || {}) };
      const wKey = `${script}:${char}`;
      if (!isCorrect) {
        const w = weakTopics[wKey] || { label: `${script === 'katakana' ? 'Katakana' : 'Hiragana'} ${char}`, module: script, errors: 0, attempts: 0 };
        weakTopics[wKey] = { ...w, errors: w.errors + 1, attempts: w.attempts + 1 };
      } else if (weakTopics[wKey]) {
        weakTopics[wKey] = { ...weakTopics[wKey], attempts: weakTopics[wKey].attempts + 1 };
      }

      return { ...prev, [key]: map, weakTopics };
    });
  }, []);

  const toggleBookmark = useCallback((type, id, label) => {
    const exists = (state.bookmarks[type] || []).includes(id);
    setState((prev) => {
      const list = prev.bookmarks[type] || [];
      const has = list.includes(id);
      const next = has ? list.filter((x) => x !== id) : [...list, id];
      return {
        ...prev,
        bookmarks: { ...prev.bookmarks, [type]: next },
      };
    });
    showToast(exists ? 'Removed bookmark' : `Bookmarked ${label || ''}`);
  }, [state.bookmarks, showToast]);

  const toggleWordStatus = useCallback((kind, id, status) => {
    // kind: 'vocab' | 'kanji', status: 'Known' | 'Difficult'
    const key = `${kind}${status}`;
    const otherKey = status === 'Known' ? `${kind}Difficult` : `${kind}Known`;
    setState((prev) => {
      const list = prev[key] || [];
      const exists = list.includes(id);
      const next = exists ? list.filter((x) => x !== id) : [...list, id];
      const other = (prev[otherKey] || []).filter((x) => x !== id);
      return { ...prev, [key]: next, [otherKey]: other };
    });
  }, []);

  const recordWeakness = useCallback((key, label, module, isCorrect) => {
    setState((prev) => {
      const weakTopics = { ...(prev.weakTopics || {}) };
      const existing = weakTopics[key] || { label, module, errors: 0, attempts: 0 };
      weakTopics[key] = {
        ...existing,
        errors: existing.errors + (isCorrect ? 0 : 1),
        attempts: existing.attempts + 1,
      };
      return { ...prev, weakTopics };
    });
  }, []);

  const markComplete = useCallback((moduleKey, itemId, xp = 15, label) => {
    setState((prev) => {
      const list = prev[moduleKey] || [];
      if (list.includes(itemId)) {
        return { ...prev, ...computeStreakUpdate(prev, Math.round(xp * 0.4)) };
      }
      return {
        ...prev,
        [moduleKey]: [...list, itemId],
        ...computeStreakUpdate(prev, xp),
      };
    });
    if (label) showToast(`Completed ${label} (+${xp} XP)`);
  }, [showToast]);

  const recordQuizResult = useCallback(({ module, label, score, total, weakItems = [] }) => {
    const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
    const xp = Math.max(5, score * 4);
    setState((prev) => {
      const weakTopics = { ...(prev.weakTopics || {}) };
      weakItems.forEach((w) => {
        const cur = weakTopics[w.key] || { label: w.label, module: w.module || module, errors: 0, attempts: 0 };
        weakTopics[w.key] = { ...cur, errors: cur.errors + 1, attempts: cur.attempts + 1 };
      });
      return {
        ...prev,
        ...computeStreakUpdate(prev, xp),
        weakTopics,
        quizHistory: [
          { id: Date.now(), date: new Date().toISOString(), module, label, score, total, accuracy },
          ...(prev.quizHistory || []),
        ].slice(0, 40),
      };
    });
    showToast(`Quiz saved · ${score}/${total} (+${xp} XP)`);
  }, [showToast]);

  const recordMockResult = useCallback((result) => {
    const xp = Math.max(15, result.totalScore * 3);
    setState((prev) => ({
      ...prev,
      ...computeStreakUpdate(prev, xp),
      mockHistory: [
        { id: Date.now(), date: new Date().toISOString(), ...result },
        ...(prev.mockHistory || []),
      ].slice(0, 20),
    }));
    showToast(`Mock test saved (+${xp} XP)`);
  }, [showToast]);

  const rateSrsCard = useCallback((cardId, type, rating) => {
    setState((prev) => {
      const existing = prev.srsCards[cardId];
      const nextCard = { ...calculateNextReview(existing, rating), type };
      const xp = rating === 'again' ? 1 : 3;
      return {
        ...prev,
        ...computeStreakUpdate(prev, xp),
        srsCards: { ...prev.srsCards, [cardId]: nextCard },
        reviewHistory: [
          { date: new Date().toISOString(), cardId, type, rating },
          ...(prev.reviewHistory || []),
        ].slice(0, 120),
      };
    });
  }, []);

  const addSearchHistory = useCallback((term) => {
    const clean = term.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      searchHistory: [clean, ...(prev.searchHistory || []).filter((t) => t !== clean)].slice(0, 12),
    }));
  }, []);

  const clearSearchHistory = useCallback(() => {
    setState((prev) => ({ ...prev, searchHistory: [] }));
    showToast('Search history cleared');
  }, [showToast]);

  const trackRecent = useCallback((entry) => {
    setState((prev) => ({
      ...prev,
      recentlyViewed: [
        { ...entry, timestamp: Date.now() },
        ...(prev.recentlyViewed || []).filter((e) => !(e.type === entry.type && e.id === entry.id)),
      ].slice(0, 10),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = clearAllState();
    setState(fresh);
    showToast('All learning progress has been reset.');
  }, [showToast]);

  // Derived display helpers respecting learningMode
  const mode = state.settings.learningMode;
  const effectiveRomaji = mode === 'immersion' ? false : state.settings.showRomaji;
  const effectiveFurigana = state.settings.showFurigana;
  const effectiveHinglish = mode === 'immersion' ? false : state.settings.showHinglish;

  return (
    <AppContext.Provider
      value={{
        state,
        currentPage,
        pageParams,
        isOnline,
        searchOpen,
        setSearchOpen,
        navigate,
        showToast,
        updateSettings,
        awardXp,
        recordKanaAttempt,
        toggleBookmark,
        toggleWordStatus,
        recordWeakness,
        markComplete,
        recordQuizResult,
        recordMockResult,
        rateSrsCard,
        addSearchHistory,
        clearSearchHistory,
        trackRecent,
        resetProgress,
        effectiveRomaji,
        effectiveFurigana,
        effectiveHinglish,
      }}
    >
      {children}
      <div className="toast-container" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">{t.message}</div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
