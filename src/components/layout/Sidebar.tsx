import { NavLink } from 'react-router-dom';
import { Home, Mic, Briefcase, Target, Zap, User, Map, LogOut, Code2, Video } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/home',              label: 'Home',           icon: Home },
  { to: '/home/winspeak',     label: 'WinSpeak',       icon: Mic },
  { to: '/home/drives',       label: 'Drives',         icon: Briefcase },
  { to: '/home/journey',      label: 'Journey',        icon: Map },
  { to: '/home/mocktest',     label: 'Mocktest Hub',   icon: Zap },
  { to: '/home/learning',     label: 'Slog Overs',     icon: Target },
  { to: '/home/profile',      label: 'Profile',        icon: User },
  { to: '/judge0',            label: 'DSA Practice',   icon: Code2 },
  { to: '/daily-co',          label: 'Global Connect', icon: Video },
];

export default function Sidebar() {
  const { user, signOut } = useAuth();

  return (
    <aside className="fixed top-14 left-0 bottom-0 w-[240px] border-r border-border/60 bg-white dark:bg-[#18181b] flex flex-col justify-between py-3 overflow-y-auto z-40 max-md:hidden">
      {/* Nav items */}
      <nav className="flex flex-col gap-0.5 px-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/home'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium transition-colors',
                isActive
                  ? 'bg-primary/[0.06] text-primary font-semibold border-l-2 border-primary -ml-px'
                  : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
              )
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="px-3 space-y-3">
        {/* User section */}
        <div className="border-t border-border/60 pt-3 flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-xs font-bold text-primary font-[family-name:var(--font-heading)] shrink-0">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium text-foreground truncate">{user?.name}</p>
          </div>
          <button
            onClick={signOut}
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer shrink-0"
            aria-label="Sign out"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
