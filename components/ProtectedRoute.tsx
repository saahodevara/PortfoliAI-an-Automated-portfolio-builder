
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2, Mail, LogOut, ArrowRight, RefreshCw, CheckCircle } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, isLoggedIn, isLoading, resendVerification, logout } = useAuth();
  const [sent, setSent] = React.useState(false);
  const [sending, setSending] = React.useState(false);

  /* ── Loading spinner ── */
  if (isLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: 'var(--bg-base)' }}
      >
        <div className="flex flex-col items-center gap-4">
          <Loader2
            className="w-10 h-10 animate-spin"
            style={{ color: 'var(--accent)' }}
          />
          <span
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--text-muted)' }}
          >
            Authenticating…
          </span>
        </div>
      </div>
    );
  }

  /* ── Not logged in ── */
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  /* ── Email not verified ── */
  if (user && !user.emailVerified) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
        style={{ background: 'var(--bg-base)' }}
      >
        {/* Ambient glow */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '30%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 65%)',
            filter: 'blur(60px)',
            pointerEvents: 'none',
          }}
        />

        <div
          className="w-full max-w-md relative animate-scale-in"
          style={{
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid var(--glass-border)',
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
          }}
        >
          {/* Gradient top bar */}
          <div
            aria-hidden="true"
            style={{
              height: 2,
              background: 'linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent-3))',
            }}
          />

          <div className="p-10 text-center">
            {/* Icon */}
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8"
              style={{
                background: 'var(--accent-dim)',
                border: '1px solid rgba(167,139,250,0.25)',
              }}
              aria-hidden="true"
            >
              <Mail className="w-9 h-9" style={{ color: 'var(--accent)' }} />
            </div>

            {/* Heading */}
            <h1
              className="font-display font-bold mb-3"
              style={{
                fontSize: 'clamp(1.75rem, 5vw, 2.25rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                color: 'var(--text-primary)',
              }}
            >
              Verify your{' '}
              <span className="gradient-text font-serif italic">email</span>
            </h1>

            {/* Subtext */}
            <p
              className="text-sm leading-relaxed mb-8"
              style={{ color: 'var(--text-secondary)', maxWidth: 320, margin: '0 auto 2rem' }}
            >
              We've sent a verification link to{' '}
              <strong style={{ color: 'var(--text-primary)' }}>{user.email}</strong>.
              Please check your inbox and click the link to unlock the builder.
            </p>

            {/* Sent confirmation banner */}
            {sent && (
              <div
                className="flex items-center gap-2 justify-center p-3 rounded-xl mb-6 animate-scale-in"
                style={{
                  background: 'rgba(52,211,153,0.1)',
                  border: '1px solid rgba(52,211,153,0.25)',
                }}
                role="status"
              >
                <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--success)' }} />
                <span className="text-xs font-mono font-bold uppercase tracking-widest" style={{ color: 'var(--success)' }}>
                  Link sent! Check your inbox.
                </span>
              </div>
            )}

            {/* Buttons */}
            <div className="space-y-3">
              <button
                onClick={async () => {
                  setSending(true);
                  await resendVerification();
                  setSending(false);
                  setSent(true);
                }}
                disabled={sending || sent}
                className="btn-primary w-full justify-center py-3.5"
                aria-label={sending ? 'Sending verification email' : 'Resend verification email'}
              >
                {sending
                  ? <><RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" /> Sending…</>
                  : sent
                    ? <><CheckCircle className="w-4 h-4" aria-hidden="true" /> Email sent</>
                    : <>Resend verification link <ArrowRight className="w-4 h-4" aria-hidden="true" /></>
                }
              </button>

              <button
                onClick={logout}
                className="btn-secondary w-full justify-center py-3.5"
                aria-label="Sign out"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" /> Sign out
              </button>
            </div>

            {/* Footer status */}
            <div
              className="mt-8 pt-6"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <p
                className="font-mono text-xs uppercase tracking-widest"
                style={{ color: 'var(--text-muted)' }}
              >
                Status: Awaiting email verification
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
