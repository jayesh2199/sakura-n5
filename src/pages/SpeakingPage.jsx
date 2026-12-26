import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { PRONUNCIATION_SECTIONS, SPEAKING_PHRASES } from '../data/pronunciation';
import { useApp } from '../context/AppContext';
import AudioButton from '../components/AudioButton';
import MascotCallout from '../components/MascotCallout';

export default function SpeakingPage() {
  const { state, markComplete, effectiveRomaji } = useApp();

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Pronunciation & Speaking <span className="jp-sub">はつおん</span></h1>
          <p className="page-subtitle">
            Build crisp Japanese pronunciation with pure vowels, equal-beat mora timing, beginner pitch awareness, and repeat-after-audio shadowing drills.
          </p>
        </div>
        <span className="chip chip-lavender" style={{ padding: '8px 14px' }}>
          {state.speakingPracticed.length} / {SPEAKING_PHRASES.length} Practiced
        </span>
      </div>

      <div className="notice notice-info mb-4">
        <Info size={18} />
        <span>
          <strong>Honest Audio & Mic Notice:</strong> Live speech-recognition grading is not enabled in this offline-first app — instead of showing a fake microphone button, use the real shadowing guide below: press <strong>Listen</strong> (or <strong>Slow</strong>), repeat aloud twice, and mark practiced! Audio uses browser Japanese TTS (`ja-JP`), not human recordings.
        </span>
      </div>

      <MascotCallout mascot="sensei">
        Japanese rhythm is flat and musical — imagine tapping a gentle metronome where every hiragana (plus small <strong>っ</strong>, <strong>ん</strong>, and long vowels) gets <strong>one exact beat</strong>.
      </MascotCallout>

      <div className="grid-2 mb-4">
        {PRONUNCIATION_SECTIONS.map((sec) => (
          <div key={sec.id} className={`card card-soft-${sec.color}`}>
            <h2 className="card-title mb-1">{sec.title}</h2>
            <p className="text-sm text-soft mb-3">{sec.desc}</p>
            <div className="flex flex-col gap-2">
              {sec.items.map((it) => (
                <div key={it.jp} style={{ padding: '10px 12px', borderRadius: 12, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <strong className="jp">{it.jp}</strong> <span className="text-xs text-muted">· {it.romaji}</span>
                    </div>
                    <AudioButton text={it.example.split(' ')[0]} compact />
                  </div>
                  <div className="text-xs text-soft mt-1">{it.guide}</div>
                  <div className="text-xs text-muted mt-1 jp">Example: {it.example}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: '1.25rem', marginBottom: 12 }}>Shadowing Phrases (Listen & Repeat)</h2>
      <div className="flex flex-col gap-3">
        {SPEAKING_PHRASES.map((p) => {
          const done = state.speakingPracticed.includes(p.id);
          return (
            <div key={p.id} className="card" style={{ padding: 16, borderColor: done ? 'var(--matcha)' : undefined }}>
              <div className="flex items-center justify-between gap-3" style={{ flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 220 }}>
                  <span className="chip chip-neutral mb-1">{p.category}</span>
                  <div className="jp font-bold" style={{ fontSize: '1.2rem' }}>{p.jp}</div>
                  {effectiveRomaji && <div className="text-xs text-muted mt-1">{p.romaji}</div>}
                  <div className="text-sm font-bold mt-1">{p.en}</div>
                  <div className="text-xs text-soft mt-1">Tip: {p.tip}</div>
                </div>
                <div className="btn-group">
                  <AudioButton text={p.jp} label="Listen" />
                  <AudioButton text={p.jp} slow />
                  <button
                    type="button"
                    className={`btn btn-sm ${done ? 'btn-matcha' : 'btn-secondary'}`}
                    onClick={() => markComplete('speakingPracticed', p.id, 6, 'shadowing phrase')}
                  >
                    <CheckCircle2 size={14} /> {done ? 'Practiced' : 'I Repeated This'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
