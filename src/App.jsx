import React, { Suspense, lazy } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import OnboardingModal from './components/OnboardingModal';
import AuthModal from './components/AuthModal';
import HomePage from './pages/HomePage';

// Route-level code splitting for faster mobile initial load
const KanaCoursePage = lazy(() => import('./pages/KanaCoursePage'));
const VocabularyPage = lazy(() => import('./pages/VocabularyPage'));
const KanjiPage = lazy(() => import('./pages/KanjiPage'));
const GrammarPage = lazy(() => import('./pages/GrammarPage'));
const SentenceBuilderPage = lazy(() => import('./pages/SentenceBuilderPage'));
const ReadingPage = lazy(() => import('./pages/ReadingPage'));
const ListeningPage = lazy(() => import('./pages/ListeningPage'));
const SpeakingPage = lazy(() => import('./pages/SpeakingPage'));
const WritingPage = lazy(() => import('./pages/WritingPage'));
const FlashcardsPage = lazy(() => import('./pages/FlashcardsPage'));
const ExamCentrePage = lazy(() => import('./pages/ExamCentrePage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const DictionaryPage = lazy(() => import('./pages/DictionaryPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const DailyPracticePage = lazy(() => import('./pages/DailyPracticePage'));
const MistakeReviewPage = lazy(() => import('./pages/MistakeReviewPage'));
const CurriculumMapPage = lazy(() => import('./pages/CurriculumMapPage'));
const ResourceLibraryPage = lazy(() => import('./pages/ResourceLibraryPage'));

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

  return <Suspense fallback={<PageFallback />}>{node}</Suspense>;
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
