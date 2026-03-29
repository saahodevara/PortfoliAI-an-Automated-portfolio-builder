import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Sparkles, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const { isLoggedIn, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <>
      {/* ── HEADER BAR ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
        style={{
          height: '4.5rem',
          background: scrolled ? 'var(--glass-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: `1px solid ${scrolled ? 'var(--border)' : 'transparent'}`,
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* LEFT — Logo */}
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0" style={{ textDecoration: 'none' }}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110 flex-shrink-0"
              style={{ background: 'var(--accent-dim)', border: '1px solid var(--border)' }}>
              <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            </div>
            <span className="font-display font-bold text-lg tracking-tight" style={{ color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
              Portfoli<span style={{ color: 'var(--accent)' }}>AI</span>
            </span>
          </Link>

          {/* CENTER — Desktop nav links (hidden below lg) */}
          <nav className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            <DesktopLink to="/" active={location.pathname === '/'} label="Home" />
            <DesktopLink to="/gallery" active={location.pathname === '/gallery'} label="Showcase" />
            <DesktopLink to="/ats-analyzer" active={location.pathname === '/ats-analyzer'} label="ATS Analyzer" />
          </nav>

          {/* RIGHT — Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">

            {/* Theme toggle — hidden on < 560px */}
            <button onClick={toggleTheme} className="xs-hidden btn-icon" aria-label="Toggle theme">
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Desktop auth buttons — lg-only forces display:none on mobile */}
            {isLoggedIn ? (
              <>
                <Link to="/builder" className="lg-only btn-ghost text-sm" style={{ whiteSpace: 'nowrap' }}>Builder</Link>
                <button onClick={handleLogout} className="lg-only btn-ghost text-sm" style={{ whiteSpace: 'nowrap' }}>Log out</button>
              </>
            ) : (
              <>
                {location.pathname !== '/login' && (
                  <Link to="/login" className="lg-only btn-ghost text-sm" style={{ whiteSpace: 'nowrap' }}>Log in</Link>
                )}
                {location.pathname !== '/signup' && (
                  <Link to="/signup" className="lg-only btn-primary py-2 px-5 text-sm" style={{ whiteSpace: 'nowrap' }}>Sign up</Link>
                )}
              </>
            )}

            {/* Primary CTA — visible on mobile/tablet, hidden on < 560px */}
            {isLoggedIn && (
              <Link to="/builder" className="xs-hidden lg-hidden btn-primary py-2 px-4 text-sm" style={{ whiteSpace: 'nowrap' }}>
                Build
              </Link>
            )}
            {!isLoggedIn && location.pathname !== '/signup' && (
              <Link to="/signup" className="xs-hidden lg-hidden btn-primary py-2 px-4 text-sm" style={{ whiteSpace: 'nowrap' }}>
                Sign up
              </Link>
            )}

            {/* Hamburger — visible below lg only */}
            <button
              ref={menuBtnRef}
              className="lg-hidden btn-icon"
              onClick={() => setMobileOpen(v => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {/* Animated hamburger lines */}
              <div className="w-4 flex flex-col gap-[5px]">
                <span className="block h-px w-full transition-all duration-300 origin-center"
                  style={{ background: 'var(--text-primary)', transform: mobileOpen ? 'translateY(6px) rotate(45deg)' : 'none' }} />
                <span className="block h-px transition-all duration-300"
                  style={{ background: 'var(--text-primary)', width: mobileOpen ? '0' : '100%', opacity: mobileOpen ? 0 : 1 }} />
                <span className="block h-px w-full transition-all duration-300 origin-center"
                  style={{ background: 'var(--text-primary)', transform: mobileOpen ? 'translateY(-6px) rotate(-45deg)' : 'none' }} />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE MENU OVERLAY ── */}
      <div
        aria-hidden={!mobileOpen}
        style={{
          position: 'fixed', inset: 0, zIndex: 49,
          background: 'var(--bg-base)',
          paddingTop: '4.5rem',
          transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
          overflowY: 'auto',
        }}
      >
        <div style={{ padding: '2rem 1.5rem 3rem' }}>

          {/* Nav links — large, editorial style (Vercel pattern) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <MobileLink to="/" label="Home" />
            <MobileLink to="/gallery" label="Showcase" />
            <MobileLink to="/ats-analyzer" label="ATS Analyzer" />
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: 'var(--border)', margin: '1.5rem 0' }} />

          {/* Auth links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {isLoggedIn ? (
              <>
                <MobileLink to="/builder" label="Builder" />
                <button
                  onClick={handleLogout}
                  style={{
                    textAlign: 'left', fontSize: '2rem', fontFamily: 'Syne, sans-serif',
                    fontWeight: 700, padding: '0.5rem 0', color: 'var(--text-muted)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <MobileLink to="/login" label="Log in" />
                <MobileLink to="/signup" label="Sign up" />
              </>
            )}
          </div>

          {/* Theme toggle at bottom */}
          <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
            <button onClick={toggleTheme} className="btn-secondary w-full gap-2" style={{ justifyContent: 'center' }}>
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
          </div>
        </div>
      </div>

      {/* Backdrop for mobile menu */}
      {mobileOpen && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 48 }}
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}
    </>
  );
};

/* ── Sub-components ── */

const DesktopLink: React.FC<{ to: string; active: boolean; label: string }> = ({ to, active, label }) => (
  <Link
    to={to}
    style={{
      position: 'relative', padding: '0.5rem 1rem',
      fontSize: '0.875rem', fontWeight: 500,
      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
      background: active ? 'var(--bg-elevated)' : 'transparent',
      borderRadius: '0.5rem',
      textDecoration: 'none',
      transition: 'color 0.2s, background 0.2s',
      whiteSpace: 'nowrap',
    }}
    onMouseEnter={e => { if (!active) { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--bg-hover)'; } }}
    onMouseLeave={e => { if (!active) { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'transparent'; } }}
  >
    {label}
    {active && <span style={{ position: 'absolute', bottom: 2, left: '50%', transform: 'translateX(-50%)', width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)' }} />}
  </Link>
);

const MobileLink: React.FC<{ to: string; label: string }> = ({ to, label }) => (
  <Link
    to={to}
    style={{ fontSize: '2rem', fontFamily: 'Syne, sans-serif', fontWeight: 700, padding: '0.5rem 0', color: 'var(--text-primary)', textDecoration: 'none', display: 'block', transition: 'color 0.2s' }}
    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-primary)')}
    onFocus={e => (e.currentTarget.style.color = 'var(--accent)')}
    onBlur={e => (e.currentTarget.style.color = 'var(--text-primary)')}
  >
    {label}
  </Link>
);

export default Navbar;
