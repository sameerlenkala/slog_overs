'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Modal } from '@/components/ui/Modal/Modal';
import { Button } from '@/components/ui/Button/Button';

const reasons = [
  { id: 'placed', label: '🎉 Got placed / received offer' },
  { id: 'postponed', label: '📅 Interview postponed — pausing prep' },
  { id: 'switching', label: '🔄 Switching to a different role/company' },
  { id: 'uninterested', label: '❌ No longer interested in this role' },
  { id: 'completed', label: '✅ Completed all prep, not pursuing further' },
  { id: 'other', label: '💬 Other reason' },
];

interface Props { sid: string; onClose: () => void; }

export function MarkCompleteModal({ sid, onClose }: Props) {
  const { updateSession, showToast } = useApp();
  const [selected, setSelected] = useState('');
  const [other, setOther] = useState('');

  function submit() {
    if (!selected) return;
    updateSession(sid, {
      status: 'archived',
      closedReason: selected === 'other' ? other : selected,
      closedAt: new Date().toISOString(),
    });
    showToast('Session marked as complete');
    onClose();
  }

  return (
    <Modal
      open
      onClose={onClose}
      title="Mark session complete"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="accent" onClick={submit} disabled={!selected || (selected === 'other' && !other.trim())}>
            Confirm
          </Button>
        </>
      }
    >
      <p className="muted" style={{ fontSize: 13, marginBottom: 16 }}>
        Why are you closing this session? This helps us improve your journey.
      </p>
      <div className="col gap-2">
        {reasons.map(r => (
          <label key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '8px 12px', borderRadius: 'var(--r-md)', border: `1px solid ${selected === r.id ? 'var(--ink-1)' : 'var(--line-1)'}`, background: selected === r.id ? 'var(--surface-3)' : 'var(--surface)' }}>
            <input type="radio" name="reason" value={r.id} checked={selected === r.id} onChange={() => setSelected(r.id)} style={{ accentColor: 'var(--accent)' }} />
            <span style={{ fontSize: 13 }}>{r.label}</span>
          </label>
        ))}
        {selected === 'other' && (
          <textarea
            className="textarea"
            placeholder="Tell us more..."
            value={other}
            onChange={e => setOther(e.target.value)}
            rows={3}
            style={{ marginTop: 4 }}
          />
        )}
      </div>
    </Modal>
  );
}
