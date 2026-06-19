import React from 'react';

interface IcoProps {
  className?: string;
  style?: React.CSSProperties;
}

const svgProps = (className: string, style?: React.CSSProperties) => ({
  className,
  style,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '1.6',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

export function IcoHome({ className = 'nav-ico', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
      <path d="M9 21V12h6v9" />
    </svg>
  );
}

export function IcoSlogOvers({ className = 'nav-ico', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <rect x="2" y="3" width="6" height="18" rx="2" />
      <rect x="9" y="7" width="6" height="14" rx="2" />
      <rect x="16" y="11" width="6" height="10" rx="2" />
    </svg>
  );
}

export function IcoWinSpeak({ className = 'nav-ico', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  );
}

export function IcoFoundation({ className = 'nav-ico', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
      <line x1="12" y1="2" x2="12" y2="22" />
      <path d="M2 8.5l10 7 10-7" />
    </svg>
  );
}

export function IcoLibrary({ className = 'nav-ico', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </svg>
  );
}

export function IcoPlus({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function IcoChevronRight({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function IcoChevronDown({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function IcoArrowRight({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function IcoCheck({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function IcoX({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function IcoAlertCircle({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

export function IcoCalendar({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export function IcoClock({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export function IcoTarget({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

export function IcoZap({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

export function IcoBook({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </svg>
  );
}

export function IcoCode({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

export function IcoStar({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function IcoTrendingUp({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

export function IcoUpload({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polyline points="16 16 12 12 8 16" />
      <line x1="12" y1="12" x2="12" y2="21" />
      <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3" />
    </svg>
  );
}

export function IcoFile({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

export function IcoVideo({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polygon points="23 7 16 12 23 17 23 7" />
      <rect x="1" y="5" width="15" height="14" rx="2" />
    </svg>
  );
}

export function IcoMic({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
      <path d="M19 10v2a7 7 0 01-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );
}

export function IcoRefresh({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" />
    </svg>
  );
}

export function IcoTrash({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  );
}

export function IcoEdit({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

export function IcoInfo({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

export function IcoLayers({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

export function IcoActivity({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}

export function IcoDismiss({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  );
}

export function IcoFlag({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  );
}

export function IcoAward({ className = 'icon', style }: IcoProps) {
  return (
    <svg {...svgProps(className, style)}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}
