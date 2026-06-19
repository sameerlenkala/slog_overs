'use client';

import { AppProvider, useApp } from '@/context/AppContext';
import { Sidebar } from '@/components/shell/Sidebar/Sidebar';
import { Toast } from '@/components/ui/Toast/Toast';
import { Modal } from '@/components/ui/Modal/Modal';
import { EmptyStateModal } from '@/components/modals/EmptyStateModal';
import { MarkCompleteModal } from '@/components/modals/MarkCompleteModal';
import { ExtendDateModal } from '@/components/modals/ExtendDateModal';
import { DuplicateRoleModal } from '@/components/modals/DuplicateRoleModal';
import { LowCompletionModal } from '@/components/modals/LowCompletionModal';

function ModalRouter() {
  const { modal, closeModal } = useApp();
  if (!modal) return null;
  if (modal.kind === 'empty-state') return <EmptyStateModal onClose={closeModal} />;
  if (modal.kind === 'mark-complete') return <MarkCompleteModal sid={modal.sid} onClose={closeModal} />;
  if (modal.kind === 'extend') return <ExtendDateModal sid={modal.sid} onClose={closeModal} />;
  if (modal.kind === 'duplicate') return (
    <DuplicateRoleModal role={modal.role} onClose={closeModal} onContinue={modal.onContinue} />
  );
  if (modal.kind === 'low-completion') return (
    <LowCompletionModal
      from={modal.from}
      to={modal.to}
      fcPct={modal.fcPct}
      onClose={closeModal}
      onConfirm={modal.onConfirm}
    />
  );
  return null;
}

function ShellInner({ children }: { children: React.ReactNode }) {
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        {children}
      </main>
      <ModalRouter />
      <Toast />
    </div>
  );
}

export default function ShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <ShellInner>{children}</ShellInner>
    </AppProvider>
  );
}
