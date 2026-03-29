import React, { useState, useEffect, useMemo, useId } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, Loader2, Globe, GraduationCap, Briefcase, Building2,
  ArrowRight, Sparkles, LayoutGrid
} from 'lucide-react';
import { getPublishedPortfolios, type PublishedPortfolio, type PublishedCategory } from '../src/lib/publishPortfolio';

const CATS = [
  { id: 'all'      as const,               label: 'All',          Icon: Globe },
  { id: 'fresher'  as PublishedCategory,   label: 'Fresher',      Icon: GraduationCap },
  { id: 'employee' as PublishedCategory,   label: 'Professional', Icon: Briefcase },
  { id: 'business' as PublishedCategory,   label: 'Business',     Icon: Building2 },
];

const CAT_ACCENT: Record<string, string> = {
  fresher: 'var(--accent)',
  employee: 'var(--accent-3)',
  business: 'var(--success)',
};

function PortfolioCard({ p, onClick }: { p: PublishedPortfolio; onClick: () => void }) {
  const color    = CAT_ACCENT[p.category] ?? 'var(--accent)';
  const initials = p.name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';

  return (
    <article>
      <button
        onClick={onClick}
        className="w-full text-left rounded-2xl overflow-hidden flex flex-col transition-all duration-300 group"
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-sm)',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-hover)';
          (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-md)';
          (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
          (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-sm)';
          (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        }}
        aria-label={`View ${p.name}'s portfolio — ${p.category} template`}
      >
        {/* Thumbnail */}
        <div
          className="relative h-44 flex items-center justify-center overflow-hidden"
          style={{ background: `linear-gradient(135deg, var(--bg-elevated), var(--bg-overlay))` }}
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: `radial-gradient(circle at 50% 50%, ${color}18, transparent 70%)` }}
          />
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-display font-black transition-transform duration-300 group-hover:scale-110"
            style={{ background: `${color}18`, color, border: `1.5px solid ${color}35` }}
          >
            {initials}
          </div>
          {/* Category badge */}
          <div
            className="absolute top-3 right-3 badge capitalize"
            style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}
          >
            {p.category}
          </div>
          <div
            className="absolute inset-x-0 bottom-0 h-10"
            style={{ background: 'linear-gradient(to top, var(--bg-surface), transparent)' }}
          />
        </div>

        {/* Info */}
        <div className="p-5 flex-1 flex flex-col gap-2">
          <h3
            className="font-display font-bold text-base transition-colors group-hover:text-accent"
            style={{ color: 'var(--text-primary)' }}
          >
            {p.name}
          </h3>
          <p className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            {p.templateId}
          </p>
          {p.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-1">
              {p.tags.slice(0, 3).map(t => (
                <span key={t} className="skill-chip text-[10px] px-2 py-0.5">{t}</span>
              ))}
            </div>
          )}
          <div
            className="mt-3 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-display font-bold uppercase tracking-wider transition-all group-hover:brightness-110"
            style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}
            aria-hidden="true"
          >
            View Portfolio <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </button>
    </article>
  );
}

const GalleryPage: React.FC = () => {
  const navigate = useNavigate();
  const searchId = useId();
  const [portfolios, setPortfolios] = useState<PublishedPortfolio[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState('');
  const [category,   setCategory]   = useState<'all' | PublishedCategory>('all');
  const [search,     setSearch]     = useState('');

  useEffect(() => {
    document.title = 'Showcase — Portfoli AI';
    return () => { document.title = 'Portfoli AI — Build & Deploy Stunning Portfolios'; };
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    getPublishedPortfolios(category === 'all' ? undefined : category)
      .then(data  => { if (active) setPortfolios(data); })
      .catch(err  => { console.error(err); if (active) setError('Failed to load portfolios. Please try again.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [category]);

  const filtered = useMemo(() => {
    if (!search.trim()) return portfolios;
    const q = search.toLowerCase();
    return portfolios.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.templateId.toLowerCase().includes(q) ||
      p.tags?.some(t => t.toLowerCase().includes(q))
    );
  }, [portfolios, search]);

  return (
    <div className="page-wrapper pb-24">
      <div
        aria-hidden="true"
        className="absolute top-16 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="container relative z-10 pt-16">

        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <span className="badge badge-accent mb-4">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            Community Showcase
          </span>
          <h1
            className="font-display font-bold mb-4"
            style={{
              fontSize: 'clamp(2rem, 6vw, 4rem)',
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
              lineHeight: 1.05,
            }}
          >
            Real Portfolios,{' '}
            <span className="gradient-text font-serif italic">Real People.</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto' }}>
            Browse what the community built. Get inspired — then build yours.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-10">
          {/* Category filter */}
          <div
            className="flex items-center gap-2 flex-wrap"
            role="group"
            aria-label="Filter portfolios by category"
          >
            {CATS.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setCategory(id)}
                aria-pressed={category === id}
                className="badge flex items-center gap-1.5 cursor-pointer transition-all duration-200"
                style={category === id ? {
                  background: 'var(--accent)',
                  color: '#fff',
                  border: '1px solid var(--accent)',
                  boxShadow: '0 0 16px var(--accent-glow)',
                } : {
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border)',
                }}
                onMouseEnter={e => {
                  if (category !== id) (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-hover)';
                }}
                onMouseLeave={e => {
                  if (category !== id) (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                }}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div role="search" className="w-full sm:max-w-xs" style={{ position: 'relative' }}>
            <label htmlFor={searchId} className="sr-only">Search portfolios by name or template</label>
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <input
              id={searchId}
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name or template…"
              className="form-input"
              style={{ paddingLeft: '2.5rem', width: '100%' }}
              aria-controls="portfolio-grid"
            />
          </div>
        </div>

        {/* Status */}
        {loading && (
          <div
            className="flex items-center justify-center py-24 gap-3"
            role="status"
            aria-live="polite"
            aria-label="Loading portfolios"
            style={{ color: 'var(--text-muted)' }}
          >
            <Loader2 className="w-5 h-5 animate-spin" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <span className="font-mono text-sm uppercase tracking-widest">Loading…</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="text-center py-12 rounded-2xl text-sm"
            style={{
              color: 'var(--error)',
              background: 'rgba(248,113,113,0.08)',
              border: '1px solid rgba(248,113,113,0.2)',
            }}
          >
            {error}
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div
            className="text-center py-20 glass-card max-w-md mx-auto"
          >
            <LayoutGrid
              className="w-12 h-12 mx-auto mb-4"
              style={{ color: 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <h3 className="font-display font-bold text-xl mb-2" style={{ color: 'var(--text-primary)' }}>
              {search ? `No results for "${search}"` : 'No portfolios yet'}
            </h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
              Be the first to publish yours!
            </p>
            <button onClick={() => navigate('/builder')} className="btn-primary px-8 py-3 text-sm">
              Build yours <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div
            id="portfolio-grid"
            role="list"
            aria-label={`Showing ${filtered.length} portfolios`}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map(p => (
              <div key={p.portfolioId} role="listitem">
                <PortfolioCard
                  p={p}
                  onClick={() => navigate(`/p/${p.portfolioId}`)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryPage;
