import React from 'react';

type ChipVariant = 'default' | 'outline' | 'accent' | 'power' | 'accel' | 'final' | 'success' | 'warn' | 'danger';

export interface ChipProps {
  variant?: ChipVariant;
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const variantMap: Record<ChipVariant, string> = {
  default: '',
  outline: 'chip-outline',
  accent: 'chip-accent',
  power: 'chip-power',
  accel: 'chip-accel',
  final: 'chip-final',
  success: 'chip-success',
  warn: 'chip-warn',
  danger: 'chip-danger',
};

export function Chip({ variant = 'default', dot, children, className = '', style }: ChipProps) {
  return (
    <span className={`chip ${variantMap[variant]} ${className}`.trim()} style={style}>
      {dot && <span className="chip-dot" />}
      {children}
    </span>
  );
}

import { PhaseKey } from '@/lib/types';
import { phaseTone, phaseLabel } from '@/lib/utils';

export function PhaseChip({ phase }: { phase: PhaseKey }) {
  const tone = phaseTone(phase) as ChipVariant;
  return (
    <Chip variant={tone} dot>
      {phaseLabel(phase)}
    </Chip>
  );
}
