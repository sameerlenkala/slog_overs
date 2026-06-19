export type SessionStatus = 'active' | 'expired' | 'archived';
export type PhaseKey = 'powerplay' | 'acceleration' | 'final-over';
export type TopicStatus = 'done' | 'in-progress' | 'focus' | 'todo';
export type ClusterKey = 'dsa' | 'dbms' | 'os' | 'networking' | 'systemDesign';

export interface SessionPhase {
  start: number;   // day number from session start
  end: number;
  progress: number; // 0–1
  skipped?: boolean;
}

export interface Round {
  id: string;
  name: string;
  kind: 'OA' | 'Technical' | 'Behavioural';
}

export interface ResumeGap {
  id: string;
  text: string;
  status: 'open' | 'resolved';
}

export interface FoundationClusterProgress {
  progress: number; // 0–1
  lastActive: string; // relative string e.g. "2 days ago"
}

export interface SlogOverSession {
  id: string;
  role: string;
  company: string;
  targetDate: string;  // ISO date string
  createdAt: string;
  status: SessionStatus;
  activePhase: PhaseKey;
  rounds: Round[];
  phases: {
    powerplay: SessionPhase;
    acceleration: SessionPhase;
    finalOver: SessionPhase;
  };
  foundation: {
    dsa: FoundationClusterProgress;
    dbms: FoundationClusterProgress;
    os: FoundationClusterProgress;
    networking: FoundationClusterProgress;
    systemDesign: FoundationClusterProgress;
  };
  interviewPrep: {
    technical: number;
    behavioural: number;
  };
  resume: {
    uploaded: boolean;
    gaps: ResumeGap[];
  };
  heatmap: number[]; // 140 values (20 cols × 7 rows), each 0–4
  closedReason?: string;
  closedAt?: string;
}

export interface DayViewTask {
  id: string;
  title: string;
  meta: string;
  cluster: string;
  est: string;
  priority: number;
  done?: boolean;
  dismissed?: boolean;
  rolledOver?: boolean;
}

export interface TopicNode {
  id: string;
  name: string;
  row: number;
  col: number;
  status: TopicStatus;
  selfMarked?: boolean;
}

export interface ClusterData {
  name: string;
  topics: TopicNode[];
  edges: [string, string][];
}

export interface QuizQuestion {
  id: string;
  q: string;
  choices: string[];
  answer: number;
}

export interface SetupDraft {
  role: string;
  company: string;
  targetDate: string;
  rounds?: Round[];
}

export type ModalState =
  | null
  | { kind: 'empty-state' }
  | { kind: 'mark-complete'; sid: string }
  | { kind: 'extend'; sid: string }
  | { kind: 'duplicate'; role: string; onContinue: () => void }
  | { kind: 'low-completion'; from: PhaseKey; to: PhaseKey; sid: string; fcPct: number; onConfirm: () => void };
