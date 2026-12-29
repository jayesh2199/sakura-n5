import React, { useState, useMemo } from 'react';
import { Search, Bookmark, Trash2 } from 'lucide-react';
import { VOCABULARY } from '../data/vocabulary';
import { KANJI_LIST } from '../data/kanji';
import { GRAMMAR_LESSONS } from '../data/grammar';
import { HIRAGANA_BASIC } from '../data/hiragana';
import { KATAKANA_BASIC } from '../data/katakana';
import { READING_PASSAGES } from '../data/reading';
import { useApp } from '../context/AppContext';
import AudioButton from '../components/AudioButton';

export default function DictionaryPage() {
  const { state, toggleBookmark, addSearchHistory, clearSearchHistory, navigate } = useApp();
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState('All'); // All | Vocab | Kanji | Grammar | Kana | Reading | Saved

  const allEntries = useMemo(() => {
    const out = [];
    VOCABULARY.forEach((v) => out.push({
      type: 'Vocab', id: v.id, title: v.jp, reading: v.reading, romaji: v.romaji,
      meaning: v.hi ? `${v.en} · ${v.hi}` : v.en, category: v.category,
      extra: `${v.example.jp} — ${v.example.en}`,
      audio: v.reading, page: 'vocabulary',
      searchBlob: `${v.jp} ${v.reading} ${v.katakana || ''} ${v.romaji} ${v.en} ${v.hi || ''} ${v.hinglish || ''} ${v.category}`.toLowerCase(),
    }));
    KANJI_LIST.forEach((k) => out.push({
      type: 'Kanji', id: k.id, title: k.char, reading: [...k.onyomi, ...k.kunyomi].join('・'), romaji: k.romaji,
      meaning: k.meaning, category: k.category, extra: `${k.strokes} strokes · ${k.mnemonic}`,
      audio: k.kunyomi[0]?.replace('-', '') || k.char, page: 'kanji',
      searchBlob: `${k.char} ${k.meaning} ${k.romaji} ${k.readings.join(' ')} ${k.category}`.toLowerCase(),
    }));
    GRAMMAR_LESSONS.forEach((g) => out.push({
      type: 'Grammar', id: g.id, title: g.title, reading: g.formula, romaji: '',
      meaning: g.summary, category: g.category, extra: g.keyTakeaway, page: 'grammar',
      searchBlob: `${g.title} ${g.summary} ${g.hinglish || ''} ${g.category} ${g.formula}`.toLowerCase(),
    }));
    HIRAGANA_BASIC.forEach((h) => out.push({
      type: 'Kana', id: `h-${h.char}`, title: h.char, reading: 'Hiragana', romaji: h.romaji,
      meaning: h.mnemonic, category: 'Hiragana', extra: h.pron, audio: h.char, page: 'hiragana',
      searchBlob: `${h.char} ${h.romaji} hiragana ${h.mnemonic}`.toLowerCase(),
    }));
    KATAKANA_BASIC.forEach((k) => out.push({
      type: 'Kana', id: `k-${k.char}`, title: k.char, reading: 'Katakana', romaji: k.romaji,
      meaning: k.mnemonic, category: 'Katakana', extra: k.pron, audio: k.char, page: 'katakana',
      searchBlob: `${k.char} ${k.romaji} katakana ${k.mnemonic}`.toLowerCase(),
    }));
    READING_PASSAGES.forEach((r) => out.push({
      type: 'Reading', id: r.id, title: r.title, reading: r.levelLabel, romaji: '',
      meaning: `Topic: ${r.topic}`, category: 'Reading', extra: r.sentences[0].en, page: 'reading',
      searchBlob: `${r.title} ${r.topic} ${r.levelLabel}`.toLowerCase(),
    }));
    return out;
  }, []);

  const allMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries.filter((e) => {
      if (scope === 'Saved') {
        if (e.type === 'Vocab') return state.bookmarks.vocab.includes(e.id);
        if (e.type === 'Kanji') return state.bookmarks.kanji.includes(e.id);
        if (e.type === 'Grammar') return state.bookmarks.grammar.includes(e.id);
        if (e.type === 'Reading') return state.bookmarks.reading.includes(e.id);
        return false;
      }
      if (scope !== 'All' && e.type !== scope) return false;
      if (!q) return true;
      return e.searchBlob.includes(q);
    });
  }, [query, scope, allEntries, state.bookmarks]);

  const results = allMatches.slice(0, 60);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) addSearchHistory(query);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Search, Dictionary &amp; Bookmarks <span className="jp-sub">じしょ</span></h1>
          <p className="page-subtitle">
            Search across all {allEntries.length} ZERO TO JAPAN entries — {VOCABULARY.length} words, kanji, grammar, kana, and reading passages in Japanese, Romaji, English, and Hindi (<span className="hi">हिंदी</span>).
          </p>
        </div>
      </div>

      <form onSubmit={handleSearchSubmit} className="search-row">
        <div className="search-input-wrap">
          <Search size={17} aria-hidden="true" />
          <input
            className="input"
            aria-label="Search dictionary"
            placeholder="Search Japanese, Hiragana, Katakana, Kanji, Romaji, English, or हिंदी..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      <div className="flex gap-2 mb-3" style={{ flexWrap: 'wrap' }}>
        {['All', 'Vocab', 'Kanji', 'Grammar', 'Kana', 'Reading', 'Saved'].map((s) => (
          <button key={s} type="button" className={`filter-chip ${scope === s ? 'active' : ''}`} onClick={() => setScope(s)}>
            {s === 'Saved' ? 'Bookmarked' : s}
          </button>
        ))}
      </div>

      {state.searchHistory.length > 0 && !query.trim() && (
        <div className="card mb-4" style={{ padding: 14 }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-muted">RECENT SEARCHES</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={clearSearchHistory}>
              <Trash2 size={13} /> Clear
            </button>
          </div>
          <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
            {state.searchHistory.map((h) => (
              <button key={h} type="button" className="filter-chip" onClick={() => setQuery(h)}>{h}</button>
            ))}
          </div>
        </div>
      )}

      <div className="text-xs text-muted mb-3">
        Showing {results.length} of <strong>{allMatches.length}</strong> match{allMatches.length === 1 ? '' : 'es'}
      </div>

      {results.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 32 }}>
          <p className="text-soft">No dictionary entries matched. Try searching “water”, “पानी”, “taberu”, “station”, or “は”.</p>
        </div>
      ) : (
        <div className="grid-2">
          {results.map((r) => {
            const bmType = r.type === 'Vocab' ? 'vocab' : r.type === 'Kanji' ? 'kanji' : r.type === 'Grammar' ? 'grammar' : r.type === 'Reading' ? 'reading' : null;
            const isBm = bmType ? state.bookmarks[bmType]?.includes(r.id) : false;
            return (
              <div key={`${r.type}-${r.id}`} className="card" style={{ padding: 16 }}>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="chip chip-lavender">{r.type}</span>
                    <span className="text-xs text-muted">{r.category}</span>
                  </div>
                  <div className="flex gap-1">
                    {r.audio && <AudioButton text={r.audio} compact />}
                    {bmType && (
                      <button type="button" className={`icon-btn ${isBm ? 'active' : ''}`} style={{ width: 32, height: 32 }} onClick={() => toggleBookmark(bmType, r.id, r.title)} aria-label={`Bookmark ${r.title}`}>
                        <Bookmark size={14} fill={isBm ? 'currentColor' : 'none'} />
                      </button>
                    )}
                  </div>
                </div>
                <div className="jp font-bold" style={{ fontSize: '1.25rem' }}>{r.title}</div>
                <div className="text-xs text-muted jp">{r.reading}{r.romaji ? ` · ${r.romaji}` : ''}</div>
                <div className="text-sm hi mt-2">{r.meaning}</div>
                <div className="text-xs text-soft mt-1">{r.extra}</div>
                <button type="button" className="btn btn-soft btn-sm mt-2" onClick={() => navigate(r.page)}>Open in {r.type}</button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
