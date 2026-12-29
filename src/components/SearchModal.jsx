import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { VOCABULARY } from '../data/vocabulary';
import { KANJI_LIST } from '../data/kanji';
import { GRAMMAR_LESSONS } from '../data/grammar';
import { HIRAGANA_BASIC } from '../data/hiragana';
import { KATAKANA_BASIC } from '../data/katakana';
import { useApp } from '../context/AppContext';
import AudioButton from './AudioButton';

export default function SearchModal() {
  const { searchOpen, setSearchOpen, navigate, addSearchHistory } = useApp();
  const [q, setQ] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      const onKey = (e) => { if (e.key === 'Escape') setSearchOpen(false); };
      window.addEventListener('keydown', onKey);
      return () => { clearTimeout(t); window.removeEventListener('keydown', onKey); };
    }
    setQ('');
    return undefined;
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    const out = [];

    for (const v of VOCABULARY) {
      if (
        v.jp.includes(term) ||
        v.reading.includes(term) ||
        (v.katakana && v.katakana.includes(term)) ||
        v.romaji.toLowerCase().includes(term) ||
        v.en.toLowerCase().includes(term) ||
        (v.hi && v.hi.toLowerCase().includes(term)) ||
        (v.hinglish && v.hinglish.toLowerCase().includes(term)) ||
        v.category.toLowerCase().includes(term)
      ) {
        out.push({
          type: 'Vocab',
          page: 'vocabulary',
          id: v.id,
          title: v.jp,
          sub: `${v.reading} · ${v.romaji}`,
          desc: v.hi ? `${v.en} · ${v.hi}` : v.en,
          audio: v.reading,
        });
        if (out.length >= 24) break;
      }
    }

    KANJI_LIST.forEach((k) => {
      if (
        k.char === term || k.meaning.toLowerCase().includes(term) ||
        k.romaji.toLowerCase().includes(term) || k.readings.some((r) => r.includes(term))
      ) {
        out.push({ type: 'Kanji', page: 'kanji', id: k.id, title: k.char, sub: k.readings.join(' · '), desc: k.meaning, audio: k.kunyomi[0]?.replace('-', '') || k.char });
      }
    });

    GRAMMAR_LESSONS.forEach((g) => {
      if (
        g.title.toLowerCase().includes(term) ||
        g.summary.toLowerCase().includes(term) ||
        (g.hinglish && g.hinglish.toLowerCase().includes(term))
      ) {
        out.push({ type: 'Grammar', page: 'grammar', id: g.id, title: g.title, sub: g.category, desc: `${g.summary.slice(0, 75)}…` });
      }
    });

    HIRAGANA_BASIC.forEach((h) => {
      if (h.char === term || h.romaji === term) {
        out.push({ type: 'Hiragana', page: 'hiragana', id: h.char, title: h.char, sub: h.romaji, desc: h.mnemonic, audio: h.char });
      }
    });

    KATAKANA_BASIC.forEach((k) => {
      if (k.char === term || k.romaji === term) {
        out.push({ type: 'Katakana', page: 'katakana', id: k.char, title: k.char, sub: k.romaji, desc: k.mnemonic, audio: k.char });
      }
    });

    return out.slice(0, 22);
  }, [q]);

  if (!searchOpen) return null;

  const go = (r) => {
    addSearchHistory(q || r.title);
    setSearchOpen(false);
    navigate(r.page, { highlight: r.id });
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Quick search" onClick={() => setSearchOpen(false)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 620 }}>
        <div className="flex items-center gap-2 mb-3">
          <Search size={18} color="var(--sakura-deep)" aria-hidden="true" />
          <input
            ref={inputRef}
            className="input"
            aria-label="Search Japanese, Hiragana, Katakana, Kanji, Romaji, English, or Hindi"
            placeholder="Search Japanese, Romaji, English, or हिंदी..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button type="button" className="icon-btn" onClick={() => setSearchOpen(false)} aria-label="Close search">
            <X size={18} />
          </button>
        </div>

        {!q.trim() ? (
          <div className="text-sm text-soft" style={{ padding: '16px 4px' }}>
            Try searching <strong>水</strong>, <strong>sakura</strong>, <strong>पानी</strong>, <strong>station</strong>, <strong>particle</strong>, or <strong>食べ</strong>.
            <div className="mt-3">
              <button type="button" className="btn btn-soft btn-sm" onClick={() => { setSearchOpen(false); navigate('dictionary'); }}>
                Open Full Dictionary <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ) : results.length === 0 ? (
          <div className="text-sm text-muted" style={{ padding: '18px 4px', textAlign: 'center' }}>
            No matches found for “{q}”. Try English, Hindi, or simpler Hiragana.
          </div>
        ) : (
          <div className="flex flex-col gap-2" style={{ maxHeight: 400, overflowY: 'auto' }}>
            {results.map((r) => (
              <div
                key={`${r.type}-${r.id}`}
                className="flex items-center justify-between gap-2"
                style={{ padding: '8px 10px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--surface-paper)' }}
              >
                <button
                  type="button"
                  onClick={() => go(r)}
                  style={{ flex: 1, minWidth: 0, textAlign: 'left', background: 'none', border: 'none', padding: '2px 4px' }}
                >
                  <div className="flex items-center gap-2" style={{ flexWrap: 'wrap' }}>
                    <span className="chip chip-lavender">{r.type}</span>
                    <strong className="jp">{r.title}</strong>
                    <span className="text-xs text-muted">{r.sub}</span>
                  </div>
                  <div className="text-sm text-soft hi" style={{ marginTop: 2 }}>{r.desc}</div>
                </button>
                {r.audio && <AudioButton text={r.audio} compact />}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
