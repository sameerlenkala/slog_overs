'use client';

import { use, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Topbar } from '@/components/shell/Topbar/Topbar';
import { Chip } from '@/components/ui/Chip/Chip';
import { Button } from '@/components/ui/Button/Button';
import { IcoVideo, IcoMic, IcoCode, IcoClock, IcoCheck, IcoStar, IcoAward } from '@/components/ui/Icons/Icons';

type MockView = 'setup' | 'in-progress' | 'debrief';

const roundOptions = ['OA', 'Technical', 'Behavioural', 'System Design', 'HR'];
const durationOptions = ['15 min', '30 min', '45 min', '60 min'];
const difficultyOptions = ['Easy', 'Medium', 'Hard'];

const mockQuestions = [
  'Walk me through your experience with distributed systems.',
  'How would you design a real-time notification system?',
  'Tell me about a time you had to make a decision with incomplete information.',
];

const debriefScores = [
  { label: 'Communication', score: 4 },
  { label: 'Technical Depth', score: 3 },
  { label: 'Problem Solving', score: 4 },
  { label: 'Culture Fit', score: 5 },
];

export default function MockInterviewPage({ params }: { params: Promise<{ sid: string }> }) {
  const { sid } = use(params);
  const { sessions, showToast } = useApp();
  const session = sessions.find(s => s.id === sid);

  const [view, setView] = useState<MockView>('setup');
  const [selectedRound, setSelectedRound] = useState('Technical');
  const [selectedDuration, setSelectedDuration] = useState('30 min');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Medium');
  const [currentQ, setCurrentQ] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  function startMock() {
    setView('in-progress');
    setCurrentQ(0);
    setElapsed(0);
  }

  function nextQuestion() {
    if (currentQ < mockQuestions.length - 1) {
      setCurrentQ(q => q + 1);
    } else {
      setView('debrief');
      showToast('Mock interview complete!');
    }
  }

  function endMock() {
    setView('debrief');
    showToast('Mock interview ended');
  }

  const avgScore = debriefScores.reduce((s, d) => s + d.score, 0) / debriefScores.length;

  if (view === 'in-progress') {
    return (
      <>
        <Topbar crumbs={['Slog Overs', session?.role ?? '', 'Mock Interview', 'Live']} />
        <div className="viewport">
          <div className="viewport-inner">
            <div style={{ maxWidth: 720, margin: '0 auto' }}>
              {/* Video area */}
              <div className="card" style={{ background: '#0d0d0d', borderRadius: 'var(--r-xl)', overflow: 'hidden', marginBottom: 16 }}>
                <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div className="row gap-2">
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff5f57' }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#febc2e' }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#28c840' }} />
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, fontFamily: 'var(--font-mono)', marginLeft: 8 }}>WinSpeak · Mock Interview</span>
                  </div>
                  <div className="row gap-2">
                    <Chip variant="danger" style={{ fontSize: 11 } as React.CSSProperties}>● LIVE</Chip>
                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, fontFamily: 'var(--font-mono)' }}>{selectedRound} · {selectedDifficulty}</span>
                  </div>
                </div>

                {/* Simulated video panels */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px', gap: 12, padding: 16 }}>
                  <div style={{ background: '#1a1a2e', borderRadius: 'var(--r-lg)', aspectRatio: '16/9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--accent)', display: 'grid', placeItems: 'center', fontSize: 18, fontWeight: 700, color: '#fff' }}>AI</div>
                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>Interviewer</span>
                  </div>
                  <div style={{ background: '#1a1a1a', borderRadius: 'var(--r-lg)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#48aabe', display: 'grid', placeItems: 'center', fontSize: 14, fontWeight: 700, color: '#fff' }}>
                      {session?.role?.[0] ?? 'U'}
                    </div>
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>You</span>
                  </div>
                </div>

                {/* Current question */}
                <div style={{ padding: '0 16px 16px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 'var(--r-lg)', padding: '16px 20px' }}>
                    <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, fontFamily: 'var(--font-mono)', marginBottom: 8 }}>
                      Question {currentQ + 1} of {mockQuestions.length}
                    </div>
                    <p style={{ color: '#fff', fontSize: 15, fontWeight: 500, lineHeight: 1.6, margin: 0 }}>
                      {mockQuestions[currentQ]}
                    </p>
                  </div>
                </div>

                {/* Controls */}
                <div style={{ padding: '12px 16px 16px', display: 'flex', gap: 8, justifyContent: 'space-between' }}>
                  <div className="row gap-2">
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
                      <IcoMic className="icon" style={{ color: '#fff', width: 16, height: 16 } as React.CSSProperties} />
                    </div>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
                      <IcoVideo className="icon" style={{ color: '#fff', width: 16, height: 16 } as React.CSSProperties} />
                    </div>
                  </div>
                  <div className="row gap-2">
                    <Button variant="ghost" onClick={endMock} style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.7)' } as React.CSSProperties}>
                      End
                    </Button>
                    <Button variant="accent" onClick={nextQuestion}>
                      {currentQ < mockQuestions.length - 1 ? 'Next Question →' : 'Finish →'}
                    </Button>
                  </div>
                </div>
              </div>

              <div style={{ color: 'var(--ink-4)', fontSize: 12, textAlign: 'center' }}>
                <IcoClock className="icon" style={{ display: 'inline', marginRight: 4 } as React.CSSProperties} />
                Simulated mock interview · {selectedDuration}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (view === 'debrief') {
    return (
      <>
        <Topbar crumbs={['Slog Overs', session?.role ?? '', 'Mock Interview', 'Debrief']} />
        <div className="viewport">
          <div className="viewport-inner fade-in">
            <div style={{ maxWidth: 640, margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--accent-tint)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' }}>
                  <IcoAward className="icon" style={{ color: 'var(--accent)', width: 28, height: 28 } as React.CSSProperties} />
                </div>
                <h1>Mock Complete</h1>
                <p className="sub">Overall score: {avgScore.toFixed(1)} / 5.0</p>
              </div>

              <div className="col gap-3">
                {debriefScores.map(d => (
                  <div key={d.label} className="card card-pad row between" style={{ gap: 16 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 500 }}>{d.label}</span>
                    <div className="row gap-2">
                      {[1,2,3,4,5].map(n => (
                        <IcoStar key={n} className="icon" style={{ color: n <= d.score ? 'var(--acceleration)' : 'var(--line-2)', width: 16, height: 16 } as React.CSSProperties} />
                      ))}
                      <span style={{ fontSize: 13, fontWeight: 600, marginLeft: 4 }}>{d.score}/5</span>
                    </div>
                  </div>
                ))}

                <div className="card card-pad" style={{ background: 'var(--accent-tint)' }}>
                  <div className="h-3" style={{ marginBottom: 8 }}>AI Feedback</div>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: 'var(--ink-2)', margin: 0 }}>
                    Strong communication and problem-solving approach. Work on deepening technical explanations —
                    provide concrete examples with metrics. Your system design answer covered breadth well;
                    next time, spend more time on trade-offs.
                  </p>
                </div>

                <div className="row gap-2" style={{ justifyContent: 'flex-end' }}>
                  <Button variant="ghost" onClick={() => setView('setup')}>Try Again</Button>
                  <Button variant="accent" onClick={() => { setView('setup'); showToast('Results saved!'); }}>
                    <IcoCheck className="icon" /> Done
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Setup view
  return (
    <>
      <Topbar crumbs={['Slog Overs', session?.role ?? '', 'Mock Interview']} />
      <div className="viewport">
        <div className="viewport-inner fade-in">
          <div className="page-h">
            <div>
              <h1>Mock Interview</h1>
              <p className="sub">AI-powered practice with real-time feedback</p>
            </div>
            <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--accent-tint)', display: 'grid', placeItems: 'center' }}>
              <IcoVideo className="icon" style={{ color: 'var(--accent)', width: 22, height: 22 } as React.CSSProperties} />
            </div>
          </div>

          <div className="col gap-4">
            <div className="card card-pad">
              <div className="label" style={{ marginBottom: 12 }}>Round Type</div>
              <div className="row wrap gap-2">
                {roundOptions.map(r => (
                  <button
                    key={r}
                    className={`chip ${selectedRound === r ? 'chip-accent' : 'chip-outline'}`}
                    onClick={() => setSelectedRound(r)}
                    style={{ cursor: 'pointer', border: 'none' }}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="card card-pad">
              <div className="label" style={{ marginBottom: 12 }}>Duration</div>
              <div className="row wrap gap-2">
                {durationOptions.map(d => (
                  <button
                    key={d}
                    className={`chip ${selectedDuration === d ? 'chip-accent' : 'chip-outline'}`}
                    onClick={() => setSelectedDuration(d)}
                    style={{ cursor: 'pointer', border: 'none' }}
                  >
                    <IcoClock className="icon" style={{ width: 12, height: 12 } as React.CSSProperties} /> {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="card card-pad">
              <div className="label" style={{ marginBottom: 12 }}>Difficulty</div>
              <div className="row gap-2">
                {difficultyOptions.map(d => (
                  <button
                    key={d}
                    className={`chip ${selectedDifficulty === d ? (d === 'Easy' ? 'chip-success' : d === 'Medium' ? 'chip-warn' : 'chip-danger') : 'chip-outline'}`}
                    onClick={() => setSelectedDifficulty(d)}
                    style={{ cursor: 'pointer', border: 'none' }}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="card card-pad" style={{ background: 'var(--surface-2)' }}>
              <div className="kvgrid">
                <span className="label">Round</span><span>{selectedRound}</span>
                <span className="label">Duration</span><span>{selectedDuration}</span>
                <span className="label">Difficulty</span><span>{selectedDifficulty}</span>
                <span className="label">Questions</span><span>{mockQuestions.length}</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="accent" onClick={startMock}>
                <IcoVideo className="icon" /> Start Mock Interview
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
