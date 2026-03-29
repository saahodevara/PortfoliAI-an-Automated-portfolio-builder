import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  ArrowRight, Zap, Globe, ShieldCheck, Sparkles,
  Github, Linkedin, Code2, Rocket, Users, Star
} from 'lucide-react';

/* ── Animated counter hook ────────────────────────── */
function useCounter(end: number, duration = 1800, start = false) {
  const [count, setCount] = React.useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, start]);
  return count;
}

/* ── Intersection observer hook ──────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ── Feature data ──────────────────────────────── */
const FEATURES = [
  {
    icon: Zap,
    title: 'AI-Powered Content',
    desc: 'Generate compelling bios, project descriptions and skill sets with one click using Gemini AI.',
    color: 'var(--accent)',
  },
  {
    icon: Rocket,
    title: 'One-Click Deploy',
    desc: 'Push your portfolio live to Netlify instantly. No config files, no terminal commands needed.',
    color: 'var(--accent-2)',
  },
  {
    icon: ShieldCheck,
    title: 'ATS & SEO Ready',
    desc: 'Every generated site includes semantic HTML, schema markup, and meta tags that get you found.',
    color: 'var(--accent-3)',
  },
  {
    icon: Globe,
    title: 'Publish to Showcase',
    desc: 'Share your portfolio in the community gallery and get discovered by recruiters and clients.',
    color: 'var(--success)',
  },
];

const STATS = [
  { end: 12000, suffix: '+', label: 'Portfolios Built', icon: Code2 },
  { end: 4900, suffix: '★', label: 'Avg Rating', icon: Star, divisor: 1000 },
  { end: 98, suffix: '%', label: 'Deploy Success', icon: Rocket },
  { end: 3200, suffix: '+', label: 'Community Members', icon: Users },
];

/* ── Marquee logos ─────────────────────────────── */
const MARQUEE_ITEMS = [
  'React', 'Next.js', 'TypeScript', 'Python', 'Figma',
  'AWS', 'Node.js', 'Flutter', 'Vue', 'Go', 'Rust', 'Tailwind',
];

const LandingPage: React.FC = () => {
  const { isLoggedIn } = useAuth();
  // Logged-in users skip signup and go straight to the builder
  const ctaPath = isLoggedIn ? '/builder' : '/signup';

  const statsRef = useInView();
  const count0 = useCounter(12000, 2000, statsRef.inView);
  const count1 = useCounter(49,    1800, statsRef.inView);
  const count2 = useCounter(98,    1600, statsRef.inView);
  const count3 = useCounter(3200,  2200, statsRef.inView);

  const counts = [count0, count1, count2, count3];

  return (
    <div className="page-wrapper overflow-hidden">

      {/* ───────── HERO ───────── */}
      <section
        className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-4 py-24 overflow-hidden"
        aria-label="Hero — Portfolio builder introduction"
      >
        {/* Decorative orbs — overflow-hidden on parent section prevents mobile scroll */}
        <div
          aria-hidden="true"
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[min(700px,150vw)] h-[min(700px,150vw)] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 65%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute bottom-10 right-0 sm:right-20 w-[min(300px,80vw)] h-[min(300px,80vw)] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(232,121,249,0.12) 0%, transparent 60%)',
            filter: 'blur(40px)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Eyebrow badge */}
          <div className="animate-slide-up mb-8">
            <span className="badge badge-accent">
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              AI‑Powered Portfolio Builder
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-display font-bold mb-6 animate-slide-up delay-100"
            style={{
              fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
            }}
          >
            Build portfolios that{' '}
            <span className="gradient-text font-serif italic">
              open doors.
            </span>
          </h1>

          {/* Subheading */}
          <p
            className="mb-10 mx-auto animate-slide-up delay-200"
            style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
              lineHeight: 1.7,
              color: 'var(--text-secondary)',
              maxWidth: '680px',
            }}
          >
            From fresher to founder — generate a stunning, SEO-optimised portfolio
            in under 2 minutes. Let AI write your story while you focus on building.
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up delay-300">
            <Link to={ctaPath} className="btn-primary px-8 py-3.5 text-base">
              {isLoggedIn ? 'Go to Builder' : 'Start for free'}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link to="/gallery" className="btn-secondary px-8 py-3.5 text-base">
              See showcase
            </Link>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex items-center justify-center gap-2 animate-slide-up delay-400">
            <div className="flex -space-x-2" aria-hidden="true">
              {['A', 'B', 'C', 'D', 'E'].map((l, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold"
                  style={{
                    background: `hsl(${i * 60 + 250}, 70%, 50%)`,
                    borderColor: 'var(--bg-base)',
                    color: '#fff',
                  }}
                >
                  {l}
                </div>
              ))}
            </div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Trusted by <strong style={{ color: 'var(--text-primary)' }}>12,000+</strong> professionals
            </p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float"
          aria-hidden="true"
        >
          <div
            className="w-6 h-10 rounded-full border-2 flex justify-center pt-2"
            style={{ borderColor: 'var(--border)' }}
          >
            <div
              className="w-1 h-2 rounded-full"
              style={{ background: 'var(--accent)', animation: 'float 1.5s ease-in-out infinite' }}
            />
          </div>
        </div>
      </section>

      {/* ───────── MARQUEE ───────── */}
      <div
        className="overflow-hidden py-6"
        style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
        aria-hidden="true"
      >
        <div
          className="flex gap-12 items-center"
          style={{
            animation: 'marquee 25s linear infinite',
            width: 'max-content',
          }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={i}
              className="font-display font-semibold text-sm uppercase tracking-widest whitespace-nowrap"
              style={{ color: 'var(--text-muted)' }}
            >
              {item}
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to   { transform: translateX(-50%); }
          }
          @media (prefers-reduced-motion: reduce) {
            @keyframes marquee { from { transform: none; } to { transform: none; } }
          }
        `}</style>
      </div>

      {/* ───────── STATS ───────── */}
      <section
        ref={statsRef.ref}
        className="py-24 px-4"
        aria-label="Platform statistics"
      >
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {STATS.map((s, i) => (
              <div
                key={i}
                className="surface-card text-center"
                style={{ padding: '2rem 1.5rem' }}
              >
                <s.icon
                  className="w-6 h-6 mx-auto mb-3"
                  style={{ color: 'var(--accent)' }}
                  aria-hidden="true"
                />
                <div
                  className="font-display font-bold mb-1"
                  style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: 'var(--text-primary)' }}
                  aria-label={`${s.label}: ${s.end}${s.suffix}`}
                >
                  {s.divisor
                    ? `${(counts[i] / 1000).toFixed(1)}${s.suffix}`
                    : `${counts[i].toLocaleString()}${s.suffix}`
                  }
                </div>
                <div
                  className="font-mono text-xs uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FEATURES ───────── */}
      <section
        className="py-24 px-4"
        aria-labelledby="features-heading"
        style={{ background: 'var(--bg-surface)' }}
      >
        <div className="container">
          <div className="text-center mb-16 animate-slide-up">
            <span className="badge badge-accent mb-4">Features</span>
            <h2
              id="features-heading"
              className="font-display font-bold mb-4"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', color: 'var(--text-primary)' }}
            >
              Everything you need to{' '}
              <span className="gradient-text">get noticed</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto' }}>
              Stop spending weekends on portfolio code. Let our toolkit do the heavy work.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <FeatureCard key={i} {...f} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── HOW IT WORKS ───────── */}
      <section className="py-24 px-4" aria-labelledby="how-heading">
        <div className="container">
          <div className="text-center mb-16">
            <span className="badge badge-accent mb-4">How it works</span>
            <h2
              id="how-heading"
              className="font-display font-bold"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', color: 'var(--text-primary)' }}
            >
              Three steps to launch
            </h2>
          </div>

          <ol className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12" role="list">
            {[
              {
                n: '01',
                title: 'Choose your purpose',
                desc: 'Select Fresher, Professional, or Business. Our AI tailors content suggestions to your goal.',
              },
              {
                n: '02',
                title: 'Fill in your story',
                desc: 'Add your experience, projects, and let AI generate polished descriptions in seconds.',
              },
              {
                n: '03',
                title: 'Deploy & share',
                desc: 'Download the source code, push to GitHub, or click once to deploy on Netlify live.',
              },
            ].map((step, i) => (
              <li
                key={i}
                className="glass-card animate-slide-up"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div
                  className="font-display font-bold text-5xl mb-4 gradient-text"
                  aria-hidden="true"
                >
                  {step.n}
                </div>
                <h3
                  className="font-display font-bold text-xl mb-3"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {step.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── CATEGORIES ───────── */}
      <section
        className="py-24 px-4"
        aria-labelledby="categories-heading"
        style={{ background: 'var(--bg-surface)' }}
      >
        <div className="container">
          <div className="text-center mb-12">
            <h2
              id="categories-heading"
              className="font-display font-bold mb-4"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', color: 'var(--text-primary)' }}
            >
              Built for every journey
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '🎓',
                label: 'Fresher',
                desc: 'Freshers & new graduates landing their first role.',
                color: 'var(--accent)',
                link: ctaPath,
              },
              {
                icon: '💼',
                label: 'Professional',
                desc: 'Experienced professionals levelling up or switching industries.',
                color: 'var(--accent-2)',
                link: ctaPath,
              },
              {
                icon: '🏢',
                label: 'Business',
                desc: 'Agencies and founders showcasing work, services, and social proof.',
                color: 'var(--accent-3)',
                link: ctaPath,
              },
            ].map((cat, i) => (
              <Link
                key={i}
                to={cat.link}
                className="surface-card group block"
                aria-label={`${cat.label} portfolio — ${cat.desc}`}
              >
                <div className="text-4xl mb-4" aria-hidden="true">{cat.icon}</div>
                <h3
                  className="font-display font-bold text-xl mb-2 transition-colors"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {cat.label}
                </h3>
                <p className="mb-6" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {cat.desc}
                </p>
                <div
                  className="flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
                  style={{ color: cat.color }}
                >
                  Get started <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="py-32 px-4 relative overflow-hidden" aria-label="Call to action">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 60% at 50% 50%, var(--accent-glow), transparent 70%)',
          }}
        />
        <div className="container relative z-10 text-center">
          <h2
            className="font-display font-bold mb-6"
            style={{
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            Your next opportunity<br />
            <span className="font-serif italic gradient-text">starts with a great portfolio.</span>
          </h2>
          <p className="mb-10 text-lg" style={{ color: 'var(--text-secondary)' }}>
            Free to start. No credit card required.
          </p>
          <Link to={ctaPath} className="btn-primary px-10 py-4 text-lg animate-pulse-glow">
            {isLoggedIn ? 'Go to Builder' : 'Build your portfolio'}
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer
        className="py-10 px-4"
        style={{ borderTop: '1px solid var(--border)' }}
        role="contentinfo"
      >
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <Sparkles
                className="w-5 h-5"
                style={{ color: 'var(--accent)' }}
                aria-hidden="true"
              />
              <span className="font-display font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                Portfoli<span style={{ color: 'var(--accent)' }}>AI</span>
              </span>
            </div>

            <nav className="flex flex-wrap justify-center gap-6" aria-label="Footer navigation">
              {[
                { to: '/gallery', label: 'Showcase' },
                { to: '/ats-analyzer', label: 'ATS Analyzer' },
                { to: '/login', label: 'Login' },
                { to: '/signup', label: 'Sign up' },
              ].map(l => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-sm transition-colors"
                  style={{ color: 'var(--text-muted)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
                aria-label="Portfoli AI on GitHub (opens in new tab)"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
                aria-label="Portfoli AI on LinkedIn (opens in new tab)"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <p
            className="text-center text-xs mt-8"
            style={{ color: 'var(--text-muted)' }}
          >
            © {new Date().getFullYear()} Portfoli AI. Built with ❤️ and Gemini.
          </p>
        </div>
      </footer>

    </div>
  );
};

/* ── Feature Card Component ── */
function FeatureCard({
  icon: Icon,
  title,
  desc,
  color,
  delay,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
  color: string;
  delay: number;
}) {
  return (
    <div
      className="glass-card animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
        style={{ background: `${color}18`, border: `1px solid ${color}30` }}
        aria-hidden="true"
      >
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      <h3
        className="font-display font-bold text-lg mb-2"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        {desc}
      </p>
    </div>
  );
}

export default LandingPage;
