'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Topbar } from '@/components/shell/Topbar/Topbar';
import { Tabs } from '@/components/ui/Tabs/Tabs';
import { Progress } from '@/components/ui/Progress/Progress';
import { Chip } from '@/components/ui/Chip/Chip';
import { DiagnosticQuiz } from '@/components/slog-overs/DiagnosticQuiz/DiagnosticQuiz';
import { SkillTree } from '@/components/slog-overs/SkillTree/SkillTree';
import { CLUSTER_DSA } from '@/data/mockData';
import { quizData } from '@/data/quizData';
import { clusterLabel, pct } from '@/lib/utils';

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'skill-tree', label: 'Skill Tree' },
  { id: 'diagnostic', label: 'Diagnostic' },
  { id: 'topics', label: 'Topics' },
];

// Only DSA has full data; others use stub
const genericCluster = { name: '', topics: [], edges: [] };

export default function ClusterPage({ params }: { params: Promise<{ sid: string; cluster: string }> }) {
  const { sid, cluster: clusterId } = use(params);
  const { sessions } = useApp();
  const [activeTab, setActiveTab] = useState('overview');

  const session = sessions.find(s => s.id === sid);
  if (!session) return <div className="viewport"><div className="viewport-inner"><div className="card card-pad muted">Session not found.</div></div></div>;

  const clusterData = clusterId === 'dsa' ? CLUSTER_DSA : { ...genericCluster, name: clusterLabel(clusterId) };
  const clusterProgress = session.foundation[clusterId as keyof typeof session.foundation];
  const quizQuestions = quizData[clusterId] ?? [];

  const doneTopics = clusterData.topics.filter(t => t.status === 'done').length;
  const focusTopics = clusterData.topics.filter(t => t.status === 'focus').length;

  return (
    <>
      <Topbar crumbs={['Slog Overs', session.role, 'Foundation', clusterLabel(clusterId)]} />
      <div className="viewport">
        <div className="viewport-inner fade-in">
          <div className="page-h">
            <div>
              <h1>{clusterLabel(clusterId)}</h1>
              <p className="sub">{session.role} · {session.company || 'Generic plan'}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 700, fontSize: 28, marginBottom: 4 }}>{pct(clusterProgress.progress)}%</div>
              <Progress value={clusterProgress.progress} tone="accent" thick />
              <div className="muted" style={{ fontSize: 11.5, marginTop: 4 }}>Last active: {clusterProgress.lastActive}</div>
            </div>
          </div>

          <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

          <div style={{ marginTop: 24 }}>
            {activeTab === 'overview' && (
              <div className="col gap-4">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                  <div className="card card-pad">
                    <div className="label" style={{ marginBottom: 4 }}>Topics done</div>
                    <div style={{ fontWeight: 700, fontSize: 22 }}>{doneTopics}/{clusterData.topics.length}</div>
                  </div>
                  <div className="card card-pad">
                    <div className="label" style={{ marginBottom: 4 }}>Focus topics</div>
                    <div style={{ fontWeight: 700, fontSize: 22 }}>{focusTopics}</div>
                  </div>
                  <div className="card card-pad">
                    <div className="label" style={{ marginBottom: 4 }}>Quiz taken</div>
                    <div style={{ fontWeight: 700, fontSize: 22 }}>{quizQuestions.length > 0 ? (session.foundation[clusterId as keyof typeof session.foundation].progress > 0 ? 'Yes' : 'No') : 'N/A'}</div>
                  </div>
                </div>
                <div className="card card-pad">
                  <div className="label" style={{ marginBottom: 10 }}>Progress over time</div>
                  <Progress value={clusterProgress.progress} tone="accent" thick />
                  <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>Last active: {clusterProgress.lastActive}</p>
                </div>
              </div>
            )}

            {activeTab === 'skill-tree' && (
              clusterData.topics.length > 0
                ? <SkillTree clusterData={clusterData} sid={sid} clusterId={clusterId} />
                : <div className="card card-pad muted" style={{ fontSize: 13 }}>Skill tree for {clusterLabel(clusterId)} coming soon.</div>
            )}

            {activeTab === 'diagnostic' && (
              quizQuestions.length > 0
                ? <DiagnosticQuiz clusterId={clusterId} questions={quizQuestions} />
                : <div className="card card-pad muted" style={{ fontSize: 13 }}>Diagnostic quiz for {clusterLabel(clusterId)} coming soon.</div>
            )}

            {activeTab === 'topics' && (
              clusterData.topics.length > 0 ? (
                <div className="col gap-2">
                  {clusterData.topics.map(t => (
                    <Link key={t.id} href={`/slog-overs/${sid}/topic/${clusterId}/${t.id}`} style={{ textDecoration: 'none' }}>
                      <div className="card card-hover" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: t.status === 'done' ? 'var(--success)' : t.status === 'focus' ? 'var(--accent)' : t.status === 'in-progress' ? 'var(--powerplay)' : 'var(--line-2)', flexShrink: 0 }} />
                        <span style={{ fontSize: 13.5, fontWeight: 500, flex: 1 }}>{t.name}</span>
                        {t.status === 'focus' && <Chip variant="accent">Focus ★</Chip>}
                        {t.status === 'done' && <Chip variant="success">Done</Chip>}
                        {t.status === 'in-progress' && <Chip variant="power">In progress</Chip>}
                        {t.selfMarked && <span className="muted" style={{ fontSize: 11 }}>Self-marked</span>}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="card card-pad muted">Topics for {clusterLabel(clusterId)} coming soon.</div>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
}
