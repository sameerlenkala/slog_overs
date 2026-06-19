'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { generatePlanShape } from '@/lib/planGenerator';

const messages = [
  'Analysing your role requirements…',
  'Mapping foundation clusters…',
  'Building your phase timeline…',
  'Calibrating AI task weights…',
  'Finalising your prep plan…',
];

export default function GeneratingPage() {
  const { draft, setSessions, sessions } = useApp();
  const router = useRouter();
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx(i => Math.min(i + 1, messages.length - 1));
    }, 350);

    const timeout = setTimeout(() => {
      clearInterval(interval);
      if (!draft) { router.push('/slog-overs'); return; }
      const partial = generatePlanShape(draft.role, draft.company, draft.targetDate, draft.rounds ?? []);
      const newSession = {
        id: `s${Date.now()}`,
        role: draft.role,
        company: draft.company,
        targetDate: draft.targetDate,
        rounds: draft.rounds ?? [],
        ...partial,
      } as Parameters<typeof setSessions>[0][0];
      setSessions([...sessions, newSession]);
      router.push(`/slog-overs/${newSession.id}/dashboard?view=milestone`);
    }, 1900);

    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 24 }}>
      {/* Animated phase bars */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 80 }}>
        {[
          { color: 'var(--powerplay)', delay: '0s', height: 40 },
          { color: 'var(--acceleration)', delay: '.2s', height: 60 },
          { color: 'var(--final-over)', delay: '.4s', height: 80 },
        ].map((b, i) => (
          <div key={i} style={{
            width: 18, height: b.height, borderRadius: 'var(--r-sm)',
            background: b.color, opacity: 0.7,
            animation: `pulse 1s ease-in-out ${b.delay} infinite alternate`,
          }} />
        ))}
      </div>
      <style>{`@keyframes pulse { from { opacity: 0.35; transform: scaleY(0.85); } to { opacity: 0.85; transform: scaleY(1); } }`}</style>
      <div style={{ textAlign: 'center' }}>
        <div className="h-3" style={{ marginBottom: 8 }}>Building your plan</div>
        <p className="muted" style={{ fontSize: 13 }}>{messages[msgIdx]}</p>
      </div>
    </div>
  );
}
