import React from 'react';

interface SetupShellProps {
  step: number; // 1, 2, 3
  children: React.ReactNode;
}

const steps = [
  { n: 1, label: 'Role & Timeline' },
  { n: 2, label: 'Interview Rounds' },
  { n: 3, label: 'Plan Preview' },
];

export function SetupShell({ step, children }: SetupShellProps) {
  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: 'var(--s-8)' }}>
      {/* Stepper */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 36 }}>
        {steps.map((s, i) => (
          <React.Fragment key={s.n}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: s.n < step ? 'var(--ink-1)' : s.n === step ? 'var(--accent)' : 'var(--surface-3)',
                color: s.n <= step ? '#fff' : 'var(--ink-4)',
                display: 'grid', placeItems: 'center',
                fontSize: 12, fontWeight: 600,
                border: s.n === step ? '2px solid var(--accent)' : '2px solid transparent',
              }}>
                {s.n < step ? '✓' : s.n}
              </div>
              <span style={{ fontSize: 11, color: s.n === step ? 'var(--ink-1)' : 'var(--ink-4)', whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)' }}>
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div style={{ flex: 1, height: 2, background: s.n < step ? 'var(--ink-1)' : 'var(--line-1)', margin: '0 8px', marginBottom: 20 }} />
            )}
          </React.Fragment>
        ))}
      </div>
      {children}
    </div>
  );
}
