'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IcoHome, IcoSlogOvers, IcoWinSpeak, IcoFoundation, IcoLibrary } from '@/components/ui/Icons/Icons';

const navItems = [
  { href: '/home', label: 'Home', Icon: IcoHome },
  { href: '/slog-overs', label: 'Slog Overs', Icon: IcoSlogOvers },
  { href: '/winspeak', label: 'WinSpeak', Icon: IcoWinSpeak },
  { href: '/foundation', label: 'Foundation', Icon: IcoFoundation },
  { href: '/library', label: 'Role Library', Icon: IcoLibrary },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="mark" />
        <span className="name">Winnify</span>
        <span className="ws">v2</span>
      </div>

      <div className="nav-section">Prep</div>
      <nav className="nav">
        {navItems.map(({ href, label, Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/') || (href === '/slog-overs' && pathname.startsWith('/slog-overs'));
          return (
            <Link key={href} href={href} className={active ? 'active' : ''}>
              <Icon />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-spacer" />

      <div className="user-card">
        <div className="user-avatar">SL</div>
        <div>
          <div className="user-name">Sameer Lenkala</div>
          <div className="user-meta">B.Tech CSE · 2026</div>
        </div>
      </div>
    </aside>
  );
}
