'use client';

import { useState } from 'react';
import { DayViewTask } from '@/lib/types';
import { Chip } from '@/components/ui/Chip/Chip';
import { Button } from '@/components/ui/Button/Button';
import { IcoClock, IcoCheck, IcoDismiss, IcoChevronDown } from '@/components/ui/Icons/Icons';
import { todayTasks, rolledOverTasks } from '@/data/mockData';
import { useApp } from '@/context/AppContext';

interface TaskRowProps {
  task: DayViewTask;
  onDone: (id: string) => void;
  onDismiss: (id: string) => void;
}

function TaskRow({ task, onDone, onDismiss }: TaskRowProps) {
  return (
    <div className="card card-pad row between" style={{ gap: 16, opacity: task.done ? 0.5 : 1 }}>
      <div style={{ display: 'flex', gap: 12, flex: 1, alignItems: 'flex-start' }}>
        <button
          className="btn btn-sm"
          style={{ padding: 6, borderRadius: '50%', flexShrink: 0, background: task.done ? 'var(--ink-1)' : 'var(--surface-3)', color: task.done ? '#fff' : 'var(--ink-4)', border: 0 }}
          onClick={() => onDone(task.id)}
        >
          <IcoCheck className="icon" />
        </button>
        <div>
          <div style={{ fontWeight: 500, fontSize: 13.5, textDecoration: task.done ? 'line-through' : 'none', marginBottom: 4 }}>{task.title}</div>
          <div className="row gap-2">
            <Chip variant="outline">{task.cluster}</Chip>
            <span className="muted row gap-1" style={{ fontSize: 12 }}><IcoClock className="icon" />{task.est}</span>
            {task.rolledOver && <Chip variant="warn">Rolled over</Chip>}
          </div>
        </div>
      </div>
      <button className="btn btn-ghost btn-sm" style={{ padding: 6, flexShrink: 0 }} onClick={() => onDismiss(task.id)}>
        <IcoDismiss className="icon" />
      </button>
    </div>
  );
}

export function DayView() {
  const { dismissedTasks, dismissTask } = useApp();
  const [doneTasks, setDoneTasks] = useState<string[]>([]);
  const [showDismissed, setShowDismissed] = useState(false);

  const activeTasks = todayTasks.filter(t => !dismissedTasks.includes(t.id));
  const activeRolled = rolledOverTasks.filter(t => !dismissedTasks.includes(t.id));
  const dismissed = [...todayTasks, ...rolledOverTasks].filter(t => dismissedTasks.includes(t.id));

  function markDone(id: string) {
    setDoneTasks(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  const completedCount = activeTasks.filter(t => doneTasks.includes(t.id)).length;

  return (
    <div className="fade-in">
      <div className="row between" style={{ marginBottom: 20 }}>
        <div>
          <span className="h-3">Today&apos;s Tasks</span>
          <span className="muted" style={{ fontSize: 13, marginLeft: 10 }}>{completedCount}/{activeTasks.length} done</span>
        </div>
        <Chip variant="accent">{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</Chip>
      </div>

      {activeTasks.length === 0 ? (
        <div className="card card-pad" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div className="h-3" style={{ marginBottom: 8 }}>All done for today! 🎉</div>
          <p className="muted" style={{ fontSize: 13 }}>Come back tomorrow for your next set of tasks.</p>
        </div>
      ) : (
        <div className="col gap-2" style={{ marginBottom: 24 }}>
          {activeTasks.map(t => (
            <TaskRow
              key={t.id}
              task={{ ...t, done: doneTasks.includes(t.id) }}
              onDone={markDone}
              onDismiss={dismissTask}
            />
          ))}
        </div>
      )}

      {activeRolled.length > 0 && (
        <>
          <div className="label" style={{ marginBottom: 12 }}>Rolled over</div>
          <div className="col gap-2" style={{ marginBottom: 24 }}>
            {activeRolled.map(t => (
              <TaskRow
                key={t.id}
                task={{ ...t, done: doneTasks.includes(t.id) }}
                onDone={markDone}
                onDismiss={dismissTask}
              />
            ))}
          </div>
        </>
      )}

      {dismissed.length > 0 && (
        <div>
          <button className="btn btn-ghost btn-sm" onClick={() => setShowDismissed(v => !v)}>
            <IcoChevronDown className="icon" /> {dismissed.length} dismissed task{dismissed.length > 1 ? 's' : ''}
          </button>
          {showDismissed && (
            <div className="col gap-2" style={{ marginTop: 10, opacity: 0.5 }}>
              {dismissed.map(t => (
                <div key={t.id} className="card card-pad" style={{ fontSize: 13, color: 'var(--ink-3)', textDecoration: 'line-through' }}>{t.title}</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
