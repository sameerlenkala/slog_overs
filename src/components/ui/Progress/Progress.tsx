interface ProgressProps {
  value: number; // 0–1
  thick?: boolean;
  tone?: 'power' | 'accel' | 'final' | 'accent' | 'success' | '';
}

export function Progress({ value, thick, tone = '' }: ProgressProps) {
  return (
    <div className={`progress ${thick ? 'thick' : ''} ${tone}`}>
      <span style={{ width: `${Math.min(100, Math.round(value * 100))}%` }} />
    </div>
  );
}
