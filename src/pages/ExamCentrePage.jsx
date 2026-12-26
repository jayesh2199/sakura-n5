import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle2, XCircle, GraduationCap, ArrowRight, RotateCcw } from 'lucide-react';
import { JLPT_OFFICIAL_STRUCTURE, MOCK_EXAM_SECTIONS } from '../data/exams';
import { useApp } from '../context/AppContext';
import AudioButton from '../components/AudioButton';
import MascotCallout from '../components/MascotCallout';

export default function ExamCentrePage() {
  const { state, recordMockResult, navigate } = useApp();
  const [view, setView] = useState('overview'); // overview | running | result
  const [secIdx, setSecIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [responses, setResponses] = useState({}); // { [qId]: optIdx }
  const [timeLeft, setTimeLeft] = useState(0);
  const [modeSingleSection, setModeSingleSection] = useState(false);

  const activeSection = MOCK_EXAM_SECTIONS[secIdx];
  const activeQuestion = activeSection?.questions[qIdx];

  useEffect(() => {
    if (view !== 'running') return undefined;
    const t = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [view]);

  const startExam = (sectionIndex = null) => {
    setResponses({});
    if (sectionIndex !== null) {
      setModeSingleSection(true);
      setSecIdx(sectionIndex);
      setTimeLeft(MOCK_EXAM_SECTIONS[sectionIndex].durationSec);
    } else {
      setModeSingleSection(false);
      setSecIdx(0);
      setTimeLeft(MOCK_EXAM_SECTIONS[0].durationSec);
    }
    setQIdx(0);
    setView('running');
  };

  const finishExam = () => {
    const sectionsToGrade = modeSingleSection ? [MOCK_EXAM_SECTIONS[secIdx]] : MOCK_EXAM_SECTIONS;
    let totalScore = 0;
    let maxScore = 0;
    const breakdown = sectionsToGrade.map((sec) => {
      const ok = sec.questions.filter((q) => responses[q.id] === q.answer).length;
      totalScore += ok;
      maxScore += sec.questions.length;
      return { id: sec.id, title: sec.title, score: ok, total: sec.questions.length };
    });
    const accuracy = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
    recordMockResult({
      title: modeSingleSection ? `${MOCK_EXAM_SECTIONS[secIdx].title} Mini Mock` : 'Full-Length N5 Practice Mock',
      sections: breakdown,
      totalScore,
      maxScore,
      accuracy,
    });
    setView('result');
  };

  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  if (view === 'running') {
    return (
      <div>
        <div className="flex items-center justify-between gap-3 mb-3" style={{ flexWrap: 'wrap' }}>
          <div>
            <span className="chip chip-sakura">{activeSection.title}</span>
            <span className="text-sm text-muted" style={{ marginLeft: 8 }}>Question {qIdx + 1} / {activeSection.questions.length}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="stat-pill streak"><Clock size={14} /> {fmtTime(timeLeft)}</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setView('overview')}>Quit</button>
          </div>
        </div>

        {/* Question Navigator */}
        <div className="card mb-3" style={{ padding: 12 }}>
          <div className="flex gap-2" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
            {activeSection.questions.map((q, i) => {
              const answered = responses[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setQIdx(i)}
                  style={{
                    width: 34, height: 34, borderRadius: 10, fontWeight: 800, fontSize: '0.82rem',
                    border: i === qIdx ? '2px solid var(--sakura)' : '1px solid var(--border)',
                    background: answered ? 'var(--matcha-soft)' : 'var(--bg-subtle)',
                    color: answered ? 'var(--matcha-deep)' : 'var(--text-soft)',
                  }}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="card">
          <span className="chip chip-blue mb-2">{activeQuestion.kind}</span>
          <div className="jp" style={{ fontSize: '1.2rem', fontWeight: 700, whiteSpace: 'pre-line', marginBottom: 12 }}>
            {activeQuestion.prompt}
          </div>
          {activeQuestion.audioText && (
            <div className="flex gap-2 mb-3">
              <AudioButton text={activeQuestion.audioText} label="Play Listening Audio" />
              <AudioButton text={activeQuestion.audioText} slow />
            </div>
          )}

          <div className="quiz-options">
            {activeQuestion.options.map((opt, oi) => (
              <button
                key={oi}
                type="button"
                className={`quiz-option ${responses[activeQuestion.id] === oi ? 'selected' : ''}`}
                onClick={() => setResponses((prev) => ({ ...prev, [activeQuestion.id]: oi }))}
              >
                <span className="chip chip-neutral">{String.fromCharCode(65 + oi)}</span>
                <span className="jp">{opt}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4" style={{ flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className="btn btn-secondary" disabled={qIdx === 0} onClick={() => setQIdx((i) => i - 1)}>
              Previous
            </button>
            {qIdx + 1 < activeSection.questions.length ? (
              <button type="button" className="btn btn-primary" onClick={() => setQIdx((i) => i + 1)}>
                Next Question <ArrowRight size={16} />
              </button>
            ) : !modeSingleSection && secIdx + 1 < MOCK_EXAM_SECTIONS.length ? (
              <button type="button" className="btn btn-blue" onClick={() => { setSecIdx((s) => s + 1); setQIdx(0); setTimeLeft(MOCK_EXAM_SECTIONS[secIdx + 1].durationSec); }}>
                Next Section: {MOCK_EXAM_SECTIONS[secIdx + 1].title} <ArrowRight size={16} />
              </button>
            ) : (
              <button type="button" className="btn btn-matcha" onClick={finishExam}>
                Submit & View Analysis
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (view === 'result') {
    const sections = modeSingleSection ? [MOCK_EXAM_SECTIONS[secIdx]] : MOCK_EXAM_SECTIONS;
    const totalQ = sections.reduce((a, s) => a + s.questions.length, 0);
    const totalOk = sections.reduce((a, s) => a + s.questions.filter((q) => responses[q.id] === q.answer).length, 0);
    const pct = Math.round((totalOk / totalQ) * 100);

    return (
      <div>
        <div className="card card-soft-sakura mb-4">
          <span className="chip chip-sakura mb-2">Raw Practice Estimate (NOT Official JLPT Score)</span>
          <h1 style={{ fontSize: '1.7rem' }}>Exam Practice Summary: {totalOk} / {totalQ} ({pct}%)</h1>
          <p className="text-sm text-soft mt-1">
            Official JLPT uses scaled IRT scoring — treat this percentage strictly as a self-study progress guide!
          </p>
          <div className="btn-group mt-3">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setView('overview')}><RotateCcw size={14} /> Back to Exam Centre</button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate('dashboard')}>View Dashboard</button>
          </div>
        </div>

        {sections.map((sec) => (
          <div key={sec.id} className="card mb-4">
            <h2 className="card-title mb-3">{sec.title}</h2>
            <div className="flex flex-col gap-3">
              {sec.questions.map((q) => {
                const chosen = responses[q.id];
                const ok = chosen === q.answer;
                return (
                  <div key={q.id} style={{ padding: 12, borderRadius: 14, background: ok ? 'var(--matcha-soft)' : 'var(--danger-soft)' }}>
                    <div className="flex items-center gap-2 font-bold">
                      {ok ? <CheckCircle2 size={17} color="var(--matcha-deep)" /> : <XCircle size={17} color="var(--danger)" />}
                      <span className="jp">{q.prompt}</span>
                    </div>
                    <div className="text-sm mt-1">
                      Correct: <strong className="jp">{q.options[q.answer]}</strong>
                      {!ok && <span> · You chose: <span className="jp">{chosen !== undefined ? q.options[chosen] : 'Skipped'}</span></span>}
                    </div>
                    <div className="text-xs text-soft mt-1">{q.exp}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">JLPT N5 Exam Centre <span className="jp-sub">しけん</span></h1>
          <p className="page-subtitle">
            Understand the official JLPT N5 test structure and practice with original, timed mock sections covering Vocabulary, Grammar/Reading, and Listening.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => startExam(null)}>
          <GraduationCap size={18} /> Start Full Practice Mock
        </button>
      </div>

      <div className="notice notice-warn mb-4">
        <span><strong>Important Accuracy Notice:</strong> Timing references follow the public official JLPT N5 structure (20m + 40m + 30m). All questions here are 100% original practice items — NOT copied past papers — and results are raw practice percentages, not scaled official JLPT scores.</span>
      </div>

      <MascotCallout mascot="sensei">
        Try one calm section mini-mock first before attempting the full 3-section exam. Always review the explanation for every missed question!
      </MascotCallout>

      <div className="grid-3 mb-4">
        {JLPT_OFFICIAL_STRUCTURE.map((sec, idx) => (
          <div key={sec.id} className={`card card-soft-${sec.color}`} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="chip chip-neutral" style={{ width: 'fit-content' }}>Official Ref: {sec.officialTime}</span>
            <h2 style={{ fontSize: '1.08rem' }}>{sec.title}</h2>
            <ul style={{ margin: 0, paddingLeft: 18, flex: 1 }} className="text-xs text-soft">
              {sec.parts.map((p) => <li key={p} style={{ marginBottom: 4 }}>{p}</li>)}
            </ul>
            <button type="button" className="btn btn-secondary btn-sm w-full" onClick={() => startExam(idx)}>
              Take {MOCK_EXAM_SECTIONS[idx].questions.length}-Q Mini Mock
            </button>
          </div>
        ))}
      </div>

      {state.mockHistory.length > 0 && (
        <div className="card">
          <h2 className="card-title mb-3">Your Practice Mock History</h2>
          <div className="flex flex-col gap-2">
            {state.mockHistory.map((m) => (
              <div key={m.id} className="flex items-center justify-between gap-2" style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--bg-subtle)' }}>
                <div>
                  <div className="font-bold text-sm">{m.title}</div>
                  <div className="text-xs text-muted">{new Date(m.date).toLocaleDateString()}</div>
                </div>
                <span className={`chip ${m.accuracy >= 70 ? 'chip-matcha' : 'chip-butter'}`}>
                  {m.totalScore}/{m.maxScore} ({m.accuracy}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
