import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  CalendarDays, Mic, ClipboardList, FileText, Building2, BarChart3,
  CheckCircle, ArrowRight, Star, Users, BookOpen, Zap, Target, TrendingUp,
} from 'lucide-react';

const stats = [
  { value: '50K+', label: 'Students Placed' },
  { value: '200+', label: 'Partner Companies' },
  { value: '92%', label: 'Placement Rate' },
  { value: '4.8', label: 'Student Rating', icon: Star },
];

const features = [
  {
    icon: CalendarDays,
    title: 'Slog Overs Plan',
    description: 'AI-generated personalized roadmap from revision to placement readiness. Track milestones, scores, and progress daily.',
    color: '#573DAB',
  },
  {
    icon: Mic,
    title: 'WinSpeak Communication',
    description: 'Practice speaking skills with AI-powered recording, scoring across 6 dimensions, and personalized coaching feedback.',
    color: '#EA446B',
  },
  {
    icon: ClipboardList,
    title: 'Mock Assessments',
    description: 'Aptitude, technical, and company-specific OA practice with timed tests, instant results, and weak-area analysis.',
    color: '#F59E0B',
  },
  {
    icon: FileText,
    title: 'Resume Builder & ATS Review',
    description: 'Build your resume with templates, get AI-powered ATS compatibility scores, and track improvement across attempts.',
    color: '#48AABE',
  },
  {
    icon: Building2,
    title: 'Campus Drive Portal',
    description: 'Track open drives, eligibility, deadlines, and application status. Never miss a placement opportunity.',
    color: '#88B033',
  },
  {
    icon: BarChart3,
    title: 'Performance Analytics',
    description: 'Score dashboards, trend charts, dimension breakdowns, and AI-generated focus areas to improve faster.',
    color: '#ED9035',
  },
];

const howItWorks = [
  { step: '01', title: 'Choose Your Track', description: 'Select IT, Core, or Hybrid path and pick your specialization domain.' },
  { step: '02', title: 'Follow Your Slog Overs Plan', description: 'Complete daily tasks across revision, assessments, communication, and interviews.' },
  { step: '03', title: 'Practice & Improve', description: 'Take mock tests, record WinSpeak sessions, and build your resume with AI feedback.' },
  { step: '04', title: 'Get Placement Ready', description: 'Hit all milestone targets, earn your readiness seal, and apply to campus drives.' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'Placed at Microsoft', text: 'The Slog Overs plan kept me on track. WinSpeak improved my interview confidence dramatically.', rating: 5 },
  { name: 'Rahul Verma', role: 'Placed at Google', text: 'Mock assessments were spot-on. The company OA practice matched real questions perfectly.', rating: 5 },
  { name: 'Ananya Gupta', role: 'Placed at Amazon', text: 'Resume ATS review helped me get shortlisted. The AI suggestions were incredibly specific.', rating: 5 },
];

const companies = ['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys', 'Wipro', 'Razorpay', 'Zepto', 'Flipkart', 'Adobe'];

export default function Landing() {
  return (
    <div>
      {/* ═══ HERO ═══ */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div>
              <Badge variant="default" className="mb-4">For Engineering Students</Badge>
              <h1 className="text-3xl lg:text-[44px] font-extrabold font-[family-name:var(--font-heading)] leading-[1.15] mb-5 text-foreground">
                Your Path from{' '}
                <span className="text-primary">Campus to Career</span>
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed mb-6 max-w-md">
                Winnify is the career intelligence platform that prepares engineering students for placements with personalized plans, mock assessments, communication training, and AI-powered resume building.
              </p>

              {/* Inline stats */}
              <div className="flex items-center gap-5 mb-8">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <span className="text-lg font-extrabold font-[family-name:var(--font-heading)] text-foreground flex items-center gap-1">
                      {s.value}
                      {s.icon && <s.icon className="h-3.5 w-3.5 text-w-amber" />}
                    </span>
                    <span className="text-[11px] text-muted-foreground">{s.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <Link to="/signup">
                  <Button size="lg">Start Free — Slog Overs Plan</Button>
                </Link>
                <Link to="/signin">
                  <Button variant="outline" size="lg">Log In</Button>
                </Link>
              </div>
            </div>

            {/* Right: Dashboard preview mockup */}
            <div className="hidden lg:block">
              <div className="rounded-xl border border-border/60 bg-card shadow-xl overflow-hidden">
                {/* Browser chrome */}
                <div className="flex items-center gap-1.5 px-4 py-2.5 bg-muted/50 border-b border-border/60">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  <span className="ml-3 text-[10px] text-muted-foreground">app.winnify.com/home</span>
                </div>
                {/* Dashboard preview content */}
                <div className="p-5 space-y-4">
                  {/* Mini hero */}
                  <div className="rounded-lg bg-gradient-to-br from-w-purple to-w-indigo p-4 text-white">
                    <p className="text-sm font-bold font-[family-name:var(--font-heading)]">Hey, Priya 👋</p>
                    <p className="text-[11px] opacity-70">Day 45 of 90 · 62% complete</p>
                  </div>
                  {/* Mini milestone cards */}
                  <div className="space-y-2">
                    {[
                      { title: 'Revision Course', score: '78%', done: true },
                      { title: 'Resume Validation', score: '72%', done: false },
                      { title: 'Company Assessments', score: '65%', done: false },
                    ].map((m) => (
                      <div key={m.title} className="flex items-center gap-3 rounded-lg border border-border/60 px-3 py-2.5">
                        <div className={`flex h-6 w-6 items-center justify-center rounded-md ${m.done ? 'bg-w-green/10' : 'bg-primary/10'}`}>
                          {m.done ? <CheckCircle className="h-3.5 w-3.5 text-w-green" /> : <Target className="h-3.5 w-3.5 text-primary" />}
                        </div>
                        <span className="text-xs font-medium flex-1">{m.title}</span>
                        <span className={`text-xs font-bold ${m.done ? 'text-w-green' : 'text-foreground'}`}>{m.score}</span>
                      </div>
                    ))}
                  </div>
                  {/* Mini stats */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: 'WinSpeak', value: '74', color: 'text-w-purple' },
                      { label: 'Mock Tests', value: '23', color: 'text-w-blue' },
                      { label: 'Streak', value: '12d', color: 'text-w-orange' },
                    ].map((s) => (
                      <div key={s.label} className="rounded-lg bg-muted/50 p-2.5 text-center">
                        <p className={`text-sm font-extrabold font-[family-name:var(--font-heading)] ${s.color}`}>{s.value}</p>
                        <p className="text-[10px] text-muted-foreground">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TRUSTED BY ═══ */}
      <section className="border-y border-border/50 py-5">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <p className="text-[10px] font-medium text-muted-foreground/50 uppercase tracking-widest text-center mb-3">
            Students placed at
          </p>
          <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
            {companies.map((c) => (
              <span key={c} className="text-xs font-semibold text-muted-foreground/40 font-[family-name:var(--font-heading)]">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">Platform Features</Badge>
            <h2 className="text-2xl lg:text-3xl font-extrabold font-[family-name:var(--font-heading)] mb-2">
              Everything You Need to Get Placed
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              From day one of preparation to your offer letter — Winnify covers every step of the placement journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <Card key={f.title} className="hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-lg mb-3"
                    style={{ backgroundColor: `${f.color}12`, color: f.color }}
                  >
                    <f.icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold font-[family-name:var(--font-heading)] mb-1">{f.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{f.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">How It Works</Badge>
            <h2 className="text-2xl lg:text-3xl font-extrabold font-[family-name:var(--font-heading)] mb-2">
              4 Steps to Placement Readiness
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step) => (
              <div key={step.step}>
                <span className="text-3xl font-extrabold font-[family-name:var(--font-heading)] text-primary/20">{step.step}</span>
                <h3 className="text-sm font-bold font-[family-name:var(--font-heading)] mt-2 mb-1">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">Student Stories</Badge>
            <h2 className="text-2xl lg:text-3xl font-extrabold font-[family-name:var(--font-heading)] mb-2">
              Placed at Top Companies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <Card key={t.name}>
                <CardContent className="p-5">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-w-amber text-w-amber" />
                    ))}
                  </div>
                  <p className="text-sm text-foreground leading-relaxed mb-4">"{t.text}"</p>
                  <Separator className="mb-3" />
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary font-[family-name:var(--font-heading)]">
                      {t.name.split(' ').map(w => w[0]).join('')}
                    </div>
                    <div>
                      <p className="text-xs font-semibold font-[family-name:var(--font-heading)]">{t.name}</p>
                      <p className="text-[11px] text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PLATFORM HIGHLIGHTS ═══ */}
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-3">Why Winnify</Badge>
              <h2 className="text-2xl lg:text-3xl font-extrabold font-[family-name:var(--font-heading)] mb-4">
                Built for Indian Engineering Students
              </h2>
              <div className="space-y-4">
                {[
                  { icon: Target, text: 'Personalized Slog Overs plans based on your branch, domain, and target companies' },
                  { icon: Mic, text: 'WinSpeak AI scores your communication across fluency, clarity, structure, and more' },
                  { icon: Zap, text: 'Company-specific OA practice for TCS, Infosys, Wipro, Google, Microsoft, Amazon' },
                  { icon: TrendingUp, text: 'Track your readiness score and see exactly where you need to improve' },
                  { icon: Users, text: 'Leaderboards and weekly challenges to stay motivated with your peers' },
                  { icon: BookOpen, text: 'Educative-style course viewer for structured revision with AI-powered Q&A' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary shrink-0 mt-0.5">
                      <item.icon className="h-3.5 w-3.5" />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: WinSpeak preview */}
            <div className="hidden lg:block">
              <div className="rounded-xl border border-border/60 bg-card shadow-xl overflow-hidden">
                <div className="flex items-center gap-1.5 px-4 py-2.5 bg-muted/50 border-b border-border/60">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  <span className="ml-3 text-[10px] text-muted-foreground">app.winnify.com/winspeak</span>
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <Mic className="h-4 w-4 text-primary" />
                    <span className="text-sm font-bold font-[family-name:var(--font-heading)]">WinSpeak Score</span>
                  </div>
                  {/* Score ring mockup */}
                  <div className="flex items-center gap-6">
                    <div className="relative h-20 w-20">
                      <svg className="h-full w-full -rotate-90" viewBox="0 0 80 80">
                        <circle cx="40" cy="40" r="32" fill="none" stroke="#E5E7EB" strokeWidth="6" />
                        <circle cx="40" cy="40" r="32" fill="none" stroke="#573DAB" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 32}`} strokeDashoffset={`${2 * Math.PI * 32 * 0.26}`} />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-extrabold font-[family-name:var(--font-heading)]">74</span>
                      </div>
                    </div>
                    <div className="space-y-2 flex-1">
                      {[
                        { label: 'Fluency', value: 82, color: '#573DAB' },
                        { label: 'Clarity', value: 85, color: '#48AABE' },
                        { label: 'Structure', value: 70, color: '#88B033' },
                      ].map((d) => (
                        <div key={d.label} className="flex items-center gap-2">
                          <span className="text-[10px] text-muted-foreground w-14">{d.label}</span>
                          <div className="flex-1 h-1.5 rounded-full bg-muted">
                            <div className="h-full rounded-full" style={{ width: `${d.value}%`, backgroundColor: d.color }} />
                          </div>
                          <span className="text-[10px] font-bold w-8 text-right">{d.value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Practice modes */}
                  <div className="grid grid-cols-2 gap-2">
                    {['Free Practice', 'Tech Interview', 'Elevator Pitch', 'Debate'].map((mode) => (
                      <div key={mode} className="rounded-lg bg-muted/50 px-3 py-2 text-center">
                        <p className="text-[10px] font-semibold">{mode}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-extrabold font-[family-name:var(--font-heading)] mb-3">
            Your Placement Journey Starts Here
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Join thousands of engineering students who used Winnify to land their dream jobs. Start your Slog Overs plan today — it's free.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link to="/signup">
              <Button size="lg">
                Get Started Free <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
