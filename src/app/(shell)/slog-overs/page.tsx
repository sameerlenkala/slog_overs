'use client';

import { useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Topbar } from '@/components/shell/Topbar/Topbar';
import { SessionCard } from '@/components/slog-overs/SessionCard/SessionCard';
import { EmptyHero } from '@/components/slog-overs/EmptyHero/EmptyHero';
import { Button } from '@/components/ui/Button/Button';
import { IcoPlus } from '@/components/ui/Icons/Icons';
import { useRouter } from 'next/navigation';

export default function SlogOversPage() {
  const { sessions, firstVisit, setFirstVisit, openModal } = useApp();
  const router = useRouter();

  const activeSessions = sessions.filter(s => s.status === 'active');
  const expiredSessions = sessions.filter(s => s.status === 'expired');
  const archivedSessions = sessions.filter(s => s.status === 'archived');

  useEffect(() => {
    if (firstVisit && sessions.length === 0) {
      setFirstVisit(false);
      openModal({ kind: 'empty-state' });
    }
  }, []);

  const hasAny = sessions.length > 0;

  return (
    <>
      <Topbar
        crumbs={['Winnify', 'Slog Overs']}
        right={
          <Button variant="accent" size="sm" onClick={() => router.push('/slog-overs/new/step/1')}>
            <IcoPlus className="icon" /> New session
          </Button>
        }
      />
      <div className="viewport">
        <div className="viewport-inner fade-in">
          {!hasAny ? (
            <EmptyHero />
          ) : (
            <>
              <div className="page-h">
                <div>
                  <h1>Slog Overs</h1>
                  <p className="sub">Your active interview prep sessions</p>
                </div>
              </div>

              {activeSessions.length > 0 && (
                <section style={{ marginBottom: 32 }}>
                  <div className="label" style={{ marginBottom: 12 }}>Active sessions ({activeSessions.length})</div>
                  <div className="col gap-3">
                    {activeSessions.map(s => <SessionCard key={s.id} session={s} />)}
                  </div>
                </section>
              )}

              {expiredSessions.length > 0 && (
                <section style={{ marginBottom: 32 }}>
                  <div className="label" style={{ marginBottom: 12 }}>Expired ({expiredSessions.length})</div>
                  <div className="col gap-3">
                    {expiredSessions.map(s => <SessionCard key={s.id} session={s} />)}
                  </div>
                </section>
              )}

              {archivedSessions.length > 0 && (
                <section>
                  <div className="label" style={{ marginBottom: 12 }}>Closed ({archivedSessions.length})</div>
                  <div className="col gap-3" style={{ opacity: 0.6 }}>
                    {archivedSessions.map(s => <SessionCard key={s.id} session={s} />)}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
