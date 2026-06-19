'use client';

import { useState } from 'react';
import { QuizQuestion } from '@/lib/types';
import { Button } from '@/components/ui/Button/Button';
import { Chip } from '@/components/ui/Chip/Chip';
import { useApp } from '@/context/AppContext';

interface Props {
  clusterId: string;
  questions: QuizQuestion[];
}

export function DiagnosticQuiz({ clusterId, questions }: Props) {
  const { quizDone, markQuizDone, showToast } = useApp();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(quizDone[clusterId] ?? false);
  const [score, setScore] = useState(0);

  if (submitted) {
    return (
      <div className="card card-pad" style={{ textAlign: 'center', padding: '40px 20px' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
        <div className="h-3" style={{ marginBottom: 8 }}>Quiz Complete</div>
        <p className="muted" style={{ fontSize: 13 }}>
          You scored <strong>{score}/{questions.length}</strong>. Focus topics have been updated.
        </p>
        <Button variant="ghost" size="sm" style={{ marginTop: 16 } as React.CSSProperties} onClick={() => { setSubmitted(false); setCurrent(0); setAnswers({}); }}>
          Retake quiz
        </Button>
      </div>
    );
  }

  const q = questions[current];
  if (!q) return null;

  function selectAnswer(idx: number) {
    setAnswers(prev => ({ ...prev, [q.id]: idx }));
  }

  function next() {
    if (current < questions.length - 1) {
      setCurrent(c => c + 1);
    } else {
      const sc = questions.filter(q => answers[q.id] === q.answer).length;
      setScore(sc);
      setSubmitted(true);
      markQuizDone(clusterId);
      showToast(`Quiz done! ${sc}/${questions.length} correct`);
    }
  }

  const selected = answers[q.id];
  const progress = (current / questions.length);

  return (
    <div>
      <div className="row between" style={{ marginBottom: 16 }}>
        <Chip variant="outline">Q{current + 1} of {questions.length}</Chip>
        <div style={{ flex: 1, margin: '0 16px' }}>
          <div className="progress"><span style={{ width: `${Math.round(progress * 100)}%`, display: 'block', height: '100%', background: 'var(--accent)', borderRadius: 'var(--r-pill)', transition: 'width .4s' }} /></div>
        </div>
      </div>

      <div className="card card-pad" style={{ marginBottom: 16 }}>
        <p style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.6, marginBottom: 20 }}>{q.q}</p>
        <div className="col gap-2">
          {q.choices.map((c, i) => (
            <button
              key={i}
              onClick={() => selectAnswer(i)}
              className="btn"
              style={{
                justifyContent: 'flex-start',
                textAlign: 'left',
                background: selected === i ? 'var(--ink-1)' : 'var(--surface)',
                color: selected === i ? '#fff' : 'var(--ink-1)',
                borderColor: selected === i ? 'var(--ink-1)' : 'var(--line-2)',
              }}
            >
              <span style={{ width: 22, height: 22, borderRadius: '50%', border: `2px solid ${selected === i ? '#ffffff60' : 'var(--line-2)'}`, display: 'grid', placeItems: 'center', fontSize: 11, flexShrink: 0, fontFamily: 'var(--font-mono)' }}>
                {String.fromCharCode(65 + i)}
              </span>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="accent" onClick={next} disabled={selected === undefined}>
          {current < questions.length - 1 ? 'Next →' : 'Submit'}
        </Button>
      </div>
    </div>
  );
}
