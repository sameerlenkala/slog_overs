'use client';

import { use, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Topbar } from '@/components/shell/Topbar/Topbar';
import { Tabs } from '@/components/ui/Tabs/Tabs';
import { Chip } from '@/components/ui/Chip/Chip';
import { Button } from '@/components/ui/Button/Button';
import { CLUSTER_DSA } from '@/data/mockData';
import { clusterLabel } from '@/lib/utils';

const topicTabs = [
  { id: 'summary', label: 'Summary' },
  { id: 'links', label: 'Resources' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'practice', label: 'Practice' },
];

const mockLinks = [
  { title: 'NeetCode - Two Pointers', url: '#', type: 'Video' },
  { title: 'LeetCode - Two Sum', url: '#', type: 'Problem' },
  { title: 'Striver SDE Sheet', url: '#', type: 'Article' },
];

const mockFlashcards = [
  { q: 'When to use two pointers?', a: 'When you need O(n) time on a sorted array or linked list to find pairs or subarrays.' },
  { q: 'What is the sliding window pattern?', a: 'Maintain a window over a sequence; expand/contract it to meet a constraint without redundant computation.' },
];

const mockProblems = [
  { id: 'p1', title: 'Two Sum', difficulty: 'Easy', tags: ['Hash Map'] },
  { id: 'p2', title: '3Sum', difficulty: 'Medium', tags: ['Two Pointers', 'Sorting'] },
  { id: 'p3', title: 'Container With Most Water', difficulty: 'Medium', tags: ['Two Pointers'] },
];

export default function TopicPage({ params }: { params: Promise<{ sid: string; cluster: string; topic: string }> }) {
  const { sid, cluster, topic: topicId } = use(params);
  const { sessions, showToast } = useApp();
  const [activeTab, setActiveTab] = useState('summary');
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const [selfMarked, setSelfMarked] = useState(false);

  const session = sessions.find(s => s.id === sid);
  const topicData = CLUSTER_DSA.topics.find(t => t.id === topicId);
  const topicName = topicData?.name ?? topicId;

  return (
    <>
      <Topbar crumbs={['Slog Overs', session?.role ?? '', clusterLabel(cluster), topicName]} />
      <div className="viewport">
        <div className="viewport-inner fade-in">
          <div className="page-h">
            <div>
              <h1>{topicName}</h1>
              <div className="row gap-2" style={{ marginTop: 8 }}>
                {topicData?.status === 'focus' && <Chip variant="accent">★ Focus topic</Chip>}
                {topicData?.status === 'done' && <Chip variant="success">Done</Chip>}
                {topicData?.status === 'in-progress' && <Chip variant="power">In progress</Chip>}
              </div>
            </div>
            <div className="row gap-2">
              <Button
                variant={selfMarked ? 'accent' : 'default'}
                size="sm"
                onClick={() => { setSelfMarked(v => !v); showToast(selfMarked ? 'Unmarked' : 'Marked as complete'); }}
              >
                {selfMarked ? '✓ Marked complete' : 'Mark complete'}
              </Button>
            </div>
          </div>

          <Tabs tabs={topicTabs} active={activeTab} onChange={setActiveTab} />

          <div style={{ marginTop: 24 }}>
            {activeTab === 'summary' && (
              <div className="card card-pad">
                <div className="h-3" style={{ marginBottom: 12 }}>Concept Overview</div>
                <p style={{ fontSize: 13.5, lineHeight: 1.7, marginBottom: 16 }}>
                  <strong>{topicName}</strong> is a fundamental algorithmic pattern that involves using two indices/pointers to traverse data structures.
                  It reduces time complexity from O(n²) to O(n) in many problems involving sorted arrays or specific constraints.
                </p>
                <div style={{ background: 'var(--surface-3)', borderRadius: 'var(--r-md)', padding: 16, fontFamily: 'var(--font-mono)', fontSize: 12.5, lineHeight: 1.6 }}>
                  {`def two_sum(arr, target):\n    l, r = 0, len(arr) - 1\n    while l < r:\n        s = arr[l] + arr[r]\n        if s == target: return [l, r]\n        elif s < target: l += 1\n        else: r -= 1\n    return []`}
                </div>
              </div>
            )}

            {activeTab === 'links' && (
              <div className="col gap-2">
                {mockLinks.map((l, i) => (
                  <div key={i} className="card card-hover card-pad row between">
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 13.5, marginBottom: 4 }}>{l.title}</div>
                      <Chip variant="outline">{l.type}</Chip>
                    </div>
                    <Button variant="ghost" size="sm">Open →</Button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'flashcards' && (
              <div className="col gap-4">
                {mockFlashcards.map((fc, i) => (
                  <div
                    key={i}
                    className="card card-hover card-pad"
                    style={{ cursor: 'pointer', minHeight: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}
                    onClick={() => setFlipped(prev => ({ ...prev, [i]: !prev[i] }))}
                  >
                    {flipped[i] ? (
                      <div>
                        <div className="label" style={{ marginBottom: 8 }}>Answer</div>
                        <p style={{ fontSize: 13.5, lineHeight: 1.6 }}>{fc.a}</p>
                      </div>
                    ) : (
                      <div>
                        <div className="label" style={{ marginBottom: 8 }}>Question {i + 1}</div>
                        <p style={{ fontSize: 14, fontWeight: 500 }}>{fc.q}</p>
                        <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>Click to reveal answer</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'practice' && (
              <div className="col gap-2">
                {mockProblems.map(p => (
                  <div key={p.id} className="card card-hover card-pad row between">
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 13.5, marginBottom: 6 }}>{p.title}</div>
                      <div className="row gap-2">
                        <Chip variant={p.difficulty === 'Easy' ? 'success' : p.difficulty === 'Medium' ? 'warn' : 'danger'}>{p.difficulty}</Chip>
                        {p.tags.map(t => <Chip key={t} variant="outline">{t}</Chip>)}
                      </div>
                    </div>
                    <Button variant="default" size="sm">Solve →</Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
