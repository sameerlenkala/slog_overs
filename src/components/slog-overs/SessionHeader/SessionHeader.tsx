'use client';

import { SlogOverSession } from '@/lib/types';
import { daysLeft, pct, fmtDate, avg, phaseTone, phaseLabel } from '@/lib/utils';
import { Progress } from '@/components/ui/Progress/Progress';
import { PhaseChip } from '@/components/ui/Chip/Chip';
import { Banner } from '@/components/ui/Banner/Banner';
import { Button } from '@/components/ui/Button/Button';
import { IcoCalendar, IcoAlertCircle } from '@/components/ui/Icons/Icons';
import { useApp } from '@/context/AppContext';

interface Props { session: SlogOverSession; }

export function SessionHeader({ session }: Props) {
  const { openModal } = useApp();
  const dl = daysLeft(session.targetDate);
  const isExpired = session.status === 'expired';
  const foundationAvg = avg(Object.values(session.foundation).map(c => c.progress));
  const tone = phaseTone(session.activePhase) as 'power' | 'accel' | 'final';

  return (
    <div style={{ marginBottom: 24 }}>
      {isExpired && (
        <Banner variant="danger">
          <IcoAlertCircle className="icon" />
          <span style={{ flex: 1 }}>This session expired {Math.abs(dl)} days ago.</span>
          <Button variant="ghost" size="sm" onClick={() => openModal({ kind: 'extend', sid: session.id })}>Extend date</Button>
          <Button variant="ghost" size="sm" onClick={() => openModal({ kind: 'mark-complete', sid: session.id })}>Mark complete</Button>
        </Banner>
      )}
      {!isExpired && dl <= 3 && (
        <Banner variant="warn">
          <IcoAlertCircle className="icon" />
          <span>{dl} days left — Final Over is approaching.</span>
        </Banner>
      )}
      <div className="card card-pad" style={{ marginTop: isExpired || (!isExpired && dl <= 3) ? 12 : 0 }}>
        <div className="row between" style={{ marginBottom: 16 }}>
          <div>
            <div className="h-2" style={{ marginBottom: 4 }}>{session.role}</div>
            <div className="row gap-3">
              <span className="muted" style={{ fontSize: 13 }}>{session.company}</span>
              <PhaseChip phase={session.activePhase} />
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="row gap-2" style={{ justifyContent: 'flex-end', marginBottom: 4 }}>
              <IcoCalendar className="icon" />
              <span style={{ fontSize: 13, fontWeight: 600, color: isExpired ? 'var(--danger)' : 'var(--ink-1)' }}>
                {isExpired ? 'Expired' : `${dl} days left`}
              </span>
            </div>
            <div className="muted" style={{ fontSize: 11 }}>{fmtDate(session.targetDate)}</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          <div>
            <div className="label" style={{ marginBottom: 6 }}>Foundation avg</div>
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>{pct(foundationAvg)}%</div>
            <Progress value={foundationAvg} tone={tone} />
          </div>
          <div>
            <div className="label" style={{ marginBottom: 6 }}>{phaseLabel(session.activePhase)}</div>
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>
              {pct(session.phases[session.activePhase === 'final-over' ? 'finalOver' : session.activePhase]?.progress ?? 0)}%
            </div>
            <Progress value={session.phases[session.activePhase === 'final-over' ? 'finalOver' : session.activePhase]?.progress ?? 0} tone={tone} />
          </div>
          <div>
            <div className="label" style={{ marginBottom: 6 }}>Interview prep</div>
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>{session.interviewPrep.technical + session.interviewPrep.behavioural} sessions</div>
            <div className="muted" style={{ fontSize: 12 }}>Technical: {session.interviewPrep.technical} · Behavioural: {session.interviewPrep.behavioural}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
