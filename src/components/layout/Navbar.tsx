import { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import {
  Bell, Search, ChevronDown, User, Settings, HelpCircle, LogOut, Sun, Moon, X,
  Home, Mic, Briefcase, Target, ClipboardList, Zap, BookOpen, CalendarDays, FileText, BarChart3, GraduationCap,
} from 'lucide-react';
import logo from '@/assets/winnify-logo.png';

/* ── Search items ─────────────────────────────────────────────── */
interface SearchItem {
  label: string;
  path: string;
  icon: typeof Home;
  category: string;
}

const searchItems: SearchItem[] = [
  { label: 'Home', path: '/home', icon: Home, category: 'Pages' },
  { label: 'Academic LMS', path: '/academic', icon: GraduationCap, category: 'Pages' },
  { label: 'WinSpeak', path: '/home/winspeak', icon: Mic, category: 'Pages' },
  { label: 'Campus Drives', path: '/home/drives', icon: Briefcase, category: 'Pages' },
  { label: 'Journey', path: '/home/journey', icon: Target, category: 'Pages' },
  { label: 'Assessments', path: '/home/assessments', icon: ClipboardList, category: 'Pages' },
  { label: 'Mocktest Hub', path: '/home/mocktest', icon: Zap, category: 'Pages' },
  { label: 'Slog Overs', path: '/home/90-day-plan', icon: CalendarDays, category: 'Pages' },
  { label: 'Courses', path: '/home/courses', icon: BookOpen, category: 'Pages' },
  { label: 'Profile', path: '/home/profile', icon: User, category: 'Pages' },
  { label: 'Resume Builder', path: '/home/resume', icon: FileText, category: 'Pages' },
  { label: 'Notifications', path: '/home/notifications', icon: Bell, category: 'Pages' },
  { label: 'Settings', path: '/home/settings', icon: Settings, category: 'Pages' },
  { label: 'Help & Support', path: '/home/support', icon: HelpCircle, category: 'Pages' },
  { label: 'Aptitude Tests', path: '/home/mocktest/aptitude', icon: Zap, category: 'Mocktest' },
  { label: 'Technical Tests', path: '/home/mocktest/technical', icon: Zap, category: 'Mocktest' },
  { label: 'Company OA', path: '/home/mocktest/company-oa', icon: Briefcase, category: 'Mocktest' },
  { label: 'WinSpeak Challenge', path: '/home/winspeak/challenge', icon: Mic, category: 'WinSpeak' },
  { label: 'WinSpeak Leaderboard', path: '/home/winspeak/leaderboard', icon: BarChart3, category: 'WinSpeak' },
  { label: 'WinSpeak Practice', path: '/home/winspeak/practice', icon: Mic, category: 'WinSpeak' },
  { label: 'Score Dashboard', path: '/home/winspeak/scores', icon: BarChart3, category: 'WinSpeak' },
  { label: 'Badges', path: '/home/profile/badges', icon: Target, category: 'Profile' },
  { label: 'AI Chat', path: '/home/ai-chat', icon: Mic, category: 'Pages' },
  { label: 'Revision Course', path: '/home/90-day-plan/revision', icon: BookOpen, category: 'Slog Overs' },
];

export default function Navbar() {
  const { isAuthenticated, user, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Keyboard shortcut: Cmd/Ctrl + K to open search
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus input when search opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
      setSearchQuery('');
      setSelectedIndex(0);
    }
  }, [searchOpen]);

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return searchItems.slice(0, 8);
    const q = searchQuery.toLowerCase();
    return searchItems.filter((item) =>
      item.label.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Reset selected index when results change
  useEffect(() => { setSelectedIndex(0); }, [filteredItems]);

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filteredItems.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
      navigate(filteredItems[selectedIndex].path);
      setSearchOpen(false);
    }
  };

  const handleSelectItem = (path: string) => {
    navigate(path);
    setSearchOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 h-14 border-b border-border/60 bg-white dark:bg-[#18181b]">
        <div className="flex h-full items-center">
          {/* Left: Logo area */}
          <div className="w-[240px] shrink-0 flex items-center h-full max-md:w-auto overflow-hidden border-r border-border/60">
            <Link to="/" className="flex items-center w-full h-full">
              <img src={logo} alt="Winnify" className="w-full h-full object-cover" />
            </Link>
          </div>

          {/* Center + Right */}
          <div className="flex-1 flex items-center justify-between px-6">
            {/* Search bar trigger */}
            <div className="flex items-center flex-1">
              {isAuthenticated && (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="flex items-center gap-2 h-8 px-3 rounded-lg border border-border/60 bg-muted/30 text-muted-foreground hover:bg-muted/60 transition-colors cursor-pointer max-w-xs w-full"
                >
                  <Search className="h-3.5 w-3.5 shrink-0" />
                  <span className="text-xs flex-1 text-left">Search pages...</span>
                  <kbd className="hidden sm:inline-flex h-5 items-center gap-0.5 rounded border border-border/80 bg-muted px-1.5 text-[10px] font-medium text-muted-foreground">
                    ⌘K
                  </kbd>
                </button>
              )}
            </div>

            {/* Right actions */}
            {isAuthenticated ? (
              <div className="flex items-center">
                <Link to="/home/notifications" className="relative flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors" aria-label="Notifications">
                  <Bell className="h-[15px] w-[15px]" />
                  <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-w-red" />
                </Link>

                <button
                  onClick={toggleTheme}
                  className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {theme === 'dark' ? <Sun className="h-[15px] w-[15px]" /> : <Moon className="h-[15px] w-[15px]" />}
                </button>

                <div className="mx-3 h-5 w-px bg-border/80" />

                {/* User dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 rounded-md px-1.5 py-1 hover:bg-muted transition-colors cursor-pointer"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary font-[family-name:var(--font-heading)]">
                      {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden text-[13px] font-medium text-foreground sm:inline">
                      {user?.name}
                    </span>
                    <ChevronDown className={`h-3 w-3 text-muted-foreground transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 top-full mt-1 w-56 rounded-lg border border-border bg-card shadow-lg py-1 z-50">
                      <div className="px-3 py-2.5 border-b border-border/60">
                        <p className="text-sm font-semibold font-[family-name:var(--font-heading)]">{user?.name}</p>
                        <p className="text-xs text-muted-foreground">{user?.email}</p>
                      </div>
                      <div className="py-1">
                        <Link to="/home/profile" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-foreground hover:bg-muted transition-colors">
                          <User className="h-4 w-4 text-muted-foreground" /> Profile
                        </Link>
                        <Link to="/home/notifications" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-foreground hover:bg-muted transition-colors">
                          <Bell className="h-4 w-4 text-muted-foreground" /> Notifications
                        </Link>
                        <Link to="/home/support" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-foreground hover:bg-muted transition-colors">
                          <HelpCircle className="h-4 w-4 text-muted-foreground" /> Help & Support
                        </Link>
                        <Link to="/home/settings" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-foreground hover:bg-muted transition-colors">
                          <Settings className="h-4 w-4 text-muted-foreground" /> Settings
                        </Link>
                      </div>
                      <div className="border-t border-border/60 py-1">
                        <button onClick={() => { signOut(); setDropdownOpen(false); }} className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-w-red hover:bg-muted transition-colors w-full cursor-pointer">
                          <LogOut className="h-4 w-4" /> Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={toggleTheme} className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
                  {theme === 'dark' ? <Sun className="h-[15px] w-[15px]" /> : <Moon className="h-[15px] w-[15px]" />}
                </button>
                <Link to="/signin" className="px-3 py-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md">Log In</Link>
                <Link to="/signup" className="px-4 py-1.5 text-[13px] font-semibold text-white bg-primary rounded-md hover:opacity-90 transition-opacity font-[family-name:var(--font-heading)]">Join for Free</Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ── Search Modal (Command Palette) ────────────────────── */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />

          {/* Panel */}
          <div ref={searchRef} className="relative w-full max-w-lg rounded-xl border border-border bg-card shadow-2xl overflow-hidden">
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 border-b border-border">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search pages, features, settings..."
                className="flex-1 h-12 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-muted-foreground hover:text-foreground cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
              )}
              <kbd className="hidden sm:inline-flex h-5 items-center rounded border border-border/80 bg-muted px-1.5 text-[10px] font-medium text-muted-foreground">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto py-2">
              {filteredItems.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <p className="text-sm text-muted-foreground">No results for "{searchQuery}"</p>
                </div>
              ) : (
                filteredItems.map((item, i) => (
                  <button
                    key={item.path}
                    onClick={() => handleSelectItem(item.path)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer ${
                      i === selectedIndex ? 'bg-primary/8 text-primary' : 'text-foreground hover:bg-muted/60'
                    }`}
                  >
                    <item.icon className={`h-4 w-4 shrink-0 ${i === selectedIndex ? 'text-primary' : 'text-muted-foreground'}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.label}</p>
                    </div>
                    <span className="text-[10px] text-muted-foreground shrink-0">{item.category}</span>
                  </button>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-border text-[10px] text-muted-foreground">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><kbd className="rounded border border-border/80 bg-muted px-1">↑↓</kbd> Navigate</span>
                <span className="flex items-center gap-1"><kbd className="rounded border border-border/80 bg-muted px-1">↵</kbd> Open</span>
              </div>
              <span className="flex items-center gap-1"><kbd className="rounded border border-border/80 bg-muted px-1">ESC</kbd> Close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
