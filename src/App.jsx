import React, { Suspense, lazy } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import OnboardingModal from './components/OnboardingModal';
import AuthModal from './components/AuthModal';
import HomePage from './pages/HomePage';

// Resilient lazy loader: automatically recovers ONCE if a stale cached chunk 404s after a new deploy
function lazyWithRetry(importer) {
  return lazy(async () => {
    try {
      const mod = await importer();
      sessionStorage.removeItem('sakura_chunk_retry');
      return mod;
    } catch (err) {
      const alreadyRetried = sessionStorage.getItem('sakura_chunk_retry') === '1';
      if (!alreadyRetried) {
        sessionStorage.setItem('sakura_chunk_retry', '1');
        if ('caches' in window) {
          try {
            const keys = await caches.keys();
            await Promise.all(keys.map((k) => caches.delete(k)));
          } catch {
            // Ignore cache clear failure
          }
        }
        window.location.reload();
        return new Promise(() => {}); // Wait while reloading
      }
      throw err;
    }
  });
}

// Route-level Error Boundary preventing blank screens on chunk or render errors
class PageErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <div className="jp" style={{ fontSize: '1.6rem', color: 'var(--sakura-deep)' }}>さくら</div>
          <h2 style={{ fontSize: '1.2rem', marginTop: 8 }}>A new update is ready!</h2>
          <p className="text-sm text-soft mt-2 mb-3">
            Tap below to refresh ZERO TO JAPAN and load the latest lesson files. Your saved progress will stay completely safe.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              sessionStorage.removeItem('sakura_chunk_retry');
              window.location.reload();
            }}
          >
            Refresh Now
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Route-level code splitting for faster mobile initial load
const KanaCoursePage = lazyWithRetry(() => import('./pages/KanaCoursePage'));
const VocabularyPage = lazyWithRetry(() => import('./pages/VocabularyPage'));
const KanjiPage = lazyWithRetry(() => import('./pages/KanjiPage'));
const GrammarPage = lazyWithRetry(() => import('./pages/GrammarPage'));
const SentenceBuilderPage = lazyWithRetry(() => import('./pages/SentenceBuilderPage'));
const ReadingPage = lazyWithRetry(() => import('./pages/ReadingPage'));
const ListeningPage = lazyWithRetry(() => import('./pages/ListeningPage'));
const SpeakingPage = lazyWithRetry(() => import('./pages/SpeakingPage'));
const WritingPage = lazyWithRetry(() => import('./pages/WritingPage'));
const FlashcardsPage = lazyWithRetry(() => import('./pages/FlashcardsPage'));
const ExamCentrePage = lazyWithRetry(() => import('./pages/ExamCentrePage'));
const DashboardPage = lazyWithRetry(() => import('./pages/DashboardPage'));
const DictionaryPage = lazyWithRetry(() => import('./pages/DictionaryPage'));
const SettingsPage = lazyWithRetry(() => import('./pages/SettingsPage'));
const DailyPracticePage = lazyWithRetry(() => import('./pages/DailyPracticePage'));
const MistakeReviewPage = lazyWithRetry(() => import('./pages/MistakeReviewPage'));
const CurriculumMapPage = lazyWithRetry(() => import('./pages/CurriculumMapPage'));
const ResourceLibraryPage = lazyWithRetry(() => import('./pages/ResourceLibraryPage'));

function PageFallback() {
  return (
    <div className="card" style={{ textAlign: 'center', padding: 36 }}>
      <div className="jp" style={{ fontSize: '1.5rem', color: 'var(--sakura-deep)' }}>さくら</div>
      <div className="text-sm text-soft mt-1">Loading lesson…</div>
    </div>
  );
}

function AppRouter() {
  const { currentPage } = useApp();

  let node;
  switch (currentPage) {
    case 'hiragana':
      node = <KanaCoursePage script="hiragana" />;
      break;
    case 'katakana':
      node = <KanaCoursePage script="katakana" />;
      break;
    case 'vocabulary':
      node = <VocabularyPage />;
      break;
    case 'kanji':
      node = <KanjiPage />;
      break;
    case 'grammar':
      node = <GrammarPage />;
      break;
    case 'sentence-builder':
      node = <SentenceBuilderPage />;
      break;
    case 'reading':
      node = <ReadingPage />;
      break;
    case 'listening':
      node = <ListeningPage />;
      break;
    case 'speaking':
      node = <SpeakingPage />;
      break;
    case 'writing':
      node = <WritingPage />;
      break;
    case 'flashcards':
      node = <FlashcardsPage />;
      break;
    case 'exams':
      node = <ExamCentrePage />;
      break;
    case 'dashboard':
      node = <DashboardPage />;
      break;
    case 'dictionary':
      node = <DictionaryPage />;
      break;
    case 'settings':
      node = <SettingsPage />;
      break;
    case 'daily-practice':
      node = <DailyPracticePage />;
      break;
    case 'mistakes':
      node = <MistakeReviewPage />;
      break;
    case 'curriculum':
      node = <CurriculumMapPage />;
      break;
    case 'resources':
      node = <ResourceLibraryPage />;
      break;
    case 'home':
    default:
      return <HomePage />;
  }

  return (
    <PageErrorBoundary key={currentPage}>
      <Suspense fallback={<PageFallback />}>{node}</Suspense>
    </PageErrorBoundary>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Layout>
        <AppRouter />
      </Layout>
      <OnboardingModal />
      <AuthModal />
    </AppProvider>
  );
}
