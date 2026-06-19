'use client';

import { use } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Topbar } from '@/components/shell/Topbar/Topbar';
import { SessionHeader } from '@/components/slog-overs/SessionHeader/SessionHeader';
import { MilestoneView } from '@/components/slog-overs/MilestoneView/MilestoneView';
import { DayView } from '@/components/slog-overs/DayView/DayView';
import { Segmented } from '@/components/ui/Segmented/Segmented';
import { Button } from '@/components/ui/Button/Button';
import { useApp as useAppInner } from '@/context/AppContext';

const views = [
  { id: 'milestone', label: 'Milestone' },
  { id: 'day', label: 'Day View' },
];

export default function DashboardPage({ params }: { params: Promise<{ sid: string }> }) {
  const { sid } = use(params);
  const searchParams = useSearchParams();
  const router = useRouter();
  const { sessions, openModal } = useApp();

  const view = searchParams.get('view') ?? 'milestone';
  const session = sessions.find(s => s.id === sid);

  if (!session) {
    return (
      <div className="viewport"><div className="viewport-inner">
        <div className="card card-pad muted">Session not found.</div>
      </div></div>
    );
  }

  function setView(v: string) {
    router.push(`/slog-overs/${sid}/dashboard?view=${v}`, { scroll: false } as Parameters<typeof router.push>[1]);
  }

  return (
    <>
      <Topbar
        crumbs={['Slog Overs', session.role, 'Dashboard']}
        right={
          <Button variant="ghost" size="sm" onClick={() => openModal({ kind: 'mark-complete', sid })}>
            Mark complete
          </Button>
        }
      />
      <div className="viewport">
        <div className="viewport-inner">
          <SessionHeader session={session} />

          <div className="row between" style={{ marginBottom: 20 }}>
            <Segmented options={views} value={view} onChange={setView} />
          </div>

          {view === 'milestone'
            ? <MilestoneView session={session} sid={sid} />
            : <DayView />
          }
        </div>
      </div>
    </>
  );
}
