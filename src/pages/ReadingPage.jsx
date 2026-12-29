import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Bookmark, Eye } from 'lucide-react';
import { READING_PASSAGES } from '../data/reading';
import { useApp } from '../context/AppContext';
import AudioButton from '../components/AudioButton';
import MascotCallout from '../components/MascotCallout';
import QuizEngine from '../components/QuizEngine';

export default function ReadingPage() {
  const { state, markComplete, toggleBookmark, effectiveRomaji, effectiveFurigana } = useApp();
  const [activeId, setActiveId] = useState(null);
  const [showEn, setShowEn] = useState(false);
  const [showHira, setShowHira] = useState(effectiveFurigana);
  const [showRom, setShowRom] = useState(effectiveRomaji);
  const [popover, setPopover] = useState(null); // { word, reading, meaning }
  const [showQuiz, setShowQuiz] = useState(false);

  const passage = READING_PASSAGES.find((r) => r.id === activeId);

  const renderTappableSentence = (sentenceText) => {
    const keys = Object.keys(passage.glossary).sort((a, b) => b.length - a.length);
    if (keys.length === 0) return sentenceText;
    const parts = [];
    let i = 0;
    while (i < sentenceText.length) {
      let matched = null;
      for (const k of keys) {
        if (sentenceText.startsWith(k, i)) {
          matched = k;
          break;
        }
      }
      if (matched) {
        const entry = passage.glossary[matched];
        parts.push(
          <span
            key={i}
            role="button"
            tabIndex={0}
            className={`tappable-word ${popover?.word === matched ? 'selected' : ''}`}
            onClick={() => setPopover({ word: matched, ...entry })}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPopover({ word: matched, ...entry }); } }}
            title="Tap to see reading & meaning"
            aria-label={`Word ${matched}: show reading and meaning`}
          >
            {matched}
          </span>
        );
        i += matched.length;
      } else {
        parts.push(<span key={i}>{sentenceText[i]}</span>);
        i += 1;
      }
    }
    return parts;
  };

  if (passage) {
    const done = state.readingCompleted.includes(passage.id);
    const bookmarked = state.bookmarks.reading.includes(passage.id);
    const fullText = passage.sentences.map((s) => s.jp.replace(/^[AB]:\s*/, '')).join(' ');

    return (
      <div>
        <button type="button" className="btn btn-secondary btn-sm mb-3" onClick={() => { setActiveId(null); setPopover(null); setShowQuiz(false); setShowEn(false); }}>
          <ArrowLeft size={15} /> All Reading Passages
        </button>

        <div className="card mb-4">
          <div className="flex items-center justify-between gap-2 mb-2" style={{ flexWrap: 'wrap' }}>
            <span className="chip chip-blue">{passage.levelLabel} · {passage.topic}</span>
            <div className="flex items-center gap-2">
              <button type="button" className={`icon-btn ${bookmarked ? 'active' : ''}`} onClick={() => toggleBookmark('reading', passage.id, passage.title)} aria-label="Bookmark passage">
                <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
              </button>
              <button type="button" className={`btn btn-sm ${done ? 'btn-matcha' : 'btn-primary'}`} onClick={() => markComplete('readingCompleted', passage.id, 18, passage.title)}>
                <CheckCircle2 size={15} /> {done ? 'Completed' : 'Mark Read'}
              </button>
            </div>
          </div>

          <h1 style={{ fontSize: '1.55rem' }} className="jp">{passage.title}</h1>
          <div className="btn-group mt-3 mb-3">
            <AudioButton text={fullText} label="Read Aloud" />
            <AudioButton text={fullText} slow />
            <button type="button" className={`filter-chip ${showHira ? 'active' : ''}`} onClick={() => setShowHira((v) => !v)}>Hiragana Guide</button>
            <button type="button" className={`filter-chip ${showRom ? 'active' : ''}`} onClick={() => setShowRom((v) => !v)}>Romaji</button>
            <button type="button" className={`filter-chip ${showEn ? 'active' : ''}`} onClick={() => setShowEn((v) => !v)}><Eye size={13} /> Translation</button>
          </div>

          <p className="text-xs text-muted mb-3">Tip: Tap any dotted Japanese word below to reveal its reading and meaning!</p>

          <div className="flex flex-col gap-3">
            {passage.sentences.map((s, si) => (
              <div key={si} style={{ padding: 14, borderRadius: 14, background: 'var(--surface-paper)', border: '1px solid var(--border)' }}>
                <div className="flex items-center justify-between gap-2">
                  <div className="jp" style={{ fontSize: '1.22rem', lineHeight: 1.75 }}>{renderTappableSentence(s.jp)}</div>
                  <AudioButton text={s.jp.replace(/^[AB]:\s*/, '')} compact />
                </div>
                {showHira && s.hira !== s.jp && <div className="text-xs text-muted jp mt-1">{s.hira}</div>}
                {showRom && <div className="text-xs text-soft mt-1">{s.romaji}</div>}
                {showEn && <div className="text-sm font-bold mt-2" style={{ color: 'var(--baby-blue-deep)' }}>{s.en}</div>}
              </div>
            ))}
          </div>

          {popover && (
            <div className="notice notice-sakura mt-4 flex items-center justify-between">
              <div>
                <strong className="jp" style={{ fontSize: '1.15rem' }}>{popover.word}</strong>{' '}
                <span className="jp text-sm">({popover.reading})</span> — <span>{popover.meaning}</span>
              </div>
              <AudioButton text={popover.reading} compact />
            </div>
          )}
        </div>

        <div className="grid-2 mb-4">
          <div className="card card-soft-blue">
            <h3 className="card-title mb-2">Grammar Notes</h3>
            <ul style={{ margin: 0, paddingLeft: 18 }} className="text-sm text-soft">
              {passage.grammarNotes.map((n, i) => <li key={i} style={{ marginBottom: 4 }}>{n}</li>)}
            </ul>
          </div>
          <div className="card card-soft-lavender">
            <h3 className="card-title mb-2">Kanji & Script Notes</h3>
            <ul style={{ margin: 0, paddingLeft: 18 }} className="text-sm text-soft">
              {passage.kanjiNotes.map((n, i) => <li key={i} style={{ marginBottom: 4 }}>{n}</li>)}
            </ul>
          </div>
        </div>

        {showQuiz ? (
          <QuizEngine
            title={`${passage.title} Comprehension`}
            questions={passage.questions.map((q) => ({ prompt: `[${q.type}] ${q.q}`, options: q.options, answer: q.answer, exp: q.exp, weakKey: `reading:${passage.id}`, weakLabel: passage.title }))}
            module="reading"
            onComplete={() => markComplete('readingCompleted', passage.id, 18, passage.title)}
            onExit={() => setShowQuiz(false)}
          />
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => setShowQuiz(true)}>
            Answer Comprehension Questions ({passage.questions.length})
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Japanese Reading Practice <span className="jp-sub">どっかい</span></h1>
          <p className="page-subtitle">
            Six graded levels progressing gently from pure Hiragana greetings up to real N5-style paragraphs — with tappable word popovers and comprehension checks.
          </p>
        </div>
        <span className="chip chip-blue" style={{ padding: '8px 14px' }}>
          {state.readingCompleted.length} / {READING_PASSAGES.length} Completed
        </span>
      </div>

      <MascotCallout mascot="mochi">
        Try reading each passage once <strong>without</strong> the English translation first! Tap only the words you don’t recognize, then test your understanding.
      </MascotCallout>

      <div className="grid-2">
        {READING_PASSAGES.map((r) => {
          const done = state.readingCompleted.includes(r.id);
          return (
            <button key={r.id} type="button" className="card card-interactive" style={{ textAlign: 'left', borderColor: done ? 'var(--matcha)' : undefined }} onClick={() => setActiveId(r.id)}>
              <div className="flex items-center justify-between mb-2">
                <span className="chip chip-blue">{r.levelLabel}</span>
                {done && <span className="chip chip-matcha"><CheckCircle2 size={13} /> Done</span>}
              </div>
              <div className="jp font-bold" style={{ fontSize: '1.15rem' }}>{r.title}</div>
              <div className="text-sm text-soft mt-1">Topic: {r.topic} · {r.sentences.length} sentences · {r.questions.length} quiz Qs</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
