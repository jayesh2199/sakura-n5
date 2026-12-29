// Versioned, safe local-first persistence (Schema v2)
// Mirrors to IndexedDB via db.js, validates imports, handles quotas, never wipes data on error.
import { stripDangerousKeys, sanitizePlainText } from './security.js';

export const STORAGE_KEY = 'sakura_n5_state_v1'; // Kept compatible with existing returning users!
export const STORAGE_BACKUP_KEY = 'sakura_n5_state_backup_v2';
export const SCHEMA_VERSION = 2;

export function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const MAX_IMPORT_BYTES = 2 * 1024 * 1024; // 2 MB max backup JSON size

export const DEFAULT_SETTINGS = {
  theme: 'light', // 'light' | 'dark' | 'reading'
  learningMode: 'beginner', // 'beginner' | 'immersion' | 'revision' | 'quiz' | 'challenge'
  showRomaji: true,
  showFurigana: true,
  showHindi: true,
  showHinglish: true,
  showGuidance: true,
  audioRate: 0.9,
  dailyGoalXp: 50,
  reduceMotion: false,
  reminderNote: 'Gentle reminder: even 5 calm minutes of Japanese counts!',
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
  return stripDangerousKeys(v);
}

function cleanStringArray(v, maxItems = 2500, maxLen = 120) {
  const out = [];
  const seen = new Set();
  for (const item of asArray(v)) {
    if (typeof item === 'string') {
      const clean = sanitizePlainText(item, maxLen);
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        out.push(clean);
        if (out.length >= maxItems) break;
      }
    }
  }
  return out;
}

function sanitizeSettings(rawSettings, defaults) {
  const s = asObject(rawSettings);
  const themes = ['light', 'dark', 'reading'];
  const modes = ['beginner', 'immersion', 'revision', 'quiz', 'challenge'];
  const rate = Number(s.audioRate);
  const goal = Number(s.dailyGoalXp);
  return {
    ...defaults,
    theme: themes.includes(s.theme) ? s.theme : defaults.theme,
    learningMode: modes.includes(s.learningMode) ? s.learningMode : defaults.learningMode,
    showRomaji: typeof s.showRomaji === 'boolean' ? s.showRomaji : defaults.showRomaji,
    showFurigana: typeof s.showFurigana === 'boolean' ? s.showFurigana : defaults.showFurigana,
    showHindi: typeof s.showHindi === 'boolean' ? s.showHindi : defaults.showHindi,
    showHinglish: typeof s.showHinglish === 'boolean' ? s.showHinglish : defaults.showHinglish,
    showGuidance: typeof s.showGuidance === 'boolean' ? s.showGuidance : defaults.showGuidance,
    reduceMotion: typeof s.reduceMotion === 'boolean' ? s.reduceMotion : defaults.reduceMotion,
    audioRate: Number.isFinite(rate) ? Math.min(1.5, Math.max(0.5, Number(rate.toFixed(2)))) : defaults.audioRate,
    dailyGoalXp: Number.isFinite(goal) ? Math.min(300, Math.max(10, Math.round(goal))) : defaults.dailyGoalXp,
    reminderNote: typeof s.reminderNote === 'string' ? sanitizePlainText(s.reminderNote, 180) : defaults.reminderNote,
  };
}

function pruneDailyLog(log) {
  const clean = {};
  const keys = Object.keys(asObject(log)).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k)).sort().slice(-365);
  for (const k of keys) {
    const entry = asObject(log[k]);
    const xp = Number(entry.xp);
    const act = Number(entry.activities);
    clean[k] = {
      xp: Number.isFinite(xp) && xp >= 0 ? Math.min(xp, 100000) : 0,
      activities: Number.isFinite(act) && act >= 0 ? Math.min(act, 10000) : 0,
    };
  }
  return clean;
}

function sanitizeMistakes(list) {
  return asArray(list)
    .filter((m) => m && typeof m === 'object' && !Array.isArray(m) && typeof m.id === 'string')
    .slice(0, 150)
    .map((m) => ({
      id: sanitizePlainText(m.id, 120),
      module: sanitizePlainText(m.module || 'general', 40),
      prompt: sanitizePlainText(m.prompt || '', 300),
      yourAnswer: sanitizePlainText(m.yourAnswer || '', 200),
      correctAnswer: sanitizePlainText(m.correctAnswer || '', 200),
      explanation: sanitizePlainText(m.explanation || '', 500),
      count: Number.isFinite(Number(m.count)) && Number(m.count) > 0 ? Math.min(999, Math.round(Number(m.count))) : 1,
      lastSeen: Number.isFinite(Number(m.lastSeen)) ? Number(m.lastSeen) : Date.now(),
      resolved: Boolean(m.resolved),
    }));
}

// Non-destructive v1 -> v2 schema migration + strict sanitization against corrupted/malformed JSON
export function migrateAndSanitizeState(raw) {
  const base = createInitialState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;
  const safe = stripDangerousKeys(raw);

  const merged = {
    ...base,
    version: SCHEMA_VERSION,
    onboardingCompleted: typeof safe.onboardingCompleted === 'boolean'
      ? safe.onboardingCompleted
      : (safe.xp > 0 || asArray(safe.grammarCompleted).length > 0 || asArray(safe.vocabKnown).length > 0),
    experienceLevel: ['absolute', 'hiragana', 'kana', 'basic'].includes(safe.experienceLevel)
      ? safe.experienceLevel
      : 'absolute',
    settings: sanitizeSettings(safe.settings, base.settings),
    bookmarks: {
      vocab: cleanStringArray(safe.bookmarks?.vocab),
      kanji: cleanStringArray(safe.bookmarks?.kanji),
      grammar: cleanStringArray(safe.bookmarks?.grammar),
      reading: cleanStringArray(safe.bookmarks?.reading),
      questions: cleanStringArray(safe.bookmarks?.questions),
    },
    xp: Number.isFinite(safe.xp) && safe.xp >= 0 ? Math.min(safe.xp, 10000000) : 0,
    todayXp: Number.isFinite(safe.todayXp) && safe.todayXp >= 0 ? Math.min(safe.todayXp, 100000) : 0,
    lastStudyDate: typeof safe.lastStudyDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(safe.lastStudyDate) ? safe.lastStudyDate : null,
    streak: Number.isFinite(safe.streak) && safe.streak >= 0 ? Math.min(safe.streak, 10000) : 0,
    longestStreak: Number.isFinite(safe.longestStreak) && safe.longestStreak >= 0 ? Math.min(safe.longestStreak, 10000) : 0,
    totalSessions: Number.isFinite(safe.totalSessions) && safe.totalSessions >= 0 ? Math.min(safe.totalSessions, 100000) : 0,
    dailyLog: pruneDailyLog(safe.dailyLog),
    dailyPracticeCompletedDates: cleanStringArray(safe.dailyPracticeCompletedDates, 400, 12).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)),
    hiraganaStats: asObject(safe.hiraganaStats),
    katakanaStats: asObject(safe.katakanaStats),
    vocabKnown: cleanStringArray(safe.vocabKnown),
    vocabDifficult: cleanStringArray(safe.vocabDifficult),
    vocabStats: asObject(safe.vocabStats),
    kanjiKnown: cleanStringArray(safe.kanjiKnown),
    kanjiDifficult: cleanStringArray(safe.kanjiDifficult),
    kanjiStats: asObject(safe.kanjiStats),
    grammarCompleted: cleanStringArray(safe.grammarCompleted),
    grammarQuizStats: asObject(safe.grammarQuizStats),
    readingCompleted: cleanStringArray(safe.readingCompleted),
    listeningCompleted: cleanStringArray(safe.listeningCompleted),
    sentenceCompleted: cleanStringArray(safe.sentenceCompleted),
    writingCompleted: cleanStringArray(safe.writingCompleted),
    speakingPracticed: cleanStringArray(safe.speakingPracticed),
    savedLessons: asArray(safe.savedLessons).filter((x) => x && typeof x === 'object').slice(0, 200),
    mistakes: sanitizeMistakes(safe.mistakes),
    srsCards: asObject(safe.srsCards),
    reviewHistory: asArray(safe.reviewHistory).filter((x) => x && typeof x === 'object').slice(0, 200),
    quizHistory: asArray(safe.quizHistory).filter((x) => x && typeof x === 'object').slice(0, 60),
    mockHistory: asArray(safe.mockHistory).filter((x) => x && typeof x === 'object').slice(0, 30),
    searchHistory: cleanStringArray(safe.searchHistory, 12, 80),
    recentlyViewed: cleanStringArray(safe.recentlyViewed, 30, 80),
    weakTopics: asObject(safe.weakTopics),
    lastPage: typeof safe.lastPage === 'string' ? sanitizePlainText(safe.lastPage, 40) : 'home',
    lastSavedAt: typeof safe.lastSavedAt === 'string' ? sanitizePlainText(safe.lastSavedAt, 40) : null,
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
      app: 'ZeroToJapan',
      legacyApp: 'SakuraN5',
      exportedAt: new Date().toISOString(),
      schemaVersion: SCHEMA_VERSION,
      data: state,
    },
    null,
    2
  );
}

export function parseImportedProgress(jsonText) {
  if (typeof jsonText !== 'string' || !jsonText.trim()) {
    return { ok: false, error: 'Backup file is empty.' };
  }
  if (jsonText.length > MAX_IMPORT_BYTES) {
    return { ok: false, error: 'Backup file is too large (max 2 MB).' };
  }
  try {
    const parsed = JSON.parse(jsonText);
    const isWrapped = (parsed?.app === 'ZeroToJapan' || parsed?.app === 'SakuraN5') && parsed?.data;
    const payload = isWrapped ? parsed.data : parsed;
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return { ok: false, error: 'Invalid backup format: expected a Zero to Japan / SakuraN5 JSON object.' };
    }
    return { ok: true, state: migrateAndSanitizeState(payload) };
  } catch {
    return { ok: false, error: 'Could not read JSON file. Please pick a valid Zero to Japan backup file.' };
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
