'use client';

import { use, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Topbar } from '@/components/shell/Topbar/Topbar';
import { Tabs } from '@/components/ui/Tabs/Tabs';
import { Chip } from '@/components/ui/Chip/Chip';
import { Button } from '@/components/ui/Button/Button';
import { IcoMic, IcoCode, IcoCheck } from '@/components/ui/Icons/Icons';

const tabs = [
  { id: 'technical', label: 'Technical' },
  { id: 'behavioural', label: 'Behavioural' },
];

const technicalPrompts = [
  { id: 'tp1', topic: 'System Design', q: 'Design a URL shortener. Cover capacity estimation, DB schema, and API design.', est: '45 min' },
  { id: 'tp2', topic: 'DSA', q: 'Implement LRU Cache with O(1) get and put operations.', est: '25 min' },
  { id: 'tp3', topic: 'Database', q: 'Explain the difference between SQL and NoSQL. When would you use each?', est: '15 min' },
];

const behaviouralPrompts = [
  { id: 'bp1', topic: 'Conflict', q: 'Tell me about a time you disagreed with a teammate. How did you resolve it?', est: '10 min' },
  { id: 'bp2', topic: 'Leadership', q: 'Describe a project where you had to take ownership without explicit authority.', est: '12 min' },
  { id: 'bp3', topic: 'Failure', q: 'What is the biggest professional mistake you made? What did you learn?', est: '10 min' },
];

export default function InterviewPrepPage({ params }: { params: Promise<{ sid: string }> }) {
  const { sid } = use(params);
  const { sessions, updateSession, showToast } = useApp();
  const [activeTab, setActiveTab] = useState('technical');
  const [started, setStarted] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);

  const session = sessions.find(s => s.id === sid);

  function markDone(id: string) {
    setDone(prev => [...prev, id]);
    const isT = technicalPrompts.some(p => p.id === id);
    if (session) {
      updateSession(sid, {
        interviewPrep: {
          technical: session.interviewPrep.technical + (isT ? 1 : 0),
          behavioural: session.interviewPrep.behavioural + (isT ? 0 : 1),
        },
      });
    }
    showToast('Session recorded!');
    setStarted(null);
  }

  const prompts = activeTab === 'technical' ? technicalPrompts : behaviouralPrompts;

  if (started) {
    const prompt = [...technicalPrompts, ...behaviouralPrompts].find(p => p.id === started)!;
    return (
      <>
        <Topbar crumbs={['Slog Overs', session?.role ?? '', 'Interview Prep', 'Session']} />
        <div className="viewport">
          <div className="viewport-inner">
            {/* Simulated WinSpeak embed */}
            <div style={{ maxWidth: 720, margin: '0 auto' }}>
              <div className="card" style={{ background: 'var(--ink-1)', borderRadius: 'var(--r-xl)', overflow: 'hidden', marginBottom: 20 }}>
                <div style={{ padding: '32px 32px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="row gap-2" style={{ marginBottom: 16 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff5f57' }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#febc2e' }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#28c840' }} />
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, fontFamily: 'var(--font-mono)', marginLeft: 8 }}>WinSpeak · Interview Prep</span>
                  </div>
                </div>
                <div style={{ padding: '32px' }}>
                  <Chip variant="outline" style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.6)' } as React.CSSProperties}>{prompt.topic}</Chip>
                  <p style={{ color: '#fff', fontSize: 16, fontWeight: 500, lineHeight: 1.6, margin: '16px 0 32px' }}>{prompt.q}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'grid', placeItems: 'center' }}>
                      <IcoMic className="icon" style={{ color: '#fff' } as React.CSSProperties} />
                    </div>
                    <div>
                      <div style={{ color: '#fff', fontSize: 13, fontWeight: 500 }}>Recording…</div>
                      <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>Speak your answer clearly</div>
                    </div>
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
                      {[1,2,3,4,5,6,7,8].map(i => (
                        <div key={i} style={{ width: 3, background: `rgba(255,255,255,${0.2 + Math.random() * 0.6})`, borderRadius: 2, height: `${12 + Math.random() * 20}px` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="row gap-2" style={{ justifyContent: 'flex-end' }}>
                <Button variant="ghost" onClick={() => setStarted(null)}>Cancel</Button>
                <Button variant="accent" onClick={() => markDone(started)}>
                  <IcoCheck className="icon" /> Mark as done
                </Button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Topbar crumbs={['Slog Overs', session?.role ?? '', 'Interview Prep']} />
      <div className="viewport">
        <div className="viewport-inner fade-in">
          <div className="page-h">
            <div>
              <h1>Interview Prep</h1>
              <p className="sub">Practice with AI-guided prompts</p>
            </div>
            <div className="row gap-3">
              <div style={{ textAlign: 'center' }}>
                <div className="label">Technical</div>
                <div style={{ fontWeight: 700 }}>{session?.interviewPrep.technical} done</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div className="label">Behavioural</div>
                <div style={{ fontWeight: 700 }}>{session?.interviewPrep.behavioural} done</div>
              </div>
            </div>
          </div>

          <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

          <div style={{ marginTop: 20 }} className="col gap-3">
            {prompts.map(p => (
              <div key={p.id} className={`card card-pad row between ${done.includes(p.id) ? '' : 'card-hover'}`} style={{ opacity: done.includes(p.id) ? 0.5 : 1, gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <div className="row gap-2" style={{ marginBottom: 8 }}>
                    <Chip variant="outline">{p.topic}</Chip>
                    <span className="muted" style={{ fontSize: 12 }}>~{p.est}</span>
                    {done.includes(p.id) && <Chip variant="success">Done</Chip>}
                  </div>
                  <p style={{ fontSize: 13.5, lineHeight: 1.6 }}>{p.q}</p>
                </div>
                {!done.includes(p.id) && (
                  <Button variant="accent" size="sm" onClick={() => setStarted(p.id)}>
                    <IcoMic className="icon" /> Start
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
