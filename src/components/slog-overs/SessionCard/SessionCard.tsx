'use client';

import Link from 'next/link';
import { SlogOverSession } from '@/lib/types';
import { daysLeft, pct, phaseLabel, phaseTone, fmtDate, avg } from '@/lib/utils';
import { Progress } from '@/components/ui/Progress/Progress';
import { Chip, PhaseChip } from '@/components/ui/Chip/Chip';
import { Banner } from '@/components/ui/Banner/Banner';
import { Button } from '@/components/ui/Button/Button';
import { IcoCalendar, IcoAlertCircle } from '@/components/ui/Icons/Icons';
import { useApp } from '@/context/AppContext';

interface Props { session: SlogOverSession; }

export function SessionCard({ session }: Props) {
  const { openModal } = useApp();
  const dl = daysLeft(session.targetDate);
  const isExpired = session.status === 'expired';
  const isArchived = session.status === 'archived';
  const foundationAvg = avg(Object.values(session.foundation).map(c => c.progress));
  const overallPct = pct(foundationAvg);

  return (
    <div className="card card-hover" style={{ overflow: 'visible' }}>
      {isExpired && (
        <div style={{ padding: '10px 20px 0' }}>
          <Banner variant="danger">
            <IcoAlertCircle className="icon" />
            <span style={{ flex: 1 }}>Target date passed — {Math.abs(dl)} days ago.</span>
            <Button variant="ghost" size="sm" onClick={() => openModal({ kind: 'extend', sid: session.id })}>Extend</Button>
            <Button variant="ghost" size="sm" onClick={() => openModal({ kind: 'mark-complete', sid: session.id })}>Close</Button>
          </Banner>
        </div>
      )}
      <Link href={`/slog-overs/${session.id}/dashboard`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
        <div className="card-pad">
          <div className="row between" style={{ marginBottom: 14 }}>
            <div>
              <div className="h-3" style={{ marginBottom: 4 }}>{session.role}</div>
              <div className="muted" style={{ fontSize: 12.5 }}>{session.company}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <PhaseChip phase={session.activePhase} />
              {isArchived && <Chip variant="outline" dot>Closed</Chip>}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 14 }}>
            <div>
              <div className="label" style={{ marginBottom: 4 }}>Foundation</div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{overallPct}%</div>
              <Progress value={foundationAvg} tone={phaseTone(session.activePhase) as 'power' | 'accel' | 'final'} />
            </div>
            <div>
              <div className="label" style={{ marginBottom: 4 }}>Phase</div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{phaseLabel(session.activePhase)}</div>
              <Progress value={session.phases[session.activePhase === 'final-over' ? 'finalOver' : session.activePhase]?.progress ?? 0} tone={phaseTone(session.activePhase) as 'power' | 'accel' | 'final'} />
            </div>
            <div>
              <div className="label" style={{ marginBottom: 4 }}>Target</div>
              <div className="row gap-2" style={{ fontSize: 13, fontWeight: 600 }}>
                <IcoCalendar className="icon" />
                {isExpired ? (
                  <span style={{ color: 'var(--danger)' }}>Expired</span>
                ) : (
                  <span>{dl}d left</span>
                )}
              </div>
              <div className="muted" style={{ fontSize: 11 }}>{fmtDate(session.targetDate)}</div>
            </div>
          </div>

          <div className="row gap-2">
            {session.rounds.slice(0, 3).map(r => (
              <Chip key={r.id} variant="outline">{r.name}</Chip>
            ))}
            {session.rounds.length > 3 && (
              <Chip variant="outline">+{session.rounds.length - 3} more</Chip>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
