'use client';

import React, { useEffect } from 'react';
import { IcoX } from '@/components/ui/Icons/Icons';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  size?: 'default' | 'lg';
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function Modal({ open, onClose, size = 'default', title, children, footer }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-scrim" onClick={onClose}>
      <div
        className={`modal ${size === 'lg' ? 'modal-lg' : ''}`}
        onClick={e => e.stopPropagation()}
      >
        {title && (
          <div className="modal-head row between">
            <span className="h-3">{title}</span>
            <button className="btn btn-ghost btn-sm" onClick={onClose} style={{ padding: '4px' }}>
              <IcoX />
            </button>
          </div>
        )}
        <div className="modal-pad">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}
