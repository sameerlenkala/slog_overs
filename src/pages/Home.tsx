import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, Briefcase, Mic, Zap, Users, User, Map, BookOpen, FileText, Rocket } from 'lucide-react';
import { type LucideIcon } from 'lucide-react';

/* ---------- data ---------- */

const driveResults = [
  { id: 1, tag: 'Result', tagColor: '#573DAB', borderColor: '#573DAB', title: 'You cleared Google OA Round!', subtitle: 'Online Assessment — Round 1 Cleared' },
  { id: 2, tag: 'Score', tagColor: '#48AABE', borderColor: '#48AABE', title: 'TCS NQT Aptitude — 82%', subtitle: 'National Qualifier Test — Above Cutoff' },
  { id: 3, tag: 'Passed', tagColor: '#88B033', borderColor: '#88B033', title: 'Infosys InfyTQ Cleared', subtitle: 'Certification Exam — Qualified' },
];

interface ChallengeItem {
  id: number;
  title: string;
  desc: string;
  icon: LucideIcon;
  time: string;
  color: string;
  link: string;
}

const dailyChallenges: ChallengeItem[] = [
  { id: 1, title: 'Daily Business Challenge', desc: "Test your business acumen with today's scenario", icon: Briefcase, time: '14h left', color: '#573DAB', link: '/home/mocktest' },
  { id: 2, title: 'WinSpeak Challenge', desc: 'Improve your communication skills daily', icon: Mic, time: '14h left', color: '#EA446B', link: '/home/winspeak/challenge' },
];

interface EssentialItem {
  id: number;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  color: string;
  link: string;
}

const essentials: EssentialItem[] = [
  { id: 1, title: 'Mocktest Hub', subtitle: 'Practice · Identify gaps · Improve', icon: Zap, color: '#F59E0B', link: '/home/mocktest' },
  { id: 2, title: 'Career Radar', subtitle: 'See how they made it.', icon: Users, color: '#48AABE', link: '/home/drives' },
];

interface QuickAccessItem {
  id: number;
  label: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  link: string;
}

const quickAccess: QuickAccessItem[] = [
  { id: 1, label: 'My Profile', icon: User, color: 'text-w-purple', bg: 'bg-w-purple/8', link: '/home/profile' },
  { id: 2, label: 'ACTIVA Roadmap', icon: Map, color: 'text-w-blue', bg: 'bg-w-blue/8', link: '/home/journey' },
  { id: 3, label: 'Course Library', icon: BookOpen, color: 'text-w-green', bg: 'bg-w-green/8', link: '/home/courses' },
  { id: 4, label: 'Resume Builder', icon: FileText, color: 'text-w-orange', bg: 'bg-w-orange/8', link: '/home/profile' },
  { id: 5, label: 'Mocktest Hub', icon: Zap, color: 'text-w-amber', bg: 'bg-w-amber/8', link: '/home/mocktest' },
];

const upcomingDrives = [
  { id: 1, company: 'Google', role: 'SDE Intern', date: 'May 2, 2026', status: 'Eligible', variant: 'success' as const },
  { id: 2, company: 'Microsoft', role: 'SWE Intern', date: 'May 5, 2026', status: 'Eligible', variant: 'success' as const },
  { id: 3, company: 'Amazon', role: 'SDE-1', date: 'May 8, 2026', status: 'Apply Now', variant: 'warning' as const },
  { id: 4, company: 'TCS', role: 'Digital', date: 'May 10, 2026', status: 'Closing Soon', variant: 'destructive' as const },
];

/* ---------- component ---------- */

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Hero Banner — shorter, subtler */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-w-purple to-w-indigo px-6 py-5 text-white">
        <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-white/5 blur-3xl" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-sm font-extrabold font-[family-name:var(--font-heading)]">
              {user?.name?.charAt(0).toUpperCase() || 'W'}
            </div>
            <div>
              <h1 className="text-xl font-bold font-[family-name:var(--font-heading)]">Hey, {user?.name || 'Champion'}</h1>
              <p className="text-sm opacity-75">Time to shine</p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-sm">
            <div className="flex items-center gap-1.5">
              <span className="font-bold font-[family-name:var(--font-heading)]">12</span>
              <span className="opacity-70">Open Drives</span>
            </div>
            <Separator orientation="vertical" className="h-4 bg-white/25" />
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-w-red font-[family-name:var(--font-heading)]">1</span>
              <span className="opacity-70">Closing &lt;24h</span>
            </div>
            <Separator orientation="vertical" className="h-4 bg-white/25" />
            <div className="flex items-center gap-1.5">
              <span className="font-bold font-[family-name:var(--font-heading)]">4</span>
              <span className="opacity-70">Eligible</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Results — white cards with colored left border */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold font-[family-name:var(--font-heading)]">Recent Results</h2>
          <Link to="/home/drives">
            <Button variant="link" size="sm" className="text-primary text-xs">View All <ArrowRight className="ml-1 h-3 w-3" /></Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {driveResults.map((r) => (
            <Link key={r.id} to={`/home/drives/${r.id}`}>
              <Card className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex gap-3" style={{ borderLeft: `3px solid ${r.borderColor}` }}>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: r.tagColor }} />
                      <span className="text-[11px] font-medium text-muted-foreground">{r.tag}</span>
                    </div>
                    <h3 className="text-sm font-semibold font-[family-name:var(--font-heading)] mb-0.5 truncate">{r.title}</h3>
                    <p className="text-xs text-muted-foreground">{r.subtitle}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Challenges + Essentials */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Challenges */}
        <section>
          <h2 className="text-base font-bold font-[family-name:var(--font-heading)] mb-4">Daily Challenges</h2>
          <div className="space-y-3">
            {dailyChallenges.map((ch) => (
              <Link key={ch.id} to={ch.link} className="block">
                <Card className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4 flex items-start gap-3">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-lg shrink-0 mt-0.5"
                      style={{ backgroundColor: `${ch.color}12`, color: ch.color }}
                    >
                      <ch.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <h3 className="text-sm font-semibold font-[family-name:var(--font-heading)]">{ch.title}</h3>
                        <span className="text-[11px] text-muted-foreground shrink-0 ml-2">{ch.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{ch.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Essentials */}
        <section>
          <h2 className="text-base font-bold font-[family-name:var(--font-heading)] mb-4">Essentials</h2>
          <div className="space-y-3">
            {essentials.map((e) => (
              <Link key={e.id} to={e.link} className="block">
                <Card className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-lg shrink-0"
                      style={{ backgroundColor: `${e.color}12`, color: e.color }}
                    >
                      <e.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold font-[family-name:var(--font-heading)]">{e.title}</h3>
                      <p className="text-xs text-muted-foreground">{e.subtitle}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Career Journey CTA — outlined card with gradient border */}
      <div className="rounded-2xl p-px bg-gradient-to-r from-w-purple to-w-indigo">
        <div className="rounded-[15px] bg-card px-6 py-5 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold font-[family-name:var(--font-heading)] text-foreground mb-1">Your Career Journey</h3>
            <p className="text-sm text-muted-foreground mb-3">Discover your personalized roadmap to success</p>
            <Link to="/home/journey">
              <Button size="sm">
                Explore Journey <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </Link>
          </div>
          <Rocket className="h-8 w-8 text-w-purple/30 shrink-0 hidden sm:block" />
        </div>
      </div>

      {/* Quick Access — smaller icons, muted colors */}
      <section>
        <h2 className="text-base font-bold font-[family-name:var(--font-heading)] mb-4">Quick Access</h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {quickAccess.map((q) => (
            <Link key={q.id} to={q.link} className="flex flex-col items-center gap-1.5 min-w-[72px] hover:-translate-y-0.5 transition-transform">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${q.bg} ${q.color}`}>
                <q.icon className="h-4 w-4" />
              </div>
              <span className="text-[11px] font-medium text-muted-foreground whitespace-nowrap">{q.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Upcoming Drives Table */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold font-[family-name:var(--font-heading)]">Upcoming Drives</h2>
          <Link to="/home/drives">
            <Button variant="link" size="sm" className="text-primary text-xs">See All <ArrowRight className="ml-1 h-3 w-3" /></Button>
          </Link>
        </div>
        <Card>
          <CardContent className="p-0">
            {upcomingDrives.map((d, i) => (
              <Link key={d.id} to={`/home/drives/${d.id}`} className="block">
                <div className={`grid grid-cols-[2fr_1fr_auto] items-center px-5 py-3 cursor-pointer hover:bg-muted/40 transition-colors ${i < upcomingDrives.length - 1 ? 'border-b border-border/60' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-xs font-bold text-primary font-[family-name:var(--font-heading)]">
                      {d.company.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold font-[family-name:var(--font-heading)]">{d.company}</p>
                      <p className="text-xs text-muted-foreground">{d.role}</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground text-center hidden sm:block">{d.date}</span>
                  <Badge variant={d.variant}>{d.status}</Badge>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
