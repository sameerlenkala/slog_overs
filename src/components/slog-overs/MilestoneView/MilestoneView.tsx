'use client';

import Link from 'next/link';
import { SlogOverSession } from '@/lib/types';
import { Progress } from '@/components/ui/Progress/Progress';
import { Chip, PhaseChip } from '@/components/ui/Chip/Chip';
import { Segmented } from '@/components/ui/Segmented/Segmented';
import { Heatmap } from '@/components/ui/Heatmap/Heatmap';
import { useApp } from '@/context/AppContext';
import { pct, phaseTone, phaseLabel, clusterLabel, avg } from '@/lib/utils';

interface Props { session: SlogOverSession; sid: string; }

const variantOptions = [
  { id: 'phases-cards', label: 'Cards' },
  { id: 'phases-timeline', label: 'Timeline' },
];

const phases = ['powerplay', 'acceleration', 'final-over'] as const;
const clusterKeys = ['dsa', 'dbms', 'os', 'networking', 'systemDesign'] as const;

export function MilestoneView({ session, sid }: Props) {
  const { tweaks, setTweak } = useApp();
  const variant = tweaks.milestoneVariant;

  return (
    <div className="fade-in">
      <div className="row between" style={{ marginBottom: 20 }}>
        <span className="h-3">Milestone Overview</span>
        <Segmented
          options={variantOptions}
          value={variant}
          onChange={v => setTweak('milestoneVariant', v)}
        />
      </div>

      {/* Phase Cards / Timeline */}
      {variant === 'phases-cards' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
          {phases.map(phase => {
            const tone = phaseTone(phase);
            const phaseData = session.phases[phase === 'final-over' ? 'finalOver' : phase];
            const isActive = session.activePhase === phase;
            const isSkipped = phaseData.skipped;
            return (
              <Link key={phase} href={`/slog-overs/${sid}/phase/${phase}`} style={{ textDecoration: 'none' }}>
                <div className={`card card-hover card-pad tint-${tone}`} style={{ opacity: isSkipped ? 0.5 : 1 }}>
                  <div className="row between" style={{ marginBottom: 10 }}>
                    <PhaseChip phase={phase} />
                    {isActive && <Chip variant="success" dot>Active</Chip>}
                    {isSkipped && <Chip variant="outline">Skipped</Chip>}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 24, marginBottom: 4 }}>{pct(phaseData.progress)}%</div>
                  <Progress value={phaseData.progress} tone={tone as 'power' | 'accel' | 'final'} thick />
                  <div className="muted" style={{ fontSize: 11, marginTop: 6 }}>
                    Day {phaseData.start + 1} – {phaseData.end}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="col gap-2" style={{ marginBottom: 24 }}>
          {phases.map(phase => {
            const tone = phaseTone(phase);
            const phaseData = session.phases[phase === 'final-over' ? 'finalOver' : phase];
            const isActive = session.activePhase === phase;
            return (
              <div key={phase} className={`phase-strip ${tone}`}>
                <div style={{ flex: 1 }}>
                  <div className="row gap-2" style={{ marginBottom: 8 }}>
                    <span className="h-3">{phaseLabel(phase)}</span>
                    {isActive && <Chip variant="success" dot>Active</Chip>}
                  </div>
                  <Progress value={phaseData.progress} tone={tone as 'power' | 'accel' | 'final'} thick />
                  <div className="muted" style={{ fontSize: 11, marginTop: 6 }}>
                    Day {phaseData.start + 1} – {phaseData.end} · {pct(phaseData.progress)}% complete
                  </div>
                </div>
                <Link href={`/slog-overs/${sid}/phase/${phase}`} className="btn btn-sm" style={{ marginLeft: 16, flexShrink: 0 }}>
                  View →
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {/* Foundation clusters */}
      <div className="h-3" style={{ marginBottom: 14 }}>Foundation Clusters</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 24 }}>
        {clusterKeys.map(k => {
          const cl = session.foundation[k];
          return (
            <Link key={k} href={`/slog-overs/${sid}/cluster/${k}`} style={{ textDecoration: 'none' }}>
              <div className="card card-hover card-pad" style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 6 }}>{pct(cl.progress)}%</div>
                <Progress value={cl.progress} tone="accent" />
                <div style={{ fontSize: 11.5, marginTop: 6, fontWeight: 500 }}>{clusterLabel(k)}</div>
                <div className="muted" style={{ fontSize: 10.5 }}>{cl.lastActive}</div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Heatmap */}
      <div className="h-3" style={{ marginBottom: 12 }}>Activity</div>
      <div className="card card-pad">
        <Heatmap cells={session.heatmap} />
        <div className="row gap-2" style={{ marginTop: 8, justifyContent: 'flex-end' }}>
          <span className="muted" style={{ fontSize: 11 }}>Less</span>
          {[0,1,2,3,4].map(v => <div key={v} className={`heatcell${v ? ` h${v}` : ''}`} style={{ width: 12, height: 12, aspectRatio: 'unset', flexShrink: 0 }} />)}
          <span className="muted" style={{ fontSize: 11 }}>More</span>
        </div>
      </div>
    </div>
  );
}
