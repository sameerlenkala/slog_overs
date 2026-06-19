import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Users, BookOpen } from 'lucide-react';
import { GoogleIcon, GitHubIcon } from '@/components/common/SocialIcons';

export default function SignIn() {
  const navigate = useNavigate();
  const { signIn, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [socialLoading, setSocialLoading] = useState<'google' | 'github' | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    try { await signIn(email, password); navigate('/home'); }
    catch { setError('Invalid credentials. Please try again.'); }
  };

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    setSocialLoading(provider);
    setError('');
    try {
      const mockEmail = provider === 'google' ? 'student@gmail.com' : 'student@github.com';
      await signIn(mockEmail, 'social-auth');
      navigate('/home');
    } catch {
      setError(`Failed to sign in with ${provider}. Please try again.`);
    } finally {
      setSocialLoading(null);
    }
  };

  const handleAcademicLogin = async (role: 'hod' | 'faculty') => {
    setError('');
    try {
      const mockEmail = role === 'hod' ? 'hod@university.edu' : 'faculty@university.edu';
      await signIn(mockEmail, 'academic-auth');
      navigate(role === 'hod' ? '/academic/hod' : '/academic/faculty');
    } catch {
      setError(`Failed to sign in as ${role}. Please try again.`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0f0f11] p-4">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-xl font-bold font-[family-name:var(--font-heading)] text-foreground">Welcome back</h1>
          <p className="text-sm text-muted-foreground mt-1">Sign in to your account</p>
        </div>

        {/* Academic Personas */}
        <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-900">
          <p className="text-xs font-semibold text-blue-900 dark:text-blue-100 mb-3">Academic Portal Access:</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleAcademicLogin('hod')}
              className="flex flex-col items-center gap-2 p-3 bg-white dark:bg-[#18181b] rounded-lg border border-blue-300 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors cursor-pointer group"
            >
              <div className="bg-blue-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs font-semibold text-gray-900 dark:text-gray-100">HOD</span>
            </button>
            <button
              onClick={() => handleAcademicLogin('faculty')}
              className="flex flex-col items-center gap-2 p-3 bg-white dark:bg-[#18181b] rounded-lg border border-green-300 dark:border-green-800 hover:bg-green-50 dark:hover:bg-green-950/40 transition-colors cursor-pointer group"
            >
              <div className="bg-green-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs font-semibold text-gray-900 dark:text-gray-100">Faculty</span>
            </button>
          </div>
        </div>

        {/* Social buttons */}
        <div className="space-y-2.5 mb-6">
          <button
            onClick={() => handleSocialLogin('google')}
            disabled={socialLoading !== null}
            className="w-full flex items-center justify-center gap-3 h-11 rounded-lg border border-border text-sm font-medium hover:bg-muted/50 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99]"
          >
            {socialLoading === 'google' ? <Loader2 className="h-4 w-4 animate-spin" /> : <GoogleIcon className="h-[18px] w-[18px]" />}
            Continue with Google
          </button>
          <button
            onClick={() => handleSocialLogin('github')}
            disabled={socialLoading !== null}
            className="w-full flex items-center justify-center gap-3 h-11 rounded-lg border border-border text-sm font-medium hover:bg-muted/50 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99]"
          >
            {socialLoading === 'github' ? <Loader2 className="h-4 w-4 animate-spin" /> : <GitHubIcon className="h-[18px] w-[18px]" />}
            Continue with GitHub
          </button>
        </div>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white dark:bg-[#18181b] px-3 text-muted-foreground">or continue with email</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg bg-destructive/10 text-destructive text-sm px-4 py-2.5 font-medium" role="alert">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-[13px] font-medium text-foreground">Email</label>
            <Input
              id="email" type="email" placeholder="you@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)}
              autoComplete="email" required
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-[13px] font-medium text-foreground">Password</label>
              <Link to="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
            </div>
            <Input
              id="password" type="password" placeholder="Enter your password"
              value={password} onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password" required
            />
          </div>

          <Button type="submit" className="w-full h-10" loading={isLoading}>
            Sign In
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="font-semibold text-primary hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
