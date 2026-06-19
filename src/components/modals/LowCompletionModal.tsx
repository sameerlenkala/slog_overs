'use client';

import { Modal } from '@/components/ui/Modal/Modal';
import { Button } from '@/components/ui/Button/Button';
import { PhaseKey } from '@/lib/types';
import { phaseLabel, pct } from '@/lib/utils';

interface Props {
  from: PhaseKey;
  to: PhaseKey;
  fcPct: number;
  onClose: () => void;
  onConfirm: () => void;
}

export function LowCompletionModal({ from, to, fcPct, onClose, onConfirm }: Props) {
  return (
    <Modal
      open
      onClose={onClose}
      title="Low foundation completion"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Stay in {phaseLabel(from)}</Button>
          <Button variant="danger" onClick={() => { onConfirm(); onClose(); }}>
            Switch anyway
          </Button>
        </>
      }
    >
      <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--ink-2)' }}>
        Your Foundation completion is at <strong>{pct(fcPct)}%</strong>, which is below the recommended threshold for moving to <strong>{phaseLabel(to)}</strong>.
      </p>
      <p className="muted" style={{ fontSize: 13, marginTop: 10, lineHeight: 1.6 }}>
        Switching early may reduce your performance in {phaseLabel(to)}. We recommend completing at least 60% of Foundation topics before advancing.
      </p>
    </Modal>
  );
}
