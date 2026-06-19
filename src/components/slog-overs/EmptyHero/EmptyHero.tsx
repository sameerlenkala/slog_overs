'use client';

import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/Button/Button';
import { IcoSlogOvers, IcoZap } from '@/components/ui/Icons/Icons';
import { popularRoles } from '@/data/roleLibrary';
import { useRouter } from 'next/navigation';

export function EmptyHero() {
  const { openModal } = useApp();
  const router = useRouter();

  return (
    <div style={{ maxWidth: 480, margin: '80px auto', textAlign: 'center' }}>
      <div style={{ width: 72, height: 72, background: 'var(--accent-tint)', borderRadius: 'var(--r-2xl)', display: 'grid', placeItems: 'center', margin: '0 auto 24px' }}>
        <IcoSlogOvers className="icon-lg" />
      </div>
      <div className="h-2" style={{ marginBottom: 10 }}>Start your prep innings</div>
      <p className="muted" style={{ fontSize: 13.5, lineHeight: 1.7, marginBottom: 28 }}>
        Slog Overs creates a personalized, AI-driven interview prep plan based on your role, target company, and available time.
      </p>
      <Button variant="accent" size="lg" onClick={() => router.push('/slog-overs/new/step/1')}>
        <IcoZap className="icon" /> Create your first session
      </Button>
      <div style={{ marginTop: 28 }}>
        <div className="label" style={{ marginBottom: 10 }}>Quick start</div>
        <div className="row wrap gap-2" style={{ justifyContent: 'center' }}>
          {popularRoles.map(role => (
            <button
              key={role}
              className="chip chip-outline"
              style={{ cursor: 'pointer' }}
              onClick={() => router.push(`/slog-overs/new/step/1?role=${encodeURIComponent(role)}`)}
            >
              {role}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
