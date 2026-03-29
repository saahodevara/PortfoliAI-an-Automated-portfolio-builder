import React, { useState, useId } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ArrowRight, AlertCircle, Loader2, Sparkles } from 'lucide-react';

const GitHubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12Z"/>
  </svg>
);

const GoogleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115Z"/>
    <path fill="#34A853" d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 0 1-6.723-4.823l-4.04 3.067A11.965 11.965 0 0 0 12 24c2.933 0 5.735-1.043 7.834-3l-3.793-2.987Z"/>
    <path fill="#4A90E2" d="M19.834 21c2.195-2.048 3.62-5.096 3.62-9 0-.71-.109-1.473-.272-2.182H12v4.637h6.436c-.317 1.559-1.17 2.766-2.395 3.558L19.834 21Z"/>
    <path fill="#FBBC05" d="M5.277 14.268A7.12 7.12 0 0 1 4.909 12c0-.782.125-1.533.357-2.235L1.24 6.65A11.934 11.934 0 0 0 0 12c0 1.92.445 3.73 1.237 5.335l4.04-3.067Z"/>
  </svg>
);

const LoginPage: React.FC = () => {
  const emailId    = useId();
  const passwordId = useId();
  const errorId    = useId();

  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [error, setError]         = useState('');
  const [isLoggingIn, setLogging] = useState(false);
  const [isGoogle, setIsGoogle]   = useState(false);
  const [isGitHub, setIsGitHub]   = useState(false);
  const { login, loginWithGoogle, loginWithGitHub } = useAuth();
  const navigate = useNavigate();

  // Update page title for SEO
  React.useEffect(() => {
    document.title = 'Log in — Portfoli AI';
    return () => { document.title = 'Portfoli AI — Build & Deploy Stunning Portfolios'; };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLogging(true);
    try { await login(email, password); navigate('/builder'); }
    catch { setError('Invalid email or password. Please try again.'); }
    finally { setLogging(false); }
  };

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
      setError(msg);
      setIsGoogle(false);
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
      setError(msg);
      setIsGitHub(false);
    }
  };

  const busy = isLoggingIn || isGoogle || isGitHub;

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-20 page-wrapper"
      role="main"
      id="main-content"
    >
      {/* Social loading overlay */}
      {(isGoogle || isGitHub) && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center backdrop-blur-sm animate-fade-in"
          style={{ background: 'var(--glass-bg)' }}
          role="status"
          aria-live="polite"
          aria-label={isGoogle ? 'Connecting to Google, please wait' : 'Connecting to GitHub, please wait'}
        >
          <div className="text-center space-y-4">
            <Sparkles
              className="w-12 h-12 mx-auto animate-pulse"
              style={{ color: 'var(--accent)' }}
              aria-hidden="true"
            />
            <p className="font-serif italic text-lg" style={{ color: 'var(--text-secondary)' }}>
              {isGoogle ? 'Connecting to Google…' : 'Connecting to GitHub…'}
            </p>
          </div>
        </div>
      )}

      <div
        className="w-full max-w-md animate-scale-in"
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-xl)',
          padding: 'clamp(1.5rem, 5vw, 3rem)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        {/* Logo */}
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
            Welcome back
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Log in to access your portfolio workspace.
          </p>
        </div>

        {/* Social SSO buttons */}
        <div className="grid grid-cols-2 gap-3 mb-6">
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
            aria-label="Continue with Google"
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
            aria-label="Continue with GitHub"
          >
            {isGitHub
              ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              : <GitHubIcon className="w-4 h-4" />}
            GitHub
          </button>
        </div>

        <div className="flex items-center gap-4 mb-6" role="separator">
          <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
          <span className="text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            or email
          </span>
          <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Email */}
          <div className="form-field">
            <label htmlFor={emailId} className="form-label">Email address</label>
            <div className="relative">
              <Mail
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                style={{ color: 'var(--text-muted)' }}
                aria-hidden="true"
              />
              <input
                id={emailId}
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="you@example.com"
                aria-required="true"
                aria-invalid={!!error}
                aria-describedby={error ? errorId : undefined}
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-field">
            <div className="flex justify-between items-center mb-1.5">
              <label htmlFor={passwordId} className="form-label" style={{ marginBottom: 0 }}>
                Password
              </label>
              <button
                type="button"
                className="text-xs font-medium transition-colors"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <Lock
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                style={{ color: 'var(--text-muted)' }}
                aria-hidden="true"
              />
              <input
                id={passwordId}
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="••••••••"
                aria-required="true"
                aria-invalid={!!error}
                aria-describedby={error ? errorId : undefined}
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <div
              id={errorId}
              role="alert"
              aria-live="assertive"
              className="p-3 rounded-xl flex items-center gap-3 text-sm animate-fade-in"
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

          <button
            type="submit"
            disabled={busy}
            className="btn-primary w-full py-3.5 mt-2"
            aria-busy={isLoggingIn}
          >
            {isLoggingIn
              ? <><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Signing in…</>
              : <>Log in <ArrowRight className="w-4 h-4" aria-hidden="true" /></>
            }
          </button>
        </form>

        <p className="mt-8 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
          Don't have an account?{' '}
          <Link
            to="/signup"
            className="font-semibold underline underline-offset-4 transition-colors"
            style={{ color: 'var(--accent)' }}
          >
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
