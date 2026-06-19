'use client';

import { useApp } from '@/context/AppContext';
import { IcoCheck } from '@/components/ui/Icons/Icons';

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className="toast">
      <IcoCheck />
      {toast}
    </div>
  );
}
