import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  loadState,
  saveStateSafe,
  clearAllState,
  calculateNextReview,
  computeStreakUpdate,
  migrateAndSanitizeState,
  getTodayStr,
} from '../utils/storage';
import { idbLoadState, idbSaveState, idbClearState } from '../utils/db';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const initialLoad = useRef(loadState());
  const [state, setState] = useState(() => initialLoad.current.state);
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saved' | 'saving' | 'error'
  const [saveError, setSaveError] = useState('');
  const hydratedRef = useRef(false);
  const skipFirstSaveRef = useRef(true);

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

  // Dual-layer hydration check: if localStorage was empty/fresh, restore from IndexedDB mirror if present!
  useEffect(() => {
    let active = true;
    (async () => {
      if (initialLoad.current.source === 'fresh' || initialLoad.current.recovered) {
        try {
          const fromIdb = await idbLoadState();
          if (active && fromIdb && (fromIdb.xp > 0 || (fromIdb.grammarCompleted?.length || 0) > 0 || (fromIdb.vocabKnown?.length || 0) > 0 || fromIdb.onboardingCompleted)) {
            setState(migrateAndSanitizeState(fromIdb));
            setSaveStatus('saved');
          }
        } catch {
          // IndexedDB unavailable; stay with localStorage state
        }
      }
      if (active) hydratedRef.current = true;
    })();
    return () => { active = false; };
  }, []);

  // Verified dual-layer persistence (NEVER overwrites with empty defaults before hydration completes)
  useEffect(() => {
    if (skipFirstSaveRef.current) {
      skipFirstSaveRef.current = false;
      return;
    }
    if (!hydratedRef.current && initialLoad.current.source === 'fresh') return;

    setSaveStatus('saving');
    const result = saveStateSafe(state);
    if (!result.ok) {
      setSaveStatus('error');
      setSaveError(result.error || 'Could not save learning progress.');
    } else {
      setSaveStatus('saved');
      setSaveError('');
      // Async durable IndexedDB mirror (does not block UI)
      idbSaveState(state).catch(() => {});
    }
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
    }, 3000);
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

  const completeOnboarding = useCallback(({ experienceLevel, dailyGoalXp, recommendedPage }) => {
    setState((prev) => ({
      ...prev,
      onboardingCompleted: true,
      experienceLevel: experienceLevel || prev.experienceLevel,
      settings: { ...prev.settings, dailyGoalXp: dailyGoalXp || prev.settings.dailyGoalXp },
    }));
    if (recommendedPage) navigate(recommendedPage);
  }, [navigate]);

  const skipOnboarding = useCallback(() => {
    setState((prev) => ({ ...prev, onboardingCompleted: true }));
  }, []);

  const awardXp = useCallback((amount, reason) => {
    if (!amount || amount <= 0) return;
    setState((prev) => ({
      ...prev,
      ...computeStreakUpdate(prev, amount),
    }));
    if (reason) showToast(`+${amount} XP · ${reason}`);
  }, [showToast]);

  const recordMistake = useCallback((entry) => {
    setState((prev) => {
      const list = [...(prev.mistakes || [])];
      const existingIdx = list.findIndex((m) => m.id === entry.id);
      if (existingIdx >= 0) {
        list[existingIdx] = {
          ...list[existingIdx],
          count: (list[existingIdx].count || 1) + 1,
          yourAnswer: entry.yourAnswer,
          lastSeen: Date.now(),
          resolved: false,
        };
      } else {
        list.unshift({
          ...entry,
          count: 1,
          lastSeen: Date.now(),
          resolved: false,
        });
      }
      return { ...prev, mistakes: list.slice(0, 150) };
    });
  }, []);

  const markMistakeResolved = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      mistakes: (prev.mistakes || []).map((m) => (m.id === id ? { ...m, resolved: true } : m)),
    }));
    showToast('Marked as mastered — great comeback!');
  }, [showToast]);

  const clearResolvedMistakes = useCallback(() => {
    setState((prev) => ({
      ...prev,
      mistakes: (prev.mistakes || []).filter((m) => !m.resolved),
    }));
    showToast('Cleared mastered mistakes');
  }, [showToast]);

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
    if (label) showToast(`Lesson completed: ${label} (+${xp} XP)`);
  }, [showToast]);

  const markDailyPracticeDone = useCallback(() => {
    const today = getTodayStr();
    setState((prev) => {
      const dates = prev.dailyPracticeCompletedDates || [];
      const nextDates = dates.includes(today) ? dates : [...dates, today];
      return {
        ...prev,
        dailyPracticeCompletedDates: nextDates,
        ...computeStreakUpdate(prev, 25),
      };
    });
    showToast('Daily Practice complete! +25 XP');
  }, [showToast]);

  const recordQuizResult = useCallback(({ module, label, score, total, weakItems = [] }) => {
    const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
    const xp = Math.max(5, score * 4);
    setState((prev) => {
      const weakTopics = { ...(prev.weakTopics || {}) };
      const nextMistakes = [...(prev.mistakes || [])];
      weakItems.forEach((w) => {
        const cur = weakTopics[w.key] || { label: w.label, module: w.module || module, errors: 0, attempts: 0 };
        weakTopics[w.key] = { ...cur, errors: cur.errors + 1, attempts: cur.attempts + 1 };

        const mIdx = nextMistakes.findIndex((m) => m.id === w.key);
        const mEntry = {
          id: w.key,
          module: w.module || module,
          prompt: w.prompt || w.label,
          yourAnswer: w.yourAnswer || 'Incorrect choice',
          correctAnswer: w.correctAnswer || '',
          explanation: w.exp || '',
          count: 1,
          lastSeen: Date.now(),
          resolved: false,
        };
        if (mIdx >= 0) {
          nextMistakes[mIdx] = { ...nextMistakes[mIdx], ...mEntry, count: (nextMistakes[mIdx].count || 1) + 1 };
        } else {
          nextMistakes.unshift(mEntry);
        }
      });

      return {
        ...prev,
        ...computeStreakUpdate(prev, xp),
        weakTopics,
        mistakes: nextMistakes.slice(0, 150),
        quizHistory: [
          { id: Date.now(), date: new Date().toISOString(), module, label, score, total, accuracy },
          ...(prev.quizHistory || []),
        ].slice(0, 60),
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
      ].slice(0, 30),
    }));
    showToast(`Mock exam saved (+${xp} XP)`);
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
        ].slice(0, 200),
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

  const importState = useCallback((newState) => {
    setState(migrateAndSanitizeState(newState));
    showToast('Progress imported & saved!');
  }, [showToast]);

  const resetProgress = useCallback(() => {
    const fresh = clearAllState();
    idbClearState().catch(() => {});
    setState(fresh);
    setSaveStatus('saved');
    setSaveError('');
    showToast('All learning progress has been reset.');
  }, [showToast]);

  const mode = state.settings.learningMode;
  const effectiveRomaji = mode === 'immersion' ? false : state.settings.showRomaji;
  const effectiveFurigana = state.settings.showFurigana;
  const effectiveHinglish = mode === 'immersion' ? false : state.settings.showHinglish;

  return (
    <AppContext.Provider
      value={{
        state,
        saveStatus,
        saveError,
        currentPage,
        pageParams,
        isOnline,
        searchOpen,
        setSearchOpen,
        navigate,
        showToast,
        updateSettings,
        completeOnboarding,
        skipOnboarding,
        awardXp,
        recordMistake,
        markMistakeResolved,
        clearResolvedMistakes,
        recordKanaAttempt,
        toggleBookmark,
        toggleWordStatus,
        recordWeakness,
        markComplete,
        markDailyPracticeDone,
        recordQuizResult,
        recordMockResult,
        rateSrsCard,
        addSearchHistory,
        clearSearchHistory,
        importState,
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
