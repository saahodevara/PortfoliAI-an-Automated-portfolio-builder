import React, { useState, useId } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Briefcase, ArrowRight, Loader2, AlertCircle, CheckCircle, Sparkles } from 'lucide-react';

const GoogleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115Z"/>
    <path fill="#34A853" d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 0 1-6.723-4.823l-4.04 3.067A11.965 11.965 0 0 0 12 24c2.933 0 5.735-1.043 7.834-3l-3.793-2.987Z"/>
    <path fill="#4A90E2" d="M19.834 21c2.195-2.048 3.62-5.096 3.62-9 0-.71-.109-1.473-.272-2.182H12v4.637h6.436c-.317 1.559-1.17 2.766-2.395 3.558L19.834 21Z"/>
    <path fill="#FBBC05" d="M5.277 14.268A7.12 7.12 0 0 1 4.909 12c0-.782.125-1.533.357-2.235L1.24 6.65A11.934 11.934 0 0 0 0 12c0 1.92.445 3.73 1.237 5.335l4.04-3.067Z"/>
  </svg>
);

const GitHubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12Z"/>
  </svg>
);

function getStrength(pw: string): { score: number; label: string; color: string } {
  if (!pw) return { score: 0, label: '', color: 'transparent' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { label: 'Weak',   color: 'var(--error)' },
    { label: 'Weak',   color: 'var(--error)' },
    { label: 'Fair',   color: 'var(--warning)' },
    { label: 'Good',   color: 'var(--success)' },
    { label: 'Strong', color: 'var(--accent)' },
  ];
  return { score, ...map[score] };
}

const SignupPage: React.FC = () => {
  const nameId     = useId();
  const titleId    = useId();
  const emailId    = useId();
  const passwordId = useId();
  const errorId    = useId();

  const [formData, setFormData] = useState({ name: '', title: '', email: '', password: '' });
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [error, setError]             = useState('');
  const [isSuccess, setIsSuccess]     = useState(false);
  const [isGoogle, setIsGoogle]       = useState(false);
  const [isGitHub, setIsGitHub]       = useState(false);
  const { signup, loginWithGoogle, loginWithGitHub } = useAuth();
  const navigate     = useNavigate();

  const busy = isSigningUp || isGoogle || isGitHub;

  const handleGoogle = async () => {
    setError('');
    setIsGoogle(true);
    try { await loginWithGoogle(); navigate('/builder'); }
    catch (e: any) {
      const msg = e?.code === 'auth/popup-closed-by-user'
        ? 'Google sign-in was cancelled. Please try again.'
        : e?.code === 'auth/popup-blocked'
        ? 'Popup was blocked. Allow popups for this site and try again.'
        : 'Google sign-in failed. Please try again.';
      setError(msg); setIsGoogle(false);
    }
  };

  const handleGitHub = async () => {
    setError('');
    setIsGitHub(true);
    try { await loginWithGitHub(); navigate('/builder'); }
    catch (e: any) {
      const msg = e?.code === 'auth/popup-closed-by-user'
        ? 'GitHub sign-in was cancelled. Please try again.'
        : e?.code === 'auth/account-exists-with-different-credential'
        ? 'An account already exists with the same email. Try Google login instead.'
        : 'GitHub sign-in failed. Please try again.';
      setError(msg); setIsGitHub(false);
    }
  };

  React.useEffect(() => {
    document.title = 'Sign up — Portfoli AI';
    return () => { document.title = 'Portfoli AI — Build & Deploy Stunning Portfolios'; };
  }, []);

  const strength = getStrength(formData.password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSigningUp(true);
    try {
      await signup(formData.name, formData.title, formData.email, formData.password);
      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Signup failed. Please try again.');
      setIsSigningUp(false);
    }
  };

  const update = (key: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData(d => ({ ...d, [key]: e.target.value }));

  const cardStyle: React.CSSProperties = {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xl)',
    padding: 'clamp(1.5rem, 5vw, 3rem)',
    boxShadow: 'var(--shadow-lg)',
    width: '100%',
    maxWidth: 500,
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-20 page-wrapper" role="main">
        <div style={cardStyle} className="text-center animate-scale-in">
          <div
            className="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center"
            style={{ background: 'var(--accent-dim)', border: '1px solid var(--border)' }}
            aria-hidden="true"
          >
            <CheckCircle className="w-8 h-8" style={{ color: 'var(--success)' }} />
          </div>
          <h2 className="font-display font-bold text-3xl mb-3" style={{ color: 'var(--text-primary)' }}>
            Check your inbox
          </h2>
          <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
            We've sent a verification link to{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{formData.email}</strong>.
          </p>
          <Link to="/login" className="btn-primary w-full justify-center py-3.5">
            Go to Login <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 page-wrapper" role="main" id="main-content">
      <div style={cardStyle} className="animate-scale-in">

        {/* Header */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-6" aria-label="Back to Portfoli AI home">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto"
              style={{ background: 'var(--accent-dim)', border: '1px solid var(--border)' }}
              aria-hidden="true"
            >
              <Sparkles className="w-5 h-5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            </div>
          </Link>
          <h1 className="font-display font-bold text-3xl mb-2" style={{ color: 'var(--text-primary)' }}>
            Start building
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Create your free Portfoli AI account.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div
            id={errorId}
            role="alert"
            aria-live="assertive"
            className="mb-6 p-3 rounded-xl flex items-center gap-3 text-sm animate-fade-in"
            style={{
              background: 'rgba(248,113,113,0.1)',
              border: '1px solid rgba(248,113,113,0.25)',
              color: 'var(--error)',
            }}
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            {error}
          </div>
        )}

        {/* Social SSO */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <button
            onClick={handleGoogle}
            disabled={busy}
            className="py-3 rounded-xl flex items-center justify-center gap-2 font-medium text-sm transition-all"
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-hover)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}
            aria-label="Sign up with Google"
          >
            {isGoogle
              ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              : <GoogleIcon className="w-4 h-4" />}
            Google
          </button>
          <button
            onClick={handleGitHub}
            disabled={busy}
            className="py-3 rounded-xl flex items-center justify-center gap-2 font-medium text-sm transition-all"
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-hover)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}
            aria-label="Sign up with GitHub"
          >
            {isGitHub
              ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              : <GitHubIcon className="w-4 h-4" />}
            GitHub
          </button>
        </div>

        <div className="flex items-center gap-4 mb-5" role="separator">
          <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
          <span className="text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>or email</span>
          <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate aria-describedby={error ? errorId : undefined}>

          <div className="grid grid-cols-2 gap-5">
            {/* Name */}
            <div className="form-field col-span-2">
              <label htmlFor={nameId} className="form-label">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                <input
                  id={nameId} type="text" required autoComplete="name"
                  className="form-input" style={{ paddingLeft: '2.5rem' }}
                  placeholder="Alex Rivera"
                  value={formData.name} onChange={update('name')}
                  aria-required="true"
                />
              </div>
            </div>

            {/* Title */}
            <div className="form-field col-span-2">
              <label htmlFor={titleId} className="form-label">Professional Title</label>
              <div className="relative">
                <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                <input
                  id={titleId} type="text" required autoComplete="organization-title"
                  className="form-input" style={{ paddingLeft: '2.5rem' }}
                  placeholder="Full Stack Engineer"
                  value={formData.title} onChange={update('title')}
                  aria-required="true"
                />
              </div>
            </div>

            {/* Email */}
            <div className="form-field col-span-2">
              <label htmlFor={emailId} className="form-label">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                <input
                  id={emailId} type="email" required autoComplete="email"
                  className="form-input" style={{ paddingLeft: '2.5rem' }}
                  placeholder="you@example.com"
                  value={formData.email} onChange={update('email')}
                  aria-required="true"
                />
              </div>
            </div>

            {/* Password */}
            <div className="form-field col-span-2">
              <label htmlFor={passwordId} className="form-label">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                <input
                  id={passwordId} type="password" required autoComplete="new-password"
                  className="form-input" style={{ paddingLeft: '2.5rem' }}
                  placeholder="Create a strong password"
                  value={formData.password} onChange={update('password')}
                  aria-required="true"
                  aria-describedby="pw-strength"
                />
              </div>
              {formData.password && (
                <div id="pw-strength" aria-live="polite" className="mt-3">
                  <div
                    className="flex gap-1 mb-1.5 rounded-full overflow-hidden"
                    style={{ height: '4px', background: 'var(--bg-elevated)' }}
                    aria-hidden="true"
                  >
                    {[1,2,3,4].map(n => (
                      <div
                        key={n}
                        className="flex-1 transition-all duration-300"
                        style={{ background: n <= strength.score ? strength.color : 'transparent' }}
                      />
                    ))}
                  </div>
                  <p className="text-xs font-medium" style={{ color: strength.color }}>
                    {strength.label}
                  </p>
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSigningUp}
            className="btn-primary w-full py-3.5 mt-2"
            aria-busy={isSigningUp}
          >
            {isSigningUp
              ? <><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Creating account…</>
              : <>Create account <ArrowRight className="w-4 h-4" aria-hidden="true" /></>
            }
          </button>
        </form>

        <p className="mt-8 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold underline underline-offset-4" style={{ color: 'var(--accent)' }}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
