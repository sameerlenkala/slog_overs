import React from 'react';

interface BannerProps {
  variant: 'warn' | 'danger' | 'info';
  children: React.ReactNode;
}

export function Banner({ variant, children }: BannerProps) {
  return <div className={`banner ${variant}`}>{children}</div>;
}
