'use client';

import { Modal } from '@/components/ui/Modal/Modal';
import { Button } from '@/components/ui/Button/Button';
import { IcoAlertCircle } from '@/components/ui/Icons/Icons';

interface Props {
  role: string;
  onClose: () => void;
  onContinue: () => void;
}

export function DuplicateRoleModal({ role, onClose, onContinue }: Props) {
  return (
    <Modal
      open
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={() => { onContinue(); onClose(); }}>
            Continue anyway
          </Button>
        </>
      }
    >
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
        <div style={{ width: 40, height: 40, background: 'var(--warn-tint)', borderRadius: 'var(--r-lg)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
          <IcoAlertCircle className="icon" />
        </div>
        <div>
          <div className="h-3" style={{ marginBottom: 6 }}>You already have an active session for this role</div>
          <p className="muted" style={{ fontSize: 13, lineHeight: 1.6 }}>
            You already have an active Slog Overs session for <strong>{role}</strong>. Running two parallel sessions for the same role can dilute your focus.
          </p>
          <p className="muted" style={{ fontSize: 13, marginTop: 10 }}>
            You can continue anyway to run both sessions, or cancel and manage your existing session.
          </p>
        </div>
      </div>
    </Modal>
  );
}
