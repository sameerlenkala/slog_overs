'use client';

import Link from 'next/link';
import { ClusterData, TopicStatus } from '@/lib/types';
import { Segmented } from '@/components/ui/Segmented/Segmented';
import { useApp } from '@/context/AppContext';

interface Props {
  clusterData: ClusterData;
  sid: string;
  clusterId: string;
}

const statusColors: Record<TopicStatus, string> = {
  done: 'var(--success)',
  'in-progress': 'var(--powerplay)',
  focus: 'var(--accent)',
  todo: 'var(--surface-3)',
};

const statusBorders: Record<TopicStatus, string> = {
  done: 'var(--success)',
  'in-progress': 'var(--powerplay)',
  focus: 'var(--accent)',
  todo: 'var(--line-2)',
};

const variants = [
  { id: 'branching', label: 'Tree' },
  { id: 'linear', label: 'Linear' },
];

export function SkillTree({ clusterData, sid, clusterId }: Props) {
  const { tweaks, setTweak } = useApp();
  const variant = tweaks.skillTreeVariant;
  const { topics, edges } = clusterData;

  const rows = Array.from(new Set(topics.map(t => t.row))).sort();
  const maxCols = Math.max(...topics.map(t => t.col)) + 1;

  if (variant === 'linear') {
    return (
      <div>
        <div className="row" style={{ justifyContent: 'flex-end', marginBottom: 16 }}>
          <Segmented options={variants} value={variant} onChange={v => setTweak('skillTreeVariant', v)} />
        </div>
        <div className="col gap-2">
          {topics.map(t => (
            <Link key={t.id} href={`/slog-overs/${sid}/topic/${clusterId}/${t.id}`} style={{ textDecoration: 'none' }}>
              <div className="card card-hover" style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 12, borderLeft: `3px solid ${statusBorders[t.status]}` }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: statusColors[t.status], flexShrink: 0 }} />
                <span style={{ fontSize: 13.5, fontWeight: 500 }}>{t.name}</span>
                {t.status === 'focus' && <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>★ Focus</span>}
                {t.selfMarked && <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--ink-4)', fontFamily: 'var(--font-mono)' }}>Self-marked</span>}
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  // Branching tree layout using grid
  const nodeSize = 96;
  const gap = 16;
  const colWidth = nodeSize + gap;
  const rowHeight = nodeSize + 40;

  const topicById = Object.fromEntries(topics.map(t => [t.id, t]));
  const maxRow = Math.max(...topics.map(t => t.row));

  return (
    <div>
      <div className="row" style={{ justifyContent: 'flex-end', marginBottom: 16 }}>
        <Segmented options={variants} value={variant} onChange={v => setTweak('skillTreeVariant', v)} />
      </div>
      <div style={{ position: 'relative', width: maxCols * colWidth, minHeight: (maxRow + 1) * rowHeight, overflowX: 'auto' }}>
        {/* SVG edges */}
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          {edges.map(([fromId, toId]) => {
            const from = topicById[fromId];
            const to = topicById[toId];
            if (!from || !to) return null;
            const x1 = from.col * colWidth + nodeSize / 2;
            const y1 = from.row * rowHeight + nodeSize;
            const x2 = to.col * colWidth + nodeSize / 2;
            const y2 = to.row * rowHeight;
            const cy = (y1 + y2) / 2;
            return (
              <path
                key={`${fromId}-${toId}`}
                d={`M ${x1} ${y1} C ${x1} ${cy} ${x2} ${cy} ${x2} ${y2}`}
                fill="none"
                stroke="var(--line-2)"
                strokeWidth="1.5"
              />
            );
          })}
        </svg>

        {/* Nodes */}
        {topics.map(t => (
          <Link
            key={t.id}
            href={`/slog-overs/${sid}/topic/${clusterId}/${t.id}`}
            style={{ textDecoration: 'none' }}
          >
            <div
              style={{
                position: 'absolute',
                left: t.col * colWidth,
                top: t.row * rowHeight,
                width: nodeSize,
                height: nodeSize,
                borderRadius: 'var(--r-lg)',
                background: t.status === 'done' ? statusColors[t.status] : 'var(--surface)',
                border: `2px solid ${statusBorders[t.status]}`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4,
                cursor: 'pointer',
                transition: 'transform .15s var(--ease), box-shadow .15s var(--ease)',
                boxShadow: t.status === 'focus' ? `0 0 0 3px var(--accent-tint)` : 'none',
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: t.status === 'done' ? '#fff' : statusColors[t.status] }} />
              <span style={{ fontSize: 11, fontWeight: 500, textAlign: 'center', padding: '0 6px', lineHeight: 1.3, color: t.status === 'done' ? '#fff' : 'var(--ink-1)' }}>{t.name}</span>
              {t.status === 'focus' && <span style={{ fontSize: 9, color: t.status === 'focus' ? 'var(--accent)' : 'transparent', fontFamily: 'var(--font-mono)' }}>★</span>}
            </div>
          </Link>
        ))}
      </div>

      {/* Legend */}
      <div className="row wrap gap-3" style={{ marginTop: 20 }}>
        {(Object.entries(statusColors) as [TopicStatus, string][]).map(([s, c]) => (
          <div key={s} className="row gap-2" style={{ fontSize: 12, color: 'var(--ink-3)' }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: c, border: '1px solid var(--line-2)' }} />
            {s === 'in-progress' ? 'In Progress' : s.charAt(0).toUpperCase() + s.slice(1)}
          </div>
        ))}
      </div>
    </div>
  );
}
