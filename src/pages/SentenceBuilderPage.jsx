import React, { useState, useMemo } from 'react';
import { CheckCircle2, RotateCcw, ArrowRight, HelpCircle } from 'lucide-react';
import { SENTENCE_PUZZLES } from '../data/sentenceBuilder';
import { shuffleArray } from '../utils/storage';
import { useApp } from '../context/AppContext';
import AudioButton from '../components/AudioButton';
import MascotCallout from '../components/MascotCallout';

export default function SentenceBuilderPage() {
  const { state, markComplete, recordWeakness, effectiveRomaji } = useApp();
  const [level, setLevel] = useState('All');
  const [idx, setIdx] = useState(0);
  const [pickedIds, setPickedIds] = useState([]);
  const [result, setResult] = useState(null); // null | 'correct' | 'wrong'
  const [showHint, setShowHint] = useState(false);

  const list = useMemo(() => (
    level === 'All' ? SENTENCE_PUZZLES : SENTENCE_PUZZLES.filter((p) => p.level === level)
  ), [level]);

  const puzzle = list[idx % list.length] || SENTENCE_PUZZLES[0];
  const shuffledTiles = useMemo(() => shuffleArray(puzzle.tiles), [puzzle.id]);

  const resetCurrent = () => {
    setPickedIds([]);
    setResult(null);
    setShowHint(false);
  };

  const togglePick = (id) => {
    if (result === 'correct') return;
    setResult(null);
    setPickedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const checkAnswer = () => {
    const isMatch = puzzle.accepted.some(
      (order) => order.length === pickedIds.length && order.every((id, i) => id === pickedIds[i])
    );
    setResult(isMatch ? 'correct' : 'wrong');
    recordWeakness(`sentence:${puzzle.id}`, `Sentence: ${puzzle.en}`, 'sentence', isMatch);
    if (isMatch) {
      markComplete('sentenceCompleted', puzzle.id, 12, puzzle.en);
    }
  };

  const nextPuzzle = () => {
    setIdx((i) => (i + 1) % list.length);
    resetCurrent();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Interactive Sentence Builder <span className="jp-sub">さくぶん</span></h1>
          <p className="page-subtitle">
            Tap tiles to build natural Japanese sentences. Where Japanese allows flexible phrasing (like putting Time or Place first), multiple valid orders are accepted!
          </p>
        </div>
        <span className="chip chip-matcha" style={{ padding: '8px 14px' }}>
          {state.sentenceCompleted.length} / {SENTENCE_PUZZLES.length} Built
        </span>
      </div>

      <MascotCallout mascot="yuki">
        Remember Japanese word order: <strong>Topic / Time / Place / Object + VERB at the end!</strong> Color hints: <span className="chip chip-sakura">Particle</span> <span className="chip chip-matcha">Verb/Ending</span> <span className="chip chip-blue">Time/Place</span> <span className="chip chip-lavender">Noun</span>
      </MascotCallout>

      <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
        {['All', 'Beginner', 'Basic N5', 'Mixed N5', 'Challenge'].map((lv) => (
          <button key={lv} type="button" className={`filter-chip ${level === lv ? 'active' : ''}`} onClick={() => { setLevel(lv); setIdx(0); resetCurrent(); }}>
            {lv}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-3" style={{ flexWrap: 'wrap', gap: 8 }}>
          <span className="chip chip-sakura">{puzzle.level} · Puzzle {(idx % list.length) + 1} / {list.length}</span>
          {state.sentenceCompleted.includes(puzzle.id) && <span className="chip chip-matcha"><CheckCircle2 size={13} /> Solved</span>}
        </div>

        <div style={{ textAlign: 'center', padding: '12px 8px 18px' }}>
          <div className="text-xs font-bold text-muted" style={{ textTransform: 'uppercase' }}>Translate into Japanese</div>
          <h2 style={{ fontSize: 'clamp(1.25rem, 3vw, 1.65rem)', marginTop: 6 }}>“{puzzle.en}”</h2>
        </div>

        <div className="text-xs font-bold text-muted mb-1">YOUR SENTENCE (tap a tile to remove it)</div>
        <div className="tile-tray mb-4">
          {pickedIds.length === 0 ? (
            <span className="text-sm text-muted">Tap the Japanese tiles below to place them here...</span>
          ) : (
            pickedIds.map((id) => {
              const t = puzzle.tiles.find((x) => x.id === id);
              return (
                <button key={id} type="button" className={`word-tile ${t.type}`} onClick={() => togglePick(id)}>
                  <span>{t.jp}</span>
                  {effectiveRomaji && <span className="tile-sub">{t.sub}</span>}
                </button>
              );
            })
          )}
        </div>

        <div className="text-xs font-bold text-muted mb-1">WORD BANK (some puzzles include distractors!)</div>
        <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
          {shuffledTiles.map((t) => {
            const used = pickedIds.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                className={`word-tile ${t.type}`}
                style={{ opacity: used ? 0.28 : 1 }}
                disabled={used}
                onClick={() => togglePick(t.id)}
              >
                <span>{t.jp}</span>
                {effectiveRomaji && <span className="tile-sub">{t.sub}</span>}
              </button>
            );
          })}
        </div>

        <div className="btn-group">
          <button type="button" className="btn btn-primary" disabled={pickedIds.length === 0} onClick={checkAnswer}>
            Check Sentence
          </button>
          <button type="button" className="btn btn-secondary" onClick={resetCurrent}>
            <RotateCcw size={15} /> Clear
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => setShowHint((h) => !h)}>
            <HelpCircle size={15} /> {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
        </div>

        {showHint && (
          <div className="notice notice-info mt-3">
            <span><strong>Hint:</strong> Expected sentence starts with <strong className="jp">{puzzle.tiles.find((t) => t.id === puzzle.accepted[0][0])?.jp}</strong> and ends with <strong className="jp">{puzzle.tiles.find((t) => t.id === puzzle.accepted[0][puzzle.accepted[0].length - 1])?.jp}</strong>.</span>
          </div>
        )}

        {result === 'wrong' && (
          <div className="notice notice-sakura mt-4">
            <span>Not quite right yet! Double-check particle roles and make sure the verb/です sits at the very end. You can rearrange by tapping tiles to remove them.</span>
          </div>
        )}

        {result === 'correct' && (
          <div className="notice notice-success mt-4" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <div className="flex items-center justify-between w-full gap-2" style={{ flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '1.05rem' }}><CheckCircle2 size={16} style={{ verticalAlign: 'middle' }} /> Natural Japanese!</strong>
              <AudioButton text={puzzle.jp} label="Listen" />
            </div>
            <div className="jp font-bold mt-2" style={{ fontSize: '1.2rem' }}>{puzzle.jp}</div>
            <div className="text-xs jp">{puzzle.reading} · {puzzle.romaji}</div>
            <div className="text-sm mt-2">{puzzle.exp}</div>
            <button type="button" className="btn btn-matcha btn-sm mt-3" onClick={nextPuzzle}>
              Next Puzzle <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
