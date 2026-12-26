import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { CONVERSATION_DIALOGUES, WRITING_DRILLS } from '../data/writingConversations';
import { HIRAGANA_BASIC } from '../data/hiragana';
import { KATAKANA_BASIC } from '../data/katakana';
import { KANJI_LIST } from '../data/kanji';
import { useApp } from '../context/AppContext';
import DrawingCanvas from '../components/DrawingCanvas';
import AudioButton from '../components/AudioButton';
import MascotCallout from '../components/MascotCallout';

export default function WritingPage() {
  const { state, markComplete, awardXp, effectiveRomaji, effectiveFurigana, showToast } = useApp();
  const [tab, setTab] = useState('canvas'); // canvas | drills | dialogues
  const [scriptSet, setScriptSet] = useState('hiragana');
  const [charIdx, setCharIdx] = useState(0);

  // Drill state
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillInput, setDrillInput] = useState('');
  const [drillStatus, setDrillStatus] = useState(null);

  // Dialogue state
  const [dialogueId, setDialogueId] = useState(CONVERSATION_DIALOGUES[0].id);

  const scriptItems =
    scriptSet === 'katakana' ? KATAKANA_BASIC.map((k) => ({ ch: k.char, label: k.romaji, tip: k.mnemonic })) :
    scriptSet === 'kanji' ? KANJI_LIST.map((k) => ({ ch: k.char, label: k.meaning, tip: `${k.strokes} strokes · ${k.mnemonic}` })) :
    HIRAGANA_BASIC.map((h) => ({ ch: h.char, label: h.romaji, tip: h.mnemonic }));

  const currentChar = scriptItems[charIdx % scriptItems.length];
  const curDrill = WRITING_DRILLS[drillIdx % WRITING_DRILLS.length];
  const activeDialogue = CONVERSATION_DIALOGUES.find((d) => d.id === dialogueId) || CONVERSATION_DIALOGUES[0];

  const checkDrill = (e) => {
    e.preventDefault();
    const ok = curDrill.accepted.some((a) => a.toLowerCase() === drillInput.trim().toLowerCase());
    setDrillStatus(ok);
    if (ok) {
      markComplete('writingCompleted', curDrill.id, 10, curDrill.full);
    } else {
      showToast(`Hint: ${curDrill.hint}`);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Writing & Everyday Conversations <span className="jp-sub">かいわ</span></h1>
          <p className="page-subtitle">
            Trace Hiragana, Katakana, and N5 Kanji on a Japanese grid canvas, solve fill-in spelling drills, and study 10 real beginner dialogues.
          </p>
        </div>
      </div>

      <div className="tabs">
        <button type="button" className={`tab-btn ${tab === 'canvas' ? 'active' : ''}`} onClick={() => setTab('canvas')}>Script Drawing Studio</button>
        <button type="button" className={`tab-btn ${tab === 'drills' ? 'active' : ''}`} onClick={() => setTab('drills')}>Spelling & Particle Drills</button>
        <button type="button" className={`tab-btn ${tab === 'dialogues' ? 'active' : ''}`} onClick={() => setTab('dialogues')}>10 Everyday Dialogues</button>
      </div>

      {tab === 'canvas' && (
        <div className="card" style={{ textAlign: 'center' }}>
          <div className="flex gap-2 mb-4" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            {['hiragana', 'katakana', 'kanji'].map((s) => (
              <button key={s} type="button" className={`filter-chip ${scriptSet === s ? 'active' : ''}`} onClick={() => { setScriptSet(s); setCharIdx(0); }}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 mb-2" style={{ justifyContent: 'center' }}>
            <h2 style={{ fontSize: '1.4rem' }}><span className="jp">{currentChar.ch}</span> · {currentChar.label}</h2>
            <AudioButton text={currentChar.ch} compact />
          </div>
          <p className="text-sm text-soft mb-4">{currentChar.tip}</p>

          <DrawingCanvas guideChar={currentChar.ch} size={270} />

          <div className="btn-group mt-4" style={{ justifyContent: 'center' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setCharIdx((i) => (i - 1 + scriptItems.length) % scriptItems.length)}>Previous</button>
            <button type="button" className="btn btn-matcha" onClick={() => { awardXp(3, `Practiced writing ${currentChar.ch}`); setCharIdx((i) => (i + 1) % scriptItems.length); }}>
              Mark Practiced & Next <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {tab === 'drills' && (
        <div className="card" style={{ maxWidth: 600, margin: '0 auto' }}>
          <MascotCallout mascot="yuki">
            No fake AI grading here — these drills validate exact Japanese answers and romaji alternatives honestly, with gentle hints when you need them.
          </MascotCallout>
          <span className="chip chip-sakura mb-2">{curDrill.type} · {(drillIdx % WRITING_DRILLS.length) + 1} / {WRITING_DRILLS.length}</span>
          <h2 className="jp mt-1" style={{ fontSize: '1.35rem' }}>{curDrill.prompt}</h2>
          <p className="text-xs text-muted mt-1">Hint: {curDrill.hint}</p>

          <form onSubmit={checkDrill} className="mt-4 flex flex-col gap-3">
            <input className="input jp" placeholder="Type Japanese character or romaji..." value={drillInput} onChange={(e) => setDrillInput(e.target.value)} />
            {drillStatus === null ? (
              <button type="submit" className="btn btn-primary" disabled={!drillInput.trim()}>Check Answer</button>
            ) : (
              <div>
                <div className={`notice mb-3 ${drillStatus ? 'notice-success' : 'notice-sakura'}`}>
                  <span>{drillStatus ? 'Exact match!' : `Expected: ${curDrill.answer}`} — Full form: <strong className="jp">{curDrill.full}</strong></span>
                </div>
                <button type="button" className="btn btn-matcha w-full" onClick={() => { setDrillStatus(null); setDrillInput(''); setDrillIdx((i) => (i + 1) % WRITING_DRILLS.length); }}>
                  Next Drill <ArrowRight size={15} />
                </button>
              </div>
            )}
          </form>
        </div>
      )}

      {tab === 'dialogues' && (
        <div className="dialogue-layout">
          <div className="card" style={{ padding: 12 }}>
            <div className="text-xs font-bold text-muted mb-2" style={{ padding: '0 6px' }}>DIALOGUE TOPICS</div>
            <div className="flex flex-col gap-1">
              {CONVERSATION_DIALOGUES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDialogueId(d.id)}
                  className={`nav-item ${dialogueId === d.id ? 'active' : ''}`}
                  style={{ fontSize: '0.84rem' }}
                >
                  <span>{d.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between gap-2 mb-3" style={{ flexWrap: 'wrap' }}>
              <div>
                <span className="chip chip-blue mb-1">{activeDialogue.level}</span>
                <h2 style={{ fontSize: '1.35rem' }}>{activeDialogue.title}</h2>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => markComplete('writingCompleted', activeDialogue.id, 10, activeDialogue.title)}
              >
                <CheckCircle2 size={14} /> {state.writingCompleted.includes(activeDialogue.id) ? 'Studied' : 'Mark Studied'}
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {activeDialogue.lines.map((line, i) => (
                <div key={i} style={{ padding: 14, borderRadius: 16, background: i % 2 === 0 ? 'var(--sakura-soft)' : 'var(--baby-blue-soft)' }}>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <strong className="text-xs" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>{line.speaker}</strong>
                    <div className="flex gap-1">
                      <AudioButton text={line.jp} compact />
                      <AudioButton text={line.jp} slow compact />
                    </div>
                  </div>
                  <div className="jp font-bold" style={{ fontSize: '1.15rem' }}>{line.jp}</div>
                  {effectiveFurigana && line.hira !== line.jp && <div className="text-xs text-muted jp mt-1">{line.hira}</div>}
                  {effectiveRomaji && <div className="text-xs text-soft mt-1">{line.romaji}</div>}
                  <div className="text-sm mt-1">{line.en}</div>
                </div>
              ))}
            </div>

            <div className="notice notice-warn mt-4">
              <span><strong>Conversation Note:</strong> {activeDialogue.notes}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
