import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import KanaCoursePage from './pages/KanaCoursePage';
import VocabularyPage from './pages/VocabularyPage';
import KanjiPage from './pages/KanjiPage';
import GrammarPage from './pages/GrammarPage';
import SentenceBuilderPage from './pages/SentenceBuilderPage';
import ReadingPage from './pages/ReadingPage';
import ListeningPage from './pages/ListeningPage';
import SpeakingPage from './pages/SpeakingPage';
import WritingPage from './pages/WritingPage';
import FlashcardsPage from './pages/FlashcardsPage';
import ExamCentrePage from './pages/ExamCentrePage';
import DashboardPage from './pages/DashboardPage';
import DictionaryPage from './pages/DictionaryPage';
import SettingsPage from './pages/SettingsPage';

function AppRouter() {
  const { currentPage } = useApp();

  switch (currentPage) {
    case 'hiragana':
      return <KanaCoursePage script="hiragana" />;
    case 'katakana':
      return <KanaCoursePage script="katakana" />;
    case 'vocabulary':
      return <VocabularyPage />;
    case 'kanji':
      return <KanjiPage />;
    case 'grammar':
      return <GrammarPage />;
    case 'sentence-builder':
      return <SentenceBuilderPage />;
    case 'reading':
      return <ReadingPage />;
    case 'listening':
      return <ListeningPage />;
    case 'speaking':
      return <SpeakingPage />;
    case 'writing':
      return <WritingPage />;
    case 'flashcards':
      return <FlashcardsPage />;
    case 'exams':
      return <ExamCentrePage />;
    case 'dashboard':
      return <DashboardPage />;
    case 'dictionary':
      return <DictionaryPage />;
    case 'settings':
      return <SettingsPage />;
    case 'home':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <Layout>
        <AppRouter />
      </Layout>
    </AppProvider>
  );
}
