'use client';

import { useRouter } from 'next/navigation';
import { Modal } from '@/components/ui/Modal/Modal';
import { Button } from '@/components/ui/Button/Button';
import { Chip } from '@/components/ui/Chip/Chip';
import { IcoSlogOvers, IcoZap } from '@/components/ui/Icons/Icons';
import { popularRoles } from '@/data/roleLibrary';

interface Props { onClose: () => void; }

export function EmptyStateModal({ onClose }: Props) {
  const router = useRouter();

  function start(role?: string) {
    onClose();
    const url = role
      ? `/slog-overs/new/step/1?role=${encodeURIComponent(role)}`
      : '/slog-overs/new/step/1';
    router.push(url);
  }

  return (
    <Modal
      open
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Maybe later</Button>
          <Button variant="accent" onClick={() => start()}>
            <IcoZap className="icon" /> Start prep session
          </Button>
        </>
      }
    >
      <div style={{ textAlign: 'center', padding: '8px 0 16px' }}>
        <div style={{ width: 56, height: 56, background: 'var(--accent-tint)', borderRadius: 'var(--r-xl)', display: 'grid', placeItems: 'center', margin: '0 auto 16px' }}>
          <IcoSlogOvers className="icon-lg" />
        </div>
        <div className="h-2" style={{ marginBottom: 8 }}>Your prep innings start here</div>
        <p className="muted" style={{ fontSize: 13, lineHeight: 1.6, marginBottom: 20 }}>
          Slog Overs gives you an AI-generated, phase-based interview prep plan — tailored to your role, company, and timeline.
        </p>
        <div className="label" style={{ marginBottom: 10, textAlign: 'left' }}>Quick start with a popular role</div>
        <div className="row wrap gap-2">
          {popularRoles.map(role => (
            <button key={role} className="chip chip-outline" style={{ cursor: 'pointer' }} onClick={() => start(role)}>
              {role}
            </button>
          ))}
        </div>
      </div>
    </Modal>
  );
}
