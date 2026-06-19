import { PhaseKey } from './types';

export function daysLeft(iso: string): number {
  const target = new Date(iso);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - now.getTime()) / 86400000);
}

export function pct(x: number): number {
  return Math.round(x * 100);
}

export function phaseLabel(p: PhaseKey): string {
  if (p === 'powerplay') return 'Powerplay';
  if (p === 'acceleration') return 'Acceleration';
  return 'Final Over';
}

export function phaseTone(p: PhaseKey): string {
  if (p === 'powerplay') return 'power';
  if (p === 'acceleration') return 'accel';
  return 'final';
}

export function phaseColor(p: PhaseKey): string {
  if (p === 'powerplay') return '#48aabe';
  if (p === 'acceleration') return '#ed9035';
  return '#573dab';
}

export function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function shortDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
}

export function avg(xs: number[]): number {
  if (!xs.length) return 0;
  return xs.reduce((a, b) => a + b, 0) / xs.length;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function addDays(iso: string, n: number): string {
  const d = new Date(iso);
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0];
}

export function today(): string {
  return new Date().toISOString().split('T')[0];
}

function lcg(seed: number) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff; };
}

export function seedHeatmap(bias: number, seed = 42): number[] {
  const rand = lcg(seed + Math.floor(bias * 100));
  const cells: number[] = [];
  for (let i = 0; i < 140; i++) {
    const r = rand();
    if (r > 0.6 + bias) cells.push(Math.floor(rand() * 3) + 2);
    else if (r > 0.3 + bias) cells.push(1);
    else cells.push(0);
  }
  return cells;
}

export function clusterLabel(key: string): string {
  const map: Record<string, string> = {
    dsa: 'DSA',
    dbms: 'DBMS',
    os: 'Operating Systems',
    networking: 'Networking',
    systemDesign: 'System Design',
  };
  return map[key] ?? key;
}

export function clusterShort(key: string): string {
  const map: Record<string, string> = {
    dsa: 'DSA',
    dbms: 'DBMS',
    os: 'OS',
    networking: 'Net',
    systemDesign: 'SysD',
  };
  return map[key] ?? key;
}
