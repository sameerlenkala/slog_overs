import { Round, SlogOverSession, PhaseKey } from './types';
import { addDays, seedHeatmap, today } from './utils';

interface PhaseSplit {
  powerplay: number;
  acceleration: number;
  finalOver: number;
  skipPowerplay: boolean;
}

export function planShapeForDays(days: number): PhaseSplit {
  if (days < 14) {
    return { powerplay: 0, acceleration: Math.round(days * 0.65), finalOver: Math.round(days * 0.35), skipPowerplay: true };
  } else if (days <= 21) {
    const po = Math.round(days * 0.5);
    const fo = Math.max(3, Math.round(days * 0.15));
    return { powerplay: po, acceleration: days - po - fo, finalOver: fo, skipPowerplay: false };
  } else {
    const po = Math.round(days * 0.5);
    const fo = Math.max(4, Math.round(days * 0.15));
    return { powerplay: po, acceleration: days - po - fo, finalOver: fo, skipPowerplay: false };
  }
}

export function generatePlanShape(
  role: string,
  company: string,
  targetDate: string,
  rounds: Round[]
): Partial<SlogOverSession> {
  const start = today();
  const daysTotal = Math.round((new Date(targetDate).getTime() - new Date(start).getTime()) / 86400000);
  const split = planShapeForDays(daysTotal);

  const powerplayEnd = split.skipPowerplay ? 0 : split.powerplay;
  const accelStart = powerplayEnd;
  const accelEnd = accelStart + split.acceleration;
  const finalStart = accelEnd;

  const activePhase: PhaseKey = split.skipPowerplay ? 'acceleration' : 'powerplay';

  return {
    createdAt: start,
    targetDate,
    role,
    company,
    rounds,
    status: 'active',
    activePhase,
    phases: {
      powerplay: {
        start: 0,
        end: powerplayEnd,
        progress: 0,
        skipped: split.skipPowerplay,
      },
      acceleration: {
        start: accelStart,
        end: accelEnd,
        progress: 0,
      },
      finalOver: {
        start: finalStart,
        end: daysTotal,
        progress: 0,
      },
    },
    foundation: {
      dsa: { progress: 0, lastActive: 'Never' },
      dbms: { progress: 0, lastActive: 'Never' },
      os: { progress: 0, lastActive: 'Never' },
      networking: { progress: 0, lastActive: 'Never' },
      systemDesign: { progress: 0, lastActive: 'Never' },
    },
    interviewPrep: { technical: 0, behavioural: 0 },
    resume: { uploaded: false, gaps: [] },
    heatmap: seedHeatmap(0.2),
  };
}
