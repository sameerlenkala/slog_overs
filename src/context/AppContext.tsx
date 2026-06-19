'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { SlogOverSession, SetupDraft, ModalState } from '@/lib/types';
import { mockSessions } from '@/data/mockData';

interface Tweaks {
  milestoneVariant: string;
  skillTreeVariant: string;
  heatmapPosition: string;
}

interface AppContextValue {
  user: { name: string; initials: string; email: string };
  sessions: SlogOverSession[];
  setSessions: (s: SlogOverSession[]) => void;
  updateSession: (id: string, patch: Partial<SlogOverSession>) => void;
  draft: SetupDraft | null;
  setDraft: (d: SetupDraft | null) => void;
  firstVisit: boolean;
  setFirstVisit: (v: boolean) => void;
  modal: ModalState;
  openModal: (m: ModalState) => void;
  closeModal: () => void;
  toast: string;
  showToast: (msg: string) => void;
  tweaks: Tweaks;
  setTweak: (key: keyof Tweaks, value: string) => void;
  quizDone: Record<string, boolean>;
  markQuizDone: (clusterId: string) => void;
  dismissedTasks: string[];
  dismissTask: (taskId: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [sessions, setSessions] = useState<SlogOverSession[]>(mockSessions);
  const [draft, setDraft] = useState<SetupDraft | null>(null);
  const [firstVisit, setFirstVisit] = useState(true);
  const [modal, setModal] = useState<ModalState>(null);
  const [toast, setToast] = useState('');
  const [tweaks, setTweaksState] = useState<Tweaks>({
    milestoneVariant: 'phases-cards',
    skillTreeVariant: 'branching',
    heatmapPosition: 'bottom',
  });
  const [quizDone, setQuizDone] = useState<Record<string, boolean>>({});
  const [dismissedTasks, setDismissedTasks] = useState<string[]>([]);

  const updateSession = useCallback((id: string, patch: Partial<SlogOverSession>) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, ...patch } : s));
  }, []);

  const openModal = useCallback((m: ModalState) => setModal(m), []);
  const closeModal = useCallback(() => setModal(null), []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  }, []);

  const setTweak = useCallback((key: keyof Tweaks, value: string) => {
    setTweaksState(prev => ({ ...prev, [key]: value }));
  }, []);

  const markQuizDone = useCallback((clusterId: string) => {
    setQuizDone(prev => ({ ...prev, [clusterId]: true }));
  }, []);

  const dismissTask = useCallback((taskId: string) => {
    setDismissedTasks(prev => [...prev, taskId]);
  }, []);

  return (
    <AppContext.Provider value={{
      user: { name: 'Sameer Lenkala', initials: 'SL', email: 'sameer@winnify.in' },
      sessions,
      setSessions,
      updateSession,
      draft,
      setDraft,
      firstVisit,
      setFirstVisit,
      modal,
      openModal,
      closeModal,
      toast,
      showToast,
      tweaks,
      setTweak,
      quizDone,
      markQuizDone,
      dismissedTasks,
      dismissTask,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
