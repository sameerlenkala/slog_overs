import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  FileText, 
  ClipboardList, 
  Users,
  BookOpen,
  BarChart3,
  MessageSquare,
  Settings,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/academic/faculty', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/academic/faculty/courses', label: 'My Courses', icon: BookOpen },
  { to: '/academic/faculty/lectures', label: 'Lectures', icon: Calendar },
  { to: '/academic/faculty/resources', label: 'Resources', icon: FileText, badge: 3 },
  { to: '/academic/faculty/quizzes', label: 'Quizzes', icon: ClipboardList },
  { to: '/academic/faculty/attendance', label: 'Attendance', icon: Users, badge: 2 },
  { to: '/academic/faculty/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/academic/faculty/doubts', label: 'Doubts', icon: MessageSquare },
  { to: '/academic/faculty/settings', label: 'Settings', icon: Settings },
];

export default function FacultySidebar() {
  const user = { name: 'Dr. Amit Singh', role: 'Faculty' };

  return (
    <aside className="fixed top-14 left-0 bottom-0 w-[240px] border-r border-border/60 bg-white dark:bg-[#18181b] flex flex-col justify-between py-3 overflow-y-auto z-40 max-md:hidden">
      {/* Nav items */}
      <nav className="flex flex-col gap-0.5 px-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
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
            <span className="flex-1">{item.label}</span>
            {item.badge && (
              <span className="px-1.5 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200 text-[10px] font-bold rounded">
                {item.badge}
              </span>
            )}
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
            <p className="text-[10px] text-muted-foreground truncate">{user?.role}</p>
          </div>
          <button
            onClick={() => window.location.href = '/signin'}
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
