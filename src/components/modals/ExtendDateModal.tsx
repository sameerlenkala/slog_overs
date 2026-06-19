'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Modal } from '@/components/ui/Modal/Modal';
import { Button } from '@/components/ui/Button/Button';
import { Field } from '@/components/ui/Field/Field';
import { today, addDays } from '@/lib/utils';

interface Props { sid: string; onClose: () => void; }

export function ExtendDateModal({ sid, onClose }: Props) {
  const { sessions, updateSession, showToast } = useApp();
  const session = sessions.find(s => s.id === sid);
  const [date, setDate] = useState(session?.targetDate ?? '');

  function save() {
    if (!date) return;
    updateSession(sid, { targetDate: date, status: 'active' });
    showToast('Target date extended');
    onClose();
  }

  const minDate = addDays(today(), 1);

  return (
    <Modal
      open
      onClose={onClose}
      title="Extend target date"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="accent" onClick={save} disabled={!date}>Save</Button>
        </>
      }
    >
      <p className="muted" style={{ fontSize: 13, marginBottom: 16 }}>
        Set a new target date for your {session?.role} session. This will reactivate the session.
      </p>
      <Field label="New target date">
        <input
          type="date"
          className="input"
          value={date}
          min={minDate}
          onChange={e => setDate(e.target.value)}
        />
      </Field>
    </Modal>
  );
}
