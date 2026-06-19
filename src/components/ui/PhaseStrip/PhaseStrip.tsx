import React from 'react';
import { Progress } from '@/components/ui/Progress/Progress';
import { Chip } from '@/components/ui/Chip/Chip';
import { PhaseKey } from '@/lib/types';
import { phaseTone, phaseLabel, pct } from '@/lib/utils';

interface PhaseStripProps {
  phase: PhaseKey;
  progress: number;
  dayRange: string;
  isActive: boolean;
  isSkipped?: boolean;
  onSwitch?: () => void;
  children?: React.ReactNode;
}

export function PhaseStrip({ phase, progress, dayRange, isActive, isSkipped, onSwitch, children }: PhaseStripProps) {
  const tone = phaseTone(phase);
  return (
    <div className={`phase-strip ${tone}`} style={{ opacity: isSkipped ? 0.5 : 1 }}>
      <div style={{ flex: 1 }}>
        <div className="row gap-2" style={{ marginBottom: 8 }}>
          <span className="h-3">{phaseLabel(phase)}</span>
          {isActive && <Chip variant="success" dot>Active</Chip>}
          {isSkipped && <Chip variant="outline">Skipped</Chip>}
        </div>
        <div className="label" style={{ marginBottom: 8 }}>{dayRange}</div>
        <Progress value={progress} tone={tone as 'power' | 'accel' | 'final'} thick />
        <div className="row gap-2" style={{ marginTop: 6 }}>
          <span className="muted" style={{ fontSize: 12 }}>{pct(progress)}% complete</span>
        </div>
        {children}
      </div>
      {!isActive && !isSkipped && onSwitch && (
        <button className="btn btn-sm" onClick={onSwitch} style={{ marginLeft: 16, flexShrink: 0 }}>
          Switch here
        </button>
      )}
    </div>
  );
}
