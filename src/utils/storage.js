// Persistent local-first storage, SM-2 spaced repetition, streaks & weakness tracker

const STORAGE_KEY = 'sakura_n5_state_v1';

export function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const DEFAULT_SETTINGS = {
  theme: 'light', // 'light' | 'dark' | 'reading'
  learningMode: 'beginner', // 'beginner' | 'immersion' | 'revision' | 'quiz' | 'challenge'
  showRomaji: true,
  showFurigana: true,
  showHinglish: true,
  audioRate: 0.9,
  dailyGoalXp: 50,
  reduceMotion: false,
  reminderNote: 'Daily gentle reminder: aim for 10–15 calm minutes of study.',
};

export function createInitialState() {
  return {
    version: 1,
    settings: { ...DEFAULT_SETTINGS },
    xp: 0,
    todayXp: 0,
    lastStudyDate: null,
    streak: 0,
    longestStreak: 0,
    totalSessions: 0,
    dailyLog: {}, // { 'YYYY-MM-DD': { xp: number, activities: number } }

    // Script mastery: only updated through real quiz/practice attempts!
    // { [char]: { attempts, correct, wrong, mastered, lastAttempt } }
    hiraganaStats: {},
    katakanaStats: {},

    // Vocab & Kanji status
    vocabKnown: [],
    vocabDifficult: [],
    vocabStats: {}, // { [id]: { attempts, correct, wrong } }

    kanjiKnown: [],
    kanjiDifficult: [],
    kanjiStats: {},

    // Lessons completed (only after completing lesson / quiz)
    grammarCompleted: [],
    grammarQuizStats: {}, // { [id]: { attempts, correct, wrong } }
    readingCompleted: [],
    listeningCompleted: [],
    sentenceCompleted: [],
    writingCompleted: [],
    speakingPracticed: [],

    // Bookmarks across modules
    bookmarks: {
      vocab: [],
      kanji: [],
      grammar: [],
      reading: [],
      questions: [],
    },

    // Spaced Repetition (SM-2 inspired)
    // { [cardId]: { interval, ease, reps, lapses, dueDate, lastRating, type } }
    srsCards: {},
    reviewHistory: [], // [{ date, cardId, type, rating }]

    // Quiz & Mock exam history
    quizHistory: [], // [{ id, date, module, label, score, total, accuracy, weakItems }]
    mockHistory: [], // [{ id, date, title, sections, totalScore, maxScore, accuracy }]

    // Search & Recents
    searchHistory: [],
    recentlyViewed: [], // [{ type, id, label, page, timestamp }]
    weakTopics: {}, // { [key]: { label, module, errors, attempts } }
    lastPage: 'home',
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    const base = createInitialState();
    const merged = {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings || {}) },
      bookmarks: { ...base.bookmarks, ...(parsed.bookmarks || {}) },
    };
    // Reset todayXp if day rolled over
    const today = getTodayStr();
    if (merged.lastStudyDate !== today) {
      merged.todayXp = 0;
    }
    return merged;
  } catch {
    return createInitialState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota exceeded or blocked
  }
}

export function clearAllState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return createInitialState();
}

// SM-2 Inspired Spaced Repetition Scheduler
// rating: 'again' | 'difficult' | 'good' | 'easy'
export function calculateNextReview(existing, rating) {
  const now = Date.now();
  const DAY = 24 * 60 * 60 * 1000;

  let interval = existing?.interval || 0;
  let ease = existing?.ease || 2.5;
  let reps = existing?.reps || 0;
  let lapses = existing?.lapses || 0;

  if (rating === 'again') {
    reps = 0;
    lapses += 1;
    interval = 0; // Due again in 10 minutes
    ease = Math.max(1.3, ease - 0.2);
    return {
      interval,
      ease: Number(ease.toFixed(2)),
      reps,
      lapses,
      dueDate: now + 10 * 60 * 1000,
      lastRating: rating,
      lastReviewed: now,
    };
  }

  if (rating === 'difficult') {
    ease = Math.max(1.3, ease - 0.15);
    interval = reps === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
    reps += 1;
  } else if (rating === 'good') {
    if (reps === 0) interval = 1;
    else if (reps === 1) interval = 3;
    else interval = Math.round(interval * ease);
    reps += 1;
  } else if (rating === 'easy') {
    ease = Math.min(3.0, ease + 0.15);
    if (reps === 0) interval = 4;
    else if (reps === 1) interval = 7;
    else interval = Math.round(interval * ease * 1.3);
    reps += 1;
  }

  return {
    interval,
    ease: Number(ease.toFixed(2)),
    reps,
    lapses,
    dueDate: now + interval * DAY,
    lastRating: rating,
    lastReviewed: now,
  };
}

export function computeStreakUpdate(state, xpGain) {
  const today = getTodayStr();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

  let streak = state.streak || 0;
  let todayXp = state.lastStudyDate === today ? (state.todayXp || 0) : 0;
  let totalSessions = state.totalSessions || 0;

  if (state.lastStudyDate !== today) {
    if (state.lastStudyDate === yStr) {
      streak += 1;
    } else {
      streak = 1;
    }
    totalSessions += 1;
  }

  todayXp += xpGain;
  const dailyLog = { ...(state.dailyLog || {}) };
  const existingDay = dailyLog[today] || { xp: 0, activities: 0 };
  dailyLog[today] = {
    xp: existingDay.xp + xpGain,
    activities: existingDay.activities + 1,
  };

  return {
    xp: (state.xp || 0) + xpGain,
    todayXp,
    streak,
    longestStreak: Math.max(state.longestStreak || 0, streak),
    lastStudyDate: today,
    totalSessions,
    dailyLog,
  };
}

export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
