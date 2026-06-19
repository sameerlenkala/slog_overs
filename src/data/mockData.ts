import { SlogOverSession, DayViewTask, ClusterData, Round } from '@/lib/types';
import { seedHeatmap } from '@/lib/utils';

// Target dates relative to today (May 17, 2026)
const T30 = '2026-06-16';
const T11 = '2026-05-28';
const T_expired = '2026-05-15';

export const mockSessions: SlogOverSession[] = [
  {
    id: 's1',
    role: 'Full Stack Developer',
    company: 'Winnify',
    targetDate: T30,
    createdAt: '2026-05-01',
    status: 'active',
    activePhase: 'powerplay',
    rounds: [
      { id: 'r1', name: 'Online Assessment', kind: 'OA' },
      { id: 'r2', name: 'DSA Round', kind: 'Technical' },
      { id: 'r3', name: 'System Design', kind: 'Technical' },
      { id: 'r4', name: 'HR Round', kind: 'Behavioural' },
    ],
    phases: {
      powerplay: { start: 0, end: 15, progress: 0.42 },
      acceleration: { start: 15, end: 25, progress: 0 },
      finalOver: { start: 25, end: 30, progress: 0 },
    },
    foundation: {
      dsa: { progress: 0.42, lastActive: 'Today' },
      dbms: { progress: 0.18, lastActive: '3 days ago' },
      os: { progress: 0.05, lastActive: '1 week ago' },
      networking: { progress: 0, lastActive: 'Never' },
      systemDesign: { progress: 0.1, lastActive: '5 days ago' },
    },
    interviewPrep: { technical: 2, behavioural: 1 },
    resume: {
      uploaded: false,
      gaps: [],
    },
    heatmap: seedHeatmap(0.1, 1),
  },
  {
    id: 's2',
    role: 'AI/ML Engineer',
    company: 'Stripe',
    targetDate: T11,
    createdAt: '2026-05-07',
    status: 'active',
    activePhase: 'acceleration',
    rounds: [
      { id: 'r1', name: 'ML Theory Round', kind: 'Technical' },
      { id: 'r2', name: 'Coding Round', kind: 'Technical' },
      { id: 'r3', name: 'System Design', kind: 'Technical' },
      { id: 'r4', name: 'Behavioural', kind: 'Behavioural' },
    ],
    phases: {
      powerplay: { start: 0, end: 4, progress: 1.0 },
      acceleration: { start: 4, end: 10, progress: 0.56 },
      finalOver: { start: 10, end: 11, progress: 0 },
    },
    foundation: {
      dsa: { progress: 0.71, lastActive: 'Yesterday' },
      dbms: { progress: 0.45, lastActive: '2 days ago' },
      os: { progress: 0.33, lastActive: '3 days ago' },
      networking: { progress: 0.20, lastActive: '5 days ago' },
      systemDesign: { progress: 0.5, lastActive: 'Today' },
    },
    interviewPrep: { technical: 5, behavioural: 3 },
    resume: {
      uploaded: true,
      gaps: [
        { id: 'g1', text: 'Missing quantified impact in internship bullet points', status: 'resolved' },
        { id: 'g2', text: 'No mention of ML frameworks (PyTorch / TensorFlow) in skills', status: 'resolved' },
      ],
    },
    heatmap: seedHeatmap(-0.1, 2),
  },
  {
    id: 's3',
    role: 'Backend Engineer',
    company: 'PhonePe',
    targetDate: T_expired,
    createdAt: '2026-04-20',
    status: 'expired',
    activePhase: 'final-over',
    rounds: [
      { id: 'r1', name: 'DSA Round', kind: 'Technical' },
      { id: 'r2', name: 'Low Level Design', kind: 'Technical' },
      { id: 'r3', name: 'High Level Design', kind: 'Technical' },
      { id: 'r4', name: 'Managerial Round', kind: 'Behavioural' },
    ],
    phases: {
      powerplay: { start: 0, end: 12, progress: 1.0 },
      acceleration: { start: 12, end: 21, progress: 0.88 },
      finalOver: { start: 21, end: 25, progress: 0.4 },
    },
    foundation: {
      dsa: { progress: 0.88, lastActive: '3 days ago' },
      dbms: { progress: 0.75, lastActive: '1 week ago' },
      os: { progress: 0.6, lastActive: '1 week ago' },
      networking: { progress: 0.55, lastActive: '10 days ago' },
      systemDesign: { progress: 0.7, lastActive: '4 days ago' },
    },
    interviewPrep: { technical: 8, behavioural: 4 },
    resume: {
      uploaded: true,
      gaps: [
        { id: 'g1', text: 'Missing deployment metrics for backend services project', status: 'open' },
        { id: 'g2', text: 'No mention of Go or Rust experience despite listing it in skills', status: 'open' },
        { id: 'g3', text: 'Internship description too vague — no ownership statement', status: 'resolved' },
      ],
    },
    heatmap: seedHeatmap(0, 3),
  },
];

export const todayTasks: DayViewTask[] = [
  {
    id: 't1',
    title: 'Two Pointers & Sliding Window',
    meta: 'DSA · 4 problems',
    cluster: 'DSA',
    est: '45 min',
    priority: 1,
    done: false,
  },
  {
    id: 't2',
    title: 'DBMS Flashcard Review',
    meta: 'DBMS · Normalization + Indexes',
    cluster: 'DBMS',
    est: '20 min',
    priority: 2,
    done: false,
  },
  {
    id: 't3',
    title: 'Upload Resume',
    meta: 'Resume · Required for Final Over',
    cluster: 'Resume',
    est: '10 min',
    priority: 3,
    done: false,
  },
  {
    id: 't4',
    title: 'WinSpeak: Behavioural — Conflict Resolution',
    meta: 'Interview Prep · 2 questions',
    cluster: 'Interview',
    est: '30 min',
    priority: 4,
    done: false,
  },
];

export const rolledOverTasks: DayViewTask[] = [
  {
    id: 'ro1',
    title: 'Graph Traversal — BFS/DFS',
    meta: 'DSA · Rolled over from yesterday',
    cluster: 'DSA',
    est: '40 min',
    priority: 1,
    rolledOver: true,
    done: false,
  },
  {
    id: 'ro2',
    title: 'OS Process Scheduling',
    meta: 'OS · Rolled over 2 days',
    cluster: 'OS',
    est: '25 min',
    priority: 2,
    rolledOver: true,
    done: false,
  },
];

export const CLUSTER_DSA: ClusterData = {
  name: 'DSA',
  topics: [
    { id: 'arrays', name: 'Arrays', row: 0, col: 0, status: 'done' },
    { id: 'strings', name: 'Strings', row: 0, col: 1, status: 'done' },
    { id: 'hashing', name: 'Hashing', row: 0, col: 2, status: 'in-progress' },
    { id: 'two-ptr', name: 'Two Pointers', row: 1, col: 0, status: 'focus' },
    { id: 'sliding', name: 'Sliding Window', row: 1, col: 1, status: 'focus' },
    { id: 'binary-search', name: 'Binary Search', row: 1, col: 2, status: 'in-progress' },
    { id: 'recursion', name: 'Recursion', row: 2, col: 0, status: 'done' },
    { id: 'linked-list', name: 'Linked List', row: 2, col: 1, status: 'todo' },
    { id: 'stacks', name: 'Stacks & Queues', row: 2, col: 2, status: 'todo' },
    { id: 'trees', name: 'Trees', row: 3, col: 0, status: 'todo' },
    { id: 'graphs', name: 'Graphs', row: 3, col: 1, status: 'todo' },
    { id: 'dp', name: 'Dynamic Programming', row: 3, col: 2, status: 'todo' },
    { id: 'heaps', name: 'Heaps', row: 4, col: 0, status: 'todo' },
    { id: 'tries', name: 'Tries', row: 4, col: 1, status: 'todo' },
  ],
  edges: [
    ['arrays', 'two-ptr'],
    ['arrays', 'sliding'],
    ['arrays', 'hashing'],
    ['strings', 'two-ptr'],
    ['strings', 'hashing'],
    ['hashing', 'binary-search'],
    ['two-ptr', 'linked-list'],
    ['recursion', 'trees'],
    ['recursion', 'linked-list'],
    ['linked-list', 'stacks'],
    ['stacks', 'trees'],
    ['binary-search', 'trees'],
    ['trees', 'graphs'],
    ['trees', 'heaps'],
    ['trees', 'tries'],
    ['graphs', 'dp'],
  ],
};

export const defaultRounds: Record<string, { name: string; kind: 'OA' | 'Technical' | 'Behavioural' }[]> = {
  'Full Stack Developer': [
    { name: 'Online Assessment', kind: 'OA' },
    { name: 'DSA Round', kind: 'Technical' },
    { name: 'System Design', kind: 'Technical' },
    { name: 'HR Round', kind: 'Behavioural' },
  ],
  'Frontend Developer': [
    { name: 'Online Assessment', kind: 'OA' },
    { name: 'JavaScript Deep Dive', kind: 'Technical' },
    { name: 'System Design (Frontend)', kind: 'Technical' },
    { name: 'Culture Fit', kind: 'Behavioural' },
  ],
  'Backend Developer': [
    { name: 'Online Assessment', kind: 'OA' },
    { name: 'DSA Round', kind: 'Technical' },
    { name: 'Low Level Design', kind: 'Technical' },
    { name: 'High Level Design', kind: 'Technical' },
    { name: 'Managerial Round', kind: 'Behavioural' },
  ],
  'AI/ML Engineer': [
    { name: 'ML Theory Round', kind: 'Technical' },
    { name: 'Coding Round', kind: 'Technical' },
    { name: 'System Design', kind: 'Technical' },
    { name: 'Behavioural', kind: 'Behavioural' },
  ],
  'Data Engineer': [
    { name: 'SQL Round', kind: 'Technical' },
    { name: 'Pipeline Design', kind: 'Technical' },
    { name: 'Behavioural', kind: 'Behavioural' },
  ],
  'Graduate Engineer Trainee': [
    { name: 'Online Assessment', kind: 'OA' },
    { name: 'Technical Interview', kind: 'Technical' },
    { name: 'HR Interview', kind: 'Behavioural' },
  ],
};

export function getDefaultRounds(role: string): Round[] {
  const raw = defaultRounds[role] ?? [
    { name: 'Technical Round', kind: 'Technical' as const },
    { name: 'HR Round', kind: 'Behavioural' as const },
  ];
  return raw.map((r, i) => ({ ...r, id: `r${i + 1}` }));
}
