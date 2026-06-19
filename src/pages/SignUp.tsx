import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import WinnifyLogo from '@/components/common/WinnifyLogo';
import { GoogleIcon, GitHubIcon } from '@/components/common/SocialIcons';

export default function SignUp() {
  const navigate = useNavigate();
  const { signUp, isLoading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [socialLoading, setSocialLoading] = useState<'google' | 'github' | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password || !confirmPassword) { setError('Please fill in all fields.'); return; }
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
    try { await signUp(name, email, password); navigate('/home'); }
    catch { setError('Something went wrong. Please try again.'); }
  };

  const handleSocialSignUp = async (provider: 'google' | 'github') => {
    setSocialLoading(provider);
    setError('');
    try {
      const mockName = provider === 'google' ? 'Student' : 'Student';
      const mockEmail = provider === 'google' ? 'student@gmail.com' : 'student@github.com';
      await signUp(mockName, mockEmail, 'social-auth');
      navigate('/home');
    } catch {
      setError(`Failed to sign up with ${provider}. Please try again.`);
    } finally {
      setSocialLoading(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0f0f11] p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-6">
            <WinnifyLogo size="lg" />
          </Link>
          <h1 className="text-xl font-bold font-[family-name:var(--font-heading)] text-foreground">Create your account</h1>
          <p className="text-sm text-muted-foreground mt-1">Start your placement journey</p>
        </div>

        {/* Social buttons */}
        <div className="space-y-2.5 mb-6">
          <button
            onClick={() => handleSocialSignUp('google')}
            disabled={socialLoading !== null}
            className="w-full flex items-center justify-center gap-3 h-11 rounded-lg border border-border text-sm font-medium hover:bg-muted/50 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99]"
          >
            {socialLoading === 'google' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <GoogleIcon className="h-[18px] w-[18px]" />
            )}
            Continue with Google
          </button>
          <button
            onClick={() => handleSocialSignUp('github')}
            disabled={socialLoading !== null}
            className="w-full flex items-center justify-center gap-3 h-11 rounded-lg border border-border text-sm font-medium hover:bg-muted/50 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99]"
          >
            {socialLoading === 'github' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <GitHubIcon className="h-[18px] w-[18px]" />
            )}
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
            <label htmlFor="name" className="text-[13px] font-medium text-foreground">Full Name</label>
            <Input id="name" type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-[13px] font-medium text-foreground">Email</label>
            <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="text-[13px] font-medium text-foreground">Password</label>
            <Input id="password" type="password" placeholder="At least 8 characters" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="confirm-password" className="text-[13px] font-medium text-foreground">Confirm Password</label>
            <Input id="confirm-password" type="password" placeholder="Repeat your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} autoComplete="new-password" required />
          </div>

          <Button type="submit" className="w-full h-10" loading={isLoading}>
            Create Account
          </Button>

          <p className="text-[11px] text-center text-muted-foreground leading-relaxed">
            By signing up, you agree to our{' '}
            <Link to="#" className="text-primary hover:underline">Terms</Link> and{' '}
            <Link to="#" className="text-primary hover:underline">Privacy Policy</Link>.
          </p>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{' '}
          <Link to="/signin" className="font-semibold text-primary hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
