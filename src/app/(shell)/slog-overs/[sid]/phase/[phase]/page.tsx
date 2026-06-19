'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Topbar } from '@/components/shell/Topbar/Topbar';
import { Progress } from '@/components/ui/Progress/Progress';
import { Chip, PhaseChip } from '@/components/ui/Chip/Chip';
import { Button } from '@/components/ui/Button/Button';
import { PhaseKey } from '@/lib/types';
import { phaseLabel, phaseTone, pct, clusterLabel, avg } from '@/lib/utils';
import { IcoZap, IcoBook, IcoCode, IcoVideo, IcoActivity, IcoArrowRight } from '@/components/ui/Icons/Icons';

const clusterKeys = ['dsa', 'dbms', 'os', 'networking', 'systemDesign'] as const;

export default function PhasePage({ params }: { params: Promise<{ sid: string; phase: string }> }) {
  const { sid, phase: phaseParam } = use(params);
  const { sessions, updateSession, openModal } = useApp();
  const session = sessions.find(s => s.id === sid);

  if (!session) {
    return <div className="viewport"><div className="viewport-inner"><div className="card card-pad muted">Session not found.</div></div></div>;
  }

  const phase = phaseParam as PhaseKey;
  const tone = phaseTone(phase);
  const isActive = session.activePhase === phase;
  const phaseData = session.phases[phase === 'final-over' ? 'finalOver' : phase];
  const isSkipped = phaseData?.skipped;
  const foundationAvg = avg(Object.values(session.foundation).map(c => c.progress));

  function switchPhase() {
    if (phase === 'final-over' && foundationAvg < 0.3) {
      openModal({
        kind: 'low-completion',
        from: session!.activePhase,
        to: phase,
        sid,
        fcPct: foundationAvg,
        onConfirm: () => updateSession(sid, { activePhase: phase }),
      });
    } else {
      updateSession(sid, { activePhase: phase });
    }
  }

  return (
    <>
      <Topbar
        crumbs={['Slog Overs', session.role, phaseLabel(phase)]}
        right={
          !isActive && !isSkipped ? (
            <Button variant="accent" size="sm" onClick={switchPhase}>Switch to this phase</Button>
          ) : null
        }
      />
      <div className="viewport">
        <div className="viewport-inner fade-in">
          {/* Phase header */}
          <div className={`phase-strip ${tone}`} style={{ marginBottom: 24 }}>
            <div style={{ flex: 1 }}>
              <div className="row gap-2" style={{ marginBottom: 10 }}>
                <PhaseChip phase={phase} />
                {isActive && <Chip variant="success" dot>Active phase</Chip>}
                {isSkipped && <Chip variant="outline">Skipped</Chip>}
              </div>
              <div className="row gap-4" style={{ marginBottom: 12 }}>
                <div>
                  <div className="label" style={{ marginBottom: 2 }}>Progress</div>
                  <div style={{ fontWeight: 700, fontSize: 22 }}>{pct(phaseData?.progress ?? 0)}%</div>
                </div>
                <div>
                  <div className="label" style={{ marginBottom: 2 }}>Duration</div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>Day {(phaseData?.start ?? 0) + 1} – {phaseData?.end ?? 0}</div>
                </div>
              </div>
              <Progress value={phaseData?.progress ?? 0} tone={tone as 'power' | 'accel' | 'final'} thick />
            </div>
          </div>

          {/* Phase-specific content */}
          {phase === 'powerplay' && <PowerplayBody sid={sid} session={session} />}
          {phase === 'acceleration' && <AccelerationBody sid={sid} session={session} />}
          {phase === 'final-over' && <FinalOverBody sid={sid} session={session} />}
        </div>
      </div>
    </>
  );
}

function PowerplayBody({ sid, session }: { sid: string; session: ReturnType<typeof useApp>['sessions'][0] }) {
  return (
    <>
      <div className="h-3" style={{ marginBottom: 16 }}>Foundation Clusters</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 28 }}>
        {clusterKeys.map(k => {
          const cl = session.foundation[k];
          return (
            <Link key={k} href={`/slog-overs/${sid}/cluster/${k}`} style={{ textDecoration: 'none' }}>
              <div className="card card-hover card-pad" style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 6 }}>{pct(cl.progress)}%</div>
                <Progress value={cl.progress} tone="accent" />
                <div style={{ fontSize: 12, marginTop: 6, fontWeight: 500 }}>{clusterLabel(k)}</div>
                <div className="muted" style={{ fontSize: 10.5 }}>{cl.lastActive}</div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="h-3" style={{ marginBottom: 16 }}>Foundation Adaptive Practice</div>
      <Link href={`/slog-overs/${sid}/adaptive`} style={{ textDecoration: 'none' }}>
        <div className="card card-hover card-pad row between">
          <div className="row gap-3">
            <div style={{ width: 40, height: 40, background: 'var(--powerplay-tint)', borderRadius: 'var(--r-md)', display: 'grid', placeItems: 'center' }}>
              <IcoActivity className="icon" />
            </div>
            <div>
              <div style={{ fontWeight: 500, marginBottom: 2 }}>Adaptive Practice Queue</div>
              <p className="muted" style={{ fontSize: 12.5 }}>AI-ranked problems across all clusters</p>
            </div>
          </div>
          <IcoArrowRight className="icon" />
        </div>
      </Link>
    </>
  );
}

function AccelerationBody({ sid, session }: { sid: string; session: ReturnType<typeof useApp>['sessions'][0] }) {
  const cards = [
    { icon: <IcoCode className="icon" />, title: 'Technical Interview Prep', sub: `${session.interviewPrep.technical} sessions done`, href: `/slog-overs/${sid}/interview`, tint: 'var(--acceleration-tint)' },
    { icon: <IcoBook className="icon" />, title: 'Behavioural Drills', sub: `${session.interviewPrep.behavioural} sessions done`, href: `/slog-overs/${sid}/interview`, tint: 'var(--powerplay-tint)' },
    { icon: <IcoActivity className="icon" />, title: 'Foundation Revision', sub: 'Targeted weak-area review', href: `/slog-overs/${sid}/adaptive`, tint: 'var(--success-tint)' },
  ];
  return (
    <>
      <div className="h-3" style={{ marginBottom: 16 }}>High-ROI Activities</div>
      <div className="col gap-3">
        {cards.map(c => (
          <Link key={c.title} href={c.href} style={{ textDecoration: 'none' }}>
            <div className="card card-hover card-pad row between">
              <div className="row gap-3">
                <div style={{ width: 40, height: 40, background: c.tint, borderRadius: 'var(--r-md)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  {c.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 500, marginBottom: 2 }}>{c.title}</div>
                  <p className="muted" style={{ fontSize: 12.5 }}>{c.sub}</p>
                </div>
              </div>
              <IcoArrowRight className="icon" />
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

function FinalOverBody({ sid, session }: { sid: string; session: ReturnType<typeof useApp>['sessions'][0] }) {
  const cards = [
    { icon: <IcoVideo className="icon" />, title: 'Mock Interview', sub: 'Full simulation with feedback', href: `/slog-overs/${sid}/mock`, tint: 'var(--final-over-tint)' },
    { icon: <IcoBook className="icon" />, title: 'Resume Review', sub: session.resume.uploaded ? `${session.resume.gaps.filter(g => g.status === 'open').length} gaps open` : 'Upload resume to unlock', href: `/slog-overs/${sid}/resume`, tint: 'var(--powerplay-tint)' },
    { icon: <IcoZap className="icon" />, title: 'Company Scenarios', sub: session.company ? `${session.company}-specific patterns` : 'Generic role scenarios', href: `/slog-overs/${sid}/interview`, tint: 'var(--acceleration-tint)' },
  ];
  return (
    <>
      <div className="h-3" style={{ marginBottom: 16 }}>Final Over Activities</div>
      <div className="col gap-3">
        {cards.map(c => (
          <Link key={c.title} href={c.href} style={{ textDecoration: 'none' }}>
            <div className="card card-hover card-pad row between">
              <div className="row gap-3">
                <div style={{ width: 40, height: 40, background: c.tint, borderRadius: 'var(--r-md)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  {c.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 500, marginBottom: 2 }}>{c.title}</div>
                  <p className="muted" style={{ fontSize: 12.5 }}>{c.sub}</p>
                </div>
              </div>
              <IcoArrowRight className="icon" />
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
