import React, { useState } from 'react';
import { Volume2, Gauge } from 'lucide-react';
import { speakJapanese } from '../utils/audio';
import { useApp } from '../context/AppContext';

export default function AudioButton({ text, label = 'Listen', slow = false, compact = false }) {
  const { state, showToast } = useApp();
  const [speaking, setSpeaking] = useState(false);

  const handleSpeak = (e) => {
    e.stopPropagation();
    const rate = slow ? 0.62 : (state.settings.audioRate || 0.9);
    speakJapanese(text, {
      rate,
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: (msg) => showToast(msg),
    });
  };

  return (
    <button
      type="button"
      onClick={handleSpeak}
      className={`audio-btn ${slow ? 'slow' : ''} ${speaking ? 'speaking' : ''}`}
      title={slow ? `Listen slowly to ${text}` : `Listen to ${text}`}
      aria-label={slow ? `Play slow pronunciation of ${text}` : `Play pronunciation of ${text}`}
    >
      {slow ? <Gauge size={14} /> : <Volume2 size={14} />}
      {!compact && <span>{slow ? 'Slow' : label}</span>}
    </button>
  );
}
