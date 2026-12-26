// Japanese Text-to-Speech (Web Speech API) helper with honest fallback reporting

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function getJapaneseVoices() {
  if (!isSpeechSupported()) return [];
  return window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
}

export function hasJapaneseVoice() {
  return getJapaneseVoices().length > 0;
}

export function stopSpeaking() {
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser cancel errors
    }
  }
}

export function speakJapanese(text, { rate = 0.95, pitch = 1, onStart, onEnd, onError } = {}) {
  if (!isSpeechSupported()) {
    onError?.('Browser speech synthesis is not available on this device. Use the written reading guide instead.');
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = Math.min(1.5, Math.max(0.5, rate));
    utterance.pitch = pitch;

    const jaVoices = getJapaneseVoices();
    if (jaVoices.length > 0) {
      utterance.voice = jaVoices[0];
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = (e) => {
      if (e.error !== 'interrupted' && e.error !== 'canceled') {
        onError?.('Japanese audio playback could not start on this browser. Reading & romaji are available as a text alternative.');
      }
      onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onError?.('Audio playback failed on this device.');
    return false;
  }
}
