import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Clock, ArrowRight } from 'lucide-react';
import AudioButton from './AudioButton';
import { useApp } from '../context/AppContext';

export default function QuizEngine({
  title,
  questions,
  module,
  timedSeconds = 0,
  onAnswer,
  onComplete,
  onExit,
}) {
  const { state, recordQuizResult } = useApp();
  const delayedFeedback = state.settings.learningMode === 'quiz';
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]); // { qIndex, choice, correct }
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timedSeconds);

  const answersRef = useRef([]);
  const finishedRef = useRef(false);
  const selectedRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);
  useEffect(() => {
    selectedRef.current = selected;
  }, [selected]);
  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  const finishQuiz = useCallback((finalAnswers) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFinished(true);
    const list = Array.isArray(finalAnswers) ? finalAnswers : answersRef.current;
    const score = list.filter((a) => a.correct).length;
    const weakItems = list
      .filter((a) => !a.correct)
      .map((a) => {
        const q = questions[a.qIndex];
        if (!q) return null;
        return {
          key: q.weakKey || `${module}:${q.prompt.slice(0, 28)}`,
          label: q.weakLabel || q.prompt.slice(0, 38),
          module,
          prompt: q.prompt,
          yourAnswer: q.options[a.choice] || 'Skipped',
          correctAnswer: q.options[q.answer] || '',
          exp: q.exp || '',
        };
      })
      .filter(Boolean);
    recordQuizResult({ module, label: title, score, total: questions.length, weakItems });
    onComplete?.({ score, total: questions.length, answers: list });
  }, [questions, module, title, recordQuizResult, onComplete]);

  useEffect(() => {
    if (!timedSeconds || finished) return undefined;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          let snapshot = answersRef.current;
          if (delayedFeedback && selectedRef.current !== null && !snapshot.some((a) => a.qIndex === indexRef.current)) {
            const q = questions[indexRef.current];
            snapshot = [
              ...snapshot,
              { qIndex: indexRef.current, choice: selectedRef.current, correct: selectedRef.current === q?.answer },
            ];
            setAnswers(snapshot);
          }
          queueMicrotask(() => finishQuiz(snapshot));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [timedSeconds, finished, delayedFeedback, questions, finishQuiz]);

  const current = questions[index];
  const answeredCurrent = selected !== null;

  const choose = (optIdx) => {
    if (answeredCurrent && !delayedFeedback) return;
    setSelected(optIdx);
    const isCorrect = optIdx === current.answer;
    onAnswer?.(current, isCorrect);

    if (!delayedFeedback) {
      setAnswers((prev) => [...prev, { qIndex: index, choice: optIdx, correct: isCorrect }]);
    }
  };

  const next = () => {
    let nextAnswers = answers;
    if (delayedFeedback && selected !== null) {
      const isCorrect = selected === current.answer;
      nextAnswers = [...answers, { qIndex: index, choice: selected, correct: isCorrect }];
      setAnswers(nextAnswers);
    }
    if (index + 1 >= questions.length) {
      finishQuiz(nextAnswers);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    finishedRef.current = false;
    answersRef.current = [];
    selectedRef.current = null;
    indexRef.current = 0;
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
    setTimeLeft(timedSeconds);
  };

  if (!questions || questions.length === 0) {
    return <div className="card">No quiz questions available for this selection yet.</div>;
  }

  if (finished) {
    const score = answers.filter((a) => a.correct).length;
    const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
    const encouragement =
      pct >= 90 ? 'Wonderful job! You are really getting confident!' :
      pct >= 70 ? 'Nice progress! Keep practicing calmly.' :
      'Every mistake helps your memory grow stronger — try again anytime!';
    return (
      <div className="card">
        <div className="flex items-center justify-between gap-3" style={{ flexWrap: 'wrap' }}>
          <div>
            <span className="chip chip-sakura mb-2">Practice Result (Raw Score)</span>
            <h2 style={{ fontSize: '1.6rem' }}>{title} — Complete!</h2>
            <p className="text-soft mt-2">
              You answered <strong>{score}</strong> out of <strong>{questions.length}</strong> correctly ({pct}%). {encouragement}
            </p>
          </div>
          <div style={{ textAlign: 'center', padding: '14px 22px', borderRadius: 20, background: pct >= 70 ? 'var(--matcha-soft)' : 'var(--butter-soft)' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: pct >= 70 ? 'var(--matcha-deep)' : 'var(--butter-deep)' }}>{pct}%</div>
            <div className="text-xs font-bold text-soft">Accuracy</div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {questions.map((q, qi) => {
            const a = answers.find((x) => x.qIndex === qi);
            const ok = a?.correct;
            return (
              <div key={qi} className="card" style={{ padding: 14, boxShadow: 'none', background: ok ? 'var(--matcha-soft)' : 'var(--danger-soft)' }}>
                <div className="flex items-center gap-2 font-bold">
                  {ok ? <CheckCircle2 size={18} color="var(--matcha-deep)" /> : <XCircle size={18} color="var(--danger)" />}
                  <span className="jp">{q.prompt}</span>
                </div>
                <div className="text-sm mt-2">
                  Correct answer: <strong className="jp">{q.options[q.answer]}</strong>
                  {!ok && a ? <span> · Your choice: <span className="jp">{q.options[a.choice]}</span></span> : !ok ? <span> · Unanswered</span> : null}
                </div>
                {q.exp && <div className="text-sm text-soft mt-2">{q.exp}</div>}
              </div>
            );
          })}
        </div>

        <div className="btn-group mt-4">
          <button type="button" className="btn btn-primary" onClick={restart}><RotateCcw size={16} /> Try Again</button>
          {onExit && <button type="button" className="btn btn-secondary" onClick={onExit}>Back</button>}
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between gap-2 mb-3" style={{ flexWrap: 'wrap' }}>
        <div className="flex items-center gap-2" style={{ flexWrap: 'wrap' }}>
          <span className="chip chip-sakura">{title}</span>
          <span className="text-sm font-bold text-muted">Question {index + 1} / {questions.length}</span>
        </div>
        <div className="flex items-center gap-2">
          {timedSeconds > 0 && (
            <span className="stat-pill streak" aria-label={`Time left: ${timeLeft} seconds`}>
              <Clock size={14} /> {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
            </span>
          )}
          {onExit && <button type="button" className="btn btn-secondary btn-sm" onClick={onExit}>Exit</button>}
        </div>
      </div>

      <div className="progress-track mb-4">
        <div className="progress-fill" style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>

      <div style={{ textAlign: 'center', padding: '12px 0' }}>
        {current.bigDisplay && (
          <div className="jp-xl mb-2">{current.bigDisplay}</div>
        )}
        <div className="jp" style={{ fontSize: '1.25rem', fontWeight: 700, whiteSpace: 'pre-line' }}>
          {current.prompt}
        </div>
        {current.audioText && (
          <div className="mt-3 flex items-center gap-2" style={{ justifyContent: 'center' }}>
            <AudioButton text={current.audioText} label="Play Audio" />
            <AudioButton text={current.audioText} slow />
          </div>
        )}
      </div>

      <div className="quiz-options">
        {current.options.map((opt, oi) => {
          let cls = 'quiz-option';
          if (selected !== null) {
            if (delayedFeedback) {
              if (oi === selected) cls += ' selected';
            } else if (oi === current.answer) cls += ' correct';
            else if (oi === selected) cls += ' incorrect';
          }
          return (
            <button
              key={oi}
              type="button"
              className={cls}
              onClick={() => choose(oi)}
              disabled={!delayedFeedback && answeredCurrent}
            >
              <span className="chip chip-neutral" style={{ flexShrink: 0 }}>{String.fromCharCode(65 + oi)}</span>
              <span className="jp">{opt}</span>
            </button>
          );
        })}
      </div>

      {!delayedFeedback && answeredCurrent && (
        <div className={`notice mt-4 ${selected === current.answer ? 'notice-success' : 'notice-sakura'}`} role="status">
          {selected === current.answer ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
          <div>
            <strong>{selected === current.answer ? 'Nice job! That is correct!' : `Good try! Correct answer: ${current.options[current.answer]}`}</strong>
            {current.exp && <div className="mt-1">{current.exp}</div>}
          </div>
        </div>
      )}

      {answeredCurrent && (
        <div className="mt-4 flex" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-primary" onClick={next}>
            {index + 1 >= questions.length ? 'See Results' : 'Next Question'} <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
