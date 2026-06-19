'use client';

import { use } from 'react';
import { useApp } from '@/context/AppContext';
import { Topbar } from '@/components/shell/Topbar/Topbar';
import { Chip } from '@/components/ui/Chip/Chip';
import { Button } from '@/components/ui/Button/Button';
import { IcoClock, IcoActivity } from '@/components/ui/Icons/Icons';

const mockProblems = [
  { id: 'ap1', title: 'Longest Substring Without Repeating Characters', cluster: 'DSA', difficulty: 'Medium', est: '25 min', accuracy: 0.6, tags: ['Sliding Window', 'Hash Map'] },
  { id: 'ap2', title: 'ACID Properties in DBMS', cluster: 'DBMS', difficulty: 'Easy', est: '10 min', accuracy: 0.45, tags: ['Transactions'] },
  { id: 'ap3', title: 'Process Scheduling — SJF', cluster: 'OS', difficulty: 'Medium', est: '20 min', accuracy: 0.7, tags: ['Scheduling'] },
  { id: 'ap4', title: 'Design a Rate Limiter', cluster: 'System Design', difficulty: 'Hard', est: '40 min', accuracy: 0.3, tags: ['Distributed Systems'] },
  { id: 'ap5', title: 'TCP vs UDP', cluster: 'Networking', difficulty: 'Easy', est: '8 min', accuracy: 0.8, tags: ['Protocols'] },
];

function Sparkline({ accuracy }: { accuracy: number }) {
  const points = [0.4, 0.5, accuracy - 0.1, accuracy + 0.05, accuracy].map(v => Math.max(0, Math.min(1, v)));
  const w = 60, h = 24;
  const pts = points.map((v, i) => `${(i / (points.length - 1)) * w},${h - v * h}`).join(' ');
  return (
    <svg width={w} height={h} style={{ display: 'block' }}>
      <polyline points={pts} fill="none" stroke="var(--accent)" strokeWidth="1.5" />
    </svg>
  );
}

export default function AdaptivePracticePage({ params }: { params: Promise<{ sid: string }> }) {
  const { sid } = use(params);
  const { sessions } = useApp();
  const session = sessions.find(s => s.id === sid);

  return (
    <>
      <Topbar crumbs={['Slog Overs', session?.role ?? '', 'Adaptive Practice']} />
      <div className="viewport">
        <div className="viewport-inner fade-in">
          <div className="page-h">
            <div>
              <h1>Adaptive Practice</h1>
              <p className="sub">AI-ranked problems based on your weak areas</p>
            </div>
            <div className="row gap-2">
              <IcoActivity className="icon" />
              <span className="muted" style={{ fontSize: 13 }}>5 problems queued</span>
            </div>
          </div>

          <div className="col gap-3">
            {mockProblems.map((p, i) => (
              <div key={p.id} className="card card-hover card-pad row between" style={{ gap: 16 }}>
                <div style={{ display: 'flex', gap: 12, flex: 1, alignItems: 'flex-start' }}>
                  <div style={{ width: 28, height: 28, borderRadius: 'var(--r-sm)', background: 'var(--surface-3)', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', flexShrink: 0 }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500, fontSize: 13.5, marginBottom: 6 }}>{p.title}</div>
                    <div className="row wrap gap-2">
                      <Chip variant="outline">{p.cluster}</Chip>
                      <Chip variant={p.difficulty === 'Easy' ? 'success' : p.difficulty === 'Medium' ? 'warn' : 'danger'}>{p.difficulty}</Chip>
                      <span className="muted row gap-1" style={{ fontSize: 12 }}><IcoClock className="icon" />{p.est}</span>
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div className="label" style={{ marginBottom: 4 }}>Accuracy</div>
                  <Sparkline accuracy={p.accuracy} />
                  <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{Math.round(p.accuracy * 100)}%</div>
                </div>
                <Button variant="accent" size="sm">Start</Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
