// Versioned, safe local-first persistence (Schema v2)
// Mirrors to IndexedDB via db.js, validates imports, handles quotas, never wipes data on error.

export const STORAGE_KEY = 'sakura_n5_state_v1'; // Kept compatible with existing returning users!
export const STORAGE_BACKUP_KEY = 'sakura_n5_state_backup_v2';
export const SCHEMA_VERSION = 2;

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
    version: SCHEMA_VERSION,
    onboardingCompleted: false,
    experienceLevel: 'absolute', // 'absolute' | 'hiragana' | 'kana' | 'basic'
    settings: { ...DEFAULT_SETTINGS },
    xp: 0,
    todayXp: 0,
    lastStudyDate: null,
    streak: 0,
    longestStreak: 0,
    totalSessions: 0,
    dailyLog: {}, // { 'YYYY-MM-DD': { xp, activities } }
    dailyPracticeCompletedDates: [], // ['YYYY-MM-DD']

    // Script mastery (strictly earned through practice attempts)
    hiraganaStats: {},
    katakanaStats: {},

    // Vocab & Kanji status
    vocabKnown: [],
    vocabDifficult: [],
    vocabStats: {},

    kanjiKnown: [],
    kanjiDifficult: [],
    kanjiStats: {},

    // Lessons completed
    grammarCompleted: [],
    grammarQuizStats: {},
    readingCompleted: [],
    listeningCompleted: [],
    sentenceCompleted: [],
    writingCompleted: [],
    speakingPracticed: [],

    // Bookmarks & Saved Lessons
    bookmarks: {
      vocab: [],
      kanji: [],
      grammar: [],
      reading: [],
      questions: [],
    },
    savedLessons: [], // [{ type, id, title, page }]

    // Structured Mistake Review Log
    // [{ id, module, prompt, yourAnswer, correctAnswer, explanation, count, lastSeen, resolved }]
    mistakes: [],

    // Spaced Repetition (SM-2 inspired)
    srsCards: {},
    reviewHistory: [],

    // Quiz & Mock exam history
    quizHistory: [],
    mockHistory: [],

    // Search, recents & weakness tracker
    searchHistory: [],
    recentlyViewed: [],
    weakTopics: {},
    lastPage: 'home',
    lastSavedAt: null,
  };
}

function asArray(v) {
  return Array.isArray(v) ? v : [];
}

function asObject(v) {
  return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
}

// Non-destructive v1 -> v2 schema migration + sanitization against corrupted JSON
export function migrateAndSanitizeState(raw) {
  const base = createInitialState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;

  const merged = {
    ...base,
    ...raw,
    version: SCHEMA_VERSION,
    onboardingCompleted: typeof raw.onboardingCompleted === 'boolean'
      ? raw.onboardingCompleted
      : (raw.xp > 0 || asArray(raw.grammarCompleted).length > 0 || asArray(raw.vocabKnown).length > 0), // Don't nag returning v1 users!
    experienceLevel: ['absolute', 'hiragana', 'kana', 'basic'].includes(raw.experienceLevel)
      ? raw.experienceLevel
      : 'absolute',
    settings: { ...base.settings, ...asObject(raw.settings) },
    bookmarks: {
      vocab: asArray(raw.bookmarks?.vocab),
      kanji: asArray(raw.bookmarks?.kanji),
      grammar: asArray(raw.bookmarks?.grammar),
      reading: asArray(raw.bookmarks?.reading),
      questions: asArray(raw.bookmarks?.questions),
    },
    xp: Number.isFinite(raw.xp) && raw.xp >= 0 ? raw.xp : 0,
    todayXp: Number.isFinite(raw.todayXp) && raw.todayXp >= 0 ? raw.todayXp : 0,
    streak: Number.isFinite(raw.streak) && raw.streak >= 0 ? raw.streak : 0,
    longestStreak: Number.isFinite(raw.longestStreak) && raw.longestStreak >= 0 ? raw.longestStreak : 0,
    totalSessions: Number.isFinite(raw.totalSessions) && raw.totalSessions >= 0 ? raw.totalSessions : 0,
    dailyLog: asObject(raw.dailyLog),
    dailyPracticeCompletedDates: asArray(raw.dailyPracticeCompletedDates),
    hiraganaStats: asObject(raw.hiraganaStats),
    katakanaStats: asObject(raw.katakanaStats),
    vocabKnown: [...new Set(asArray(raw.vocabKnown))],
    vocabDifficult: [...new Set(asArray(raw.vocabDifficult))],
    vocabStats: asObject(raw.vocabStats),
    kanjiKnown: [...new Set(asArray(raw.kanjiKnown))],
    kanjiDifficult: [...new Set(asArray(raw.kanjiDifficult))],
    kanjiStats: asObject(raw.kanjiStats),
    grammarCompleted: [...new Set(asArray(raw.grammarCompleted))],
    grammarQuizStats: asObject(raw.grammarQuizStats),
    readingCompleted: [...new Set(asArray(raw.readingCompleted))],
    listeningCompleted: [...new Set(asArray(raw.listeningCompleted))],
    sentenceCompleted: [...new Set(asArray(raw.sentenceCompleted))],
    writingCompleted: [...new Set(asArray(raw.writingCompleted))],
    speakingPracticed: [...new Set(asArray(raw.speakingPracticed))],
    savedLessons: asArray(raw.savedLessons),
    mistakes: asArray(raw.mistakes),
    srsCards: asObject(raw.srsCards),
    reviewHistory: asArray(raw.reviewHistory),
    quizHistory: asArray(raw.quizHistory),
    mockHistory: asArray(raw.mockHistory),
    searchHistory: asArray(raw.searchHistory),
    recentlyViewed: asArray(raw.recentlyViewed),
    weakTopics: asObject(raw.weakTopics),
    lastPage: typeof raw.lastPage === 'string' ? raw.lastPage : 'home',
  };

  // Roll over todayXp safely if date changed (never clears streak or past logs!)
  const today = getTodayStr();
  if (merged.lastStudyDate !== today) {
    merged.todayXp = 0;
  }
  return merged;
}

export function getStorageKeys(accountId = null) {
  if (!accountId) {
    return { primary: STORAGE_KEY, backup: STORAGE_BACKUP_KEY, idbKey: 'primary' };
  }
  return {
    primary: `sakura_n5_acc_state_${accountId}`,
    backup: `sakura_n5_acc_backup_${accountId}`,
    idbKey: `acc:${accountId}`,
  };
}

export function loadState(accountId = null) {
  const keys = getStorageKeys(accountId);
  try {
    const raw = localStorage.getItem(keys.primary);
    if (raw) {
      return { state: migrateAndSanitizeState(JSON.parse(raw)), source: 'localStorage', recovered: false };
    }
    const backup = localStorage.getItem(keys.backup);
    if (backup) {
      return { state: migrateAndSanitizeState(JSON.parse(backup)), source: 'backup', recovered: true };
    }
    return { state: createInitialState(), source: 'fresh', recovered: false };
  } catch {
    try {
      const backup = localStorage.getItem(keys.backup);
      if (backup) {
        return { state: migrateAndSanitizeState(JSON.parse(backup)), source: 'backup', recovered: true };
      }
    } catch {
      // Ignore secondary parse failure
    }
    return { state: createInitialState(), source: 'corrupt-recovered', recovered: true };
  }
}

// Atomic-style verified save: writes primary, verifies readability, then updates backup mirror.
// Returns { ok, error?, bytes } — NEVER fakes success!
export function saveStateSafe(state, accountId = null) {
  const keys = getStorageKeys(accountId);
  try {
    const stamped = { ...state, version: SCHEMA_VERSION, lastSavedAt: new Date().toISOString() };
    const serialized = JSON.stringify(stamped);
    localStorage.setItem(keys.primary, serialized);
    const verify = localStorage.getItem(keys.primary);
    if (!verify || verify.length !== serialized.length) {
      return { ok: false, error: 'Browser storage verification failed after save.' };
    }
    try {
      localStorage.setItem(keys.backup, serialized);
    } catch {
      // Backup mirror is best-effort if quota is tight; primary succeeded
    }
    return { ok: true, bytes: serialized.length };
  } catch (err) {
    const quota = err?.name === 'QuotaExceededError' || err?.code === 22;
    return {
      ok: false,
      error: quota
        ? 'Browser storage is full. Export a backup in Settings and clear browser cache or unused uploads.'
        : 'Could not save progress to browser storage. Check private-browsing or site storage permissions.',
    };
  }
}

export function clearAllState(accountId = null) {
  const keys = getStorageKeys(accountId);
  try {
    localStorage.removeItem(keys.primary);
    localStorage.removeItem(keys.backup);
  } catch {
    // Ignore
  }
  return createInitialState();
}

export function exportProgressJson(state) {
  return JSON.stringify(
    {
      app: 'SakuraN5',
      exportedAt: new Date().toISOString(),
      schemaVersion: SCHEMA_VERSION,
      data: state,
    },
    null,
    2
  );
}

export function parseImportedProgress(jsonText) {
  try {
    const parsed = JSON.parse(jsonText);
    const payload = parsed?.app === 'SakuraN5' && parsed?.data ? parsed.data : parsed;
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return { ok: false, error: 'Invalid backup format: expected a SakuraN5 JSON object.' };
    }
    return { ok: true, state: migrateAndSanitizeState(payload) };
  } catch {
    return { ok: false, error: 'Could not read JSON file. Please pick a valid SakuraN5 backup file.' };
  }
}

// SM-2 Inspired Spaced Repetition Scheduler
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
    interval = 0;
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
    if (state.lastStudyDate === yStr) streak += 1;
    else streak = 1;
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
