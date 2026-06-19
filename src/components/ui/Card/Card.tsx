import React from 'react';

interface CardProps {
  hover?: boolean;
  pad?: boolean;
  tint?: 'power' | 'accel' | 'final' | null;
  onClick?: () => void;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

export function Card({ hover, pad, tint, onClick, children, style, className = '' }: CardProps) {
  const tintClass = tint ? `tint-${tint}` : '';
  const hoverClass = hover ? 'card-hover' : '';
  const padClass = pad ? 'card-pad' : '';
  return (
    <div
      className={`card ${hoverClass} ${padClass} ${tintClass} ${className}`.trim()}
      onClick={onClick}
      style={{ ...(onClick ? { cursor: 'pointer' } : {}), ...style }}
    >
      {children}
    </div>
  );
}
