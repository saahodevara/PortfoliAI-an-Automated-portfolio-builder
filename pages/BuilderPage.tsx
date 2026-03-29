
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import {
  User, Briefcase, FolderKanban, Plus, Trash2, Github, Linkedin,
  ChevronRight, ChevronLeft, Eye, Wand2, Terminal, FileText,
  LayoutTemplate, Target, Sparkles, Check, X, Settings, BarChart3, Upload,
  Globe, Loader2, Users, Phone, MapPin, ShoppingBag, BookOpen,
  HelpCircle, Star, Megaphone, Building2, MessageSquare
} from 'lucide-react';
import { TEMPLATES } from '../constants';
import { GoogleGenAI } from "@google/genai";
import { PortfolioPurpose } from '../types';
import { generatePortfolioBundle } from '../src/lib/generator/generator';
import { TEMPLATE_REGISTRY } from '../src/lib/generator/templates_registry';
import { DynamicFieldGenerator } from '../src/components/DynamicFieldGenerator';
import { getTemplateManifest } from '../src/templates';
import { deployToNetlify } from '../src/lib/deployService';
import { uploadFileSafe } from '../src/lib/storage';
import { publishPortfolio } from '../src/lib/publishPortfolio';

/* ── Reusable field helpers (CSS-variable themed) ────────── */
const Label: React.FC<{ children: React.ReactNode; htmlFor?: string }> = ({ children, htmlFor }) => (
  <label
    htmlFor={htmlFor}
    className="form-label"
    style={{ color: 'var(--text-muted)' }}
  >
    {children}
  </label>
);

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => (
  <input {...props} className={`form-input ${className ?? ''}`} />
);

/* ── Purpose & step config ───────────────────────────────── */
const PURPOSES: { id: PortfolioPurpose; label: string; desc: string; icon: string }[] = [
  {
    id: 'Job Search',
    label: 'Employee / Fresher',
    desc: 'Secure your next role. Optimized for ATS and recruiters. Highlights education & experience.',
    icon: '🎓',
  },
  {
    id: 'Business',
    label: 'Business Portfolio',
    desc: 'Grow your company. Showcase services, brand story, and social proof to win clients.',
    icon: '🏢',
  },
];

/* ── AI generation ───────────────────────────────────────── */
async function runAI(prompt: string): Promise<string> {
  const apiKey =
    (import.meta.env.VITE_GEMINI_API_KEY as string) ||
    (process.env.GEMINI_API_KEY as string) ||
    (process.env.API_KEY as string);
  if (!apiKey) throw new Error('Gemini API key not configured. Add VITE_GEMINI_API_KEY to your .env file.');
  const ai = new GoogleGenAI({ apiKey });
  const res = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });
  const text = res.candidates?.[0]?.content?.parts?.[0]?.text ?? res.text ?? '';
  return text.trim();
}

const BuilderPage: React.FC = () => {
  const { portfolioData, updateBasics, updateConfig, addExperience, removeExperience, addProject, removeProject, selectTemplate, setPurpose, updateSkills } = usePortfolio();
  const { user } = useAuth();
  const navigate = useNavigate();

  const manifest = portfolioData.templateId ? getTemplateManifest(portfolioData.templateId) : null;

  const [phase, setPhase] = useState<'PURPOSE' | 'TEMPLATE' | 'BUILD'>('PURPOSE');
  const [step, setStep]   = useState(1);

  const [aiLoading, setAiLoading]     = useState<string | null>(null);
  const [aiSuggestion, setAiSuggestion] = useState<{ field: string; text: string } | null>(null);

  const [newExp,  setNewExp]  = useState({ company: '', role: '', duration: '', description: '' });
  const [newProj, setNewProj] = useState({ name: '', techStack: '', imageUrl: '', description: '', link: '', userStory: '' });
  const [skillInput, setSkillInput] = useState('');

  // Business-specific new-item state
  const [newTeamMember, setNewTeamMember] = useState({ name: '', role: '', bio: '', imageUrl: '', linkedin: '' });
  const [newProduct,    setNewProduct]    = useState({ name: '', description: '', price: '', imageUrl: '', purchaseLink: '' });
  const [newBlogPost,   setNewBlogPost]   = useState({ title: '', excerpt: '', category: '', publishedAt: '', imageUrl: '', link: '' });
  const [newFaq,        setNewFaq]        = useState({ question: '', answer: '' });
  const [newTestimonial,setNewTestimonial]= useState({ author: '', role: '', company: '', content: '', rating: 5, avatarUrl: '' });

  const [isExporting,  setIsExporting]  = useState(false);
  const [isDeploying,  setIsDeploying]  = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isUploading,  setIsUploading]  = useState(false);

  // Template sub-category filter (for Job Search purpose)
  const [subCat, setSubCat] = useState<'fresher' | 'employee'>('employee');

  const [deployUrl, setDeployUrl]   = useState<string | null>(null);
  const [publishMsg, setPublishMsg] = useState<string | null>(null);

  /* ── AI helpers ── */
  const generateWithAI = async (field: string, ctx: any = {}) => {
    setAiLoading(field);
    setAiSuggestion(null);
    try {
      const { purpose, title, name } = portfolioData;
      let prompt = '';
      if (field === 'bio') {
        prompt = purpose === 'Business'
          ? `Write a compelling 3-sentence "About Us" bio for a business named "${name}". Goal: Win client trust. Tone: Corporate yet modern.`
          : `Write a professional 3-sentence bio for a "${title}" whose goal is "${purpose}". Tone: Confident and authentic. Focus on value.`;
      } else if (field === 'skills') {
        prompt = purpose === 'Business'
          ? `List 12 comma-separated core services or expertise areas for a business named "${name}" in the "${title}" industry. Return ONLY the list.`
          : `List 12 comma-separated technical and soft skills for a "${title}". Return ONLY the comma-separated list.`;
      } else if (field === 'exp_desc') {
        prompt = `Write 2-3 action-verb sentences for a role as "${ctx.role}" at "${ctx.company}". Optimize for "${purpose}" portfolio.`;
      } else if (field === 'proj_desc') {
        prompt = `Describe project "${ctx.name}" built with "${ctx.techStack}". Focus on technical challenge. Under 40 words.`;
      }
      const text = await runAI(prompt);
      setAiSuggestion({ field, text });
    } catch (e: any) {
      console.error('AI error', e);
      alert(`AI Generate failed: ${e?.message ?? 'Unknown error'}. Please check your API key and try again.`);
    }
    finally { setAiLoading(null); }
  };

  const acceptAI = () => {
    if (!aiSuggestion) return;
    const { field, text } = aiSuggestion;
    if (field === 'bio')    updateBasics({ bio: text });
    if (field === 'skills') updateSkills([...new Set([...portfolioData.skills, ...text.split(',').map(s => s.trim()).filter(Boolean)])]);
    if (field === 'exp_desc')  setNewExp(p => ({ ...p, description: text }));
    if (field === 'proj_desc') setNewProj(p => ({ ...p, description: text }));
    setAiSuggestion(null);
  };

  /* ── Skills ── */
  const addSkill = () => {
    if (skillInput.trim()) { updateSkills([...portfolioData.skills, skillInput.trim()]); setSkillInput(''); }
  };

  /* ── Export ── */
  const handleExport = async () => {
    if (!portfolioData.templateId) return;
    setIsExporting(true);
    try {
      const tmpl = TEMPLATE_REGISTRY.find(t => t.id === portfolioData.templateId) ?? TEMPLATE_REGISTRY[0];
      const blob = await generatePortfolioBundle(portfolioData, tmpl.files);
      const url  = window.URL.createObjectURL(blob);
      const a    = Object.assign(document.createElement('a'), {
        href: url,
        download: `${portfolioData.name.replace(/\s+/g, '_')}_Portfolio.zip`,
      });
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (e) { console.error(e); }
    finally { setIsExporting(false); }
  };

  /* ── Deploy ── */
  const handleDeploy = async () => {
    if (!portfolioData.templateId) return;
    setIsDeploying(true); setDeployUrl(null);
    try {
      const tmpl = TEMPLATE_REGISTRY.find(t => t.id === portfolioData.templateId) ?? TEMPLATE_REGISTRY[0];
      const blob = await generatePortfolioBundle(portfolioData, tmpl.files);
      const name = portfolioData.name
        ? portfolioData.name.toLowerCase().replace(/[^a-z0-9-]/g, '-') + '-' + Math.random().toString(36).slice(2, 7)
        : undefined;
      const res = await deployToNetlify(blob, name);
      if (res.success && res.url) setDeployUrl(res.url);
      else alert(`Deploy failed: ${res.error ?? 'Unknown error'}`);
    } catch (e) { console.error(e); alert('Unexpected deploy error.'); }
    finally { setIsDeploying(false); }
  };

  /* ── Publish ── */
  const handlePublish = async () => {
    if (!portfolioData.templateId || !user) return;
    setIsPublishing(true); setPublishMsg(null);
    try {
      const portfolioId = `${user.id}_${Date.now()}`;
      const category = portfolioData.purpose === 'Business' ? 'business'
        : portfolioData.purpose === 'Job Search' ? 'employee'
        : 'fresher';
      await publishPortfolio(
        portfolioId,
        portfolioData,
        user.id,
        user.name || portfolioData.name || 'Anonymous',
        category,
        portfolioData.skills.slice(0, 6),
      );
      setPublishMsg('🎉 Published to Showcase! Check it in the Gallery.');
    } catch (e: any) {
      setPublishMsg(`Failed: ${e.message ?? 'Unknown error'}`);
    } finally { setIsPublishing(false); }
  };

  /* ── AI suggestion banner ── */
  const AISuggestion = ({ field }: { field: string }) =>
    aiSuggestion?.field === field ? (
      <div
        className="p-4 rounded-xl my-4 animate-scale-in"
        style={{ background: 'var(--accent-dim)', border: '1px solid rgba(167,139,250,0.25)' }}
        role="region"
        aria-live="polite"
        aria-label="AI suggestion"
      >
        <p className="text-sm mb-3 font-mono leading-relaxed" style={{ color: 'var(--text-primary)' }}>
          {aiSuggestion.text}
        </p>
        <div className="flex gap-2">
          <button onClick={acceptAI} className="btn-primary py-1.5 px-4 text-xs gap-1.5">
            <Check className="w-3 h-3" aria-hidden="true" /> Accept
          </button>
          <button onClick={() => setAiSuggestion(null)} className="btn-ghost py-1.5 px-4 text-xs">
            <X className="w-3 h-3" aria-hidden="true" /> Discard
          </button>
        </div>
      </div>
    ) : null;

  /* ── AI button ── */
  const AIBtn = ({ field, ctx, disabled: dis }: { field: string; ctx?: any; disabled?: boolean }) => (
    <button
      type="button"
      onClick={() => generateWithAI(field, ctx)}
      disabled={!!aiLoading || dis}
      className="badge badge-accent cursor-pointer gap-1.5 transition-opacity hover:opacity-80 disabled:opacity-40"
      aria-live="polite"
      aria-label={aiLoading === field ? 'Generating with AI…' : 'Generate with AI'}
    >
      {aiLoading === field
        ? <><Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" /> Generating…</>
        : <><Wand2 className="w-3 h-3" aria-hidden="true" /> AI Generate</>
      }
    </button>
  );

  /* ========================================================
     PHASE 1: PURPOSE
     ======================================================== */
  if (phase === 'PURPOSE') {
    return (
      <div className="page-wrapper">
        <div className="container py-16">
          <div className="text-center mb-12 animate-slide-up">
            <span className="badge badge-accent mb-4">
              <Target className="w-3 h-3" aria-hidden="true" /> Step 1 of 3
            </span>
            <h1
              className="font-display font-bold mb-3"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--text-primary)' }}
            >
              What's your <span className="gradient-text font-serif italic">goal?</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto' }}>
              Our AI adapts tone, structure, and content suggestions based on your primary objective.
            </p>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
            role="radiogroup"
            aria-label="Select portfolio purpose"
          >
            {PURPOSES.map(p => (
              <button
                key={p.id}
                role="radio"
                aria-checked="false"
                onClick={() => { setPurpose(p.id); setPhase('TEMPLATE'); }}
                className="glass-card text-left group transition-all duration-300 hover:border-accent"
                style={{ cursor: 'pointer' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}
              >
                <div className="text-4xl mb-5" aria-hidden="true">{p.icon}</div>
                <h2
                  className="font-display font-bold text-xl mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {p.label}
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {p.desc}
                </p>
                <div
                  className="mt-6 flex items-center gap-2 text-sm font-semibold"
                  style={{ color: 'var(--accent)' }}
                  aria-hidden="true"
                >
                  Select <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ========================================================
     PHASE 2: TEMPLATE SELECTION
     ======================================================== */
  if (phase === 'TEMPLATE') {
    const isBiz = portfolioData.purpose === 'Business';

    // Filter templates by purpose
    const purposeFiltered = TEMPLATES.filter(t =>
      isBiz ? t.category === 'business' : (t.category === 'fresher' || t.category === 'employee')
    );

    const visibleTemplates = isBiz
      ? purposeFiltered
      : purposeFiltered.filter(t => t.category === subCat);

    return (
      <div className="page-wrapper">
        <div className="container py-16">
          <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
            <button
              onClick={() => setPhase('PURPOSE')}
              className="btn-ghost gap-2 text-sm"
              aria-label="Back to purpose selection"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Back
            </button>
            <span className="badge badge-accent">
              <LayoutTemplate className="w-3 h-3" aria-hidden="true" /> Step 2 of 3
            </span>
          </div>

          <div className="text-center mb-10 animate-slide-up">
            <h1
              className="font-display font-bold mb-3"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--text-primary)' }}
            >
              Choose your <span className="gradient-text font-serif italic">style</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Each template generates completely unique code with trending animations and layout.
            </p>
          </div>

          {/* Sub-category tabs for Job Search */}
          {!isBiz && (
            <div className="flex justify-center gap-3 mb-10" role="tablist" aria-label="Portfolio category">
              {(['fresher', 'employee'] as const).map(cat => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={subCat === cat}
                  onClick={() => setSubCat(cat)}
                  className="px-6 py-2.5 rounded-xl text-sm font-display font-bold capitalize transition-all"
                  style={subCat === cat ? {
                    background: 'var(--accent)',
                    color: '#fff',
                    boxShadow: '0 0 18px var(--accent-glow)',
                  } : {
                    background: 'var(--bg-elevated)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {cat === 'fresher' ? '🎓 Fresher / Student' : '💼 Employee / Professional'}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {visibleTemplates.map((tmpl, i) => (
              <div
                key={tmpl.id}
                className="overflow-hidden flex flex-col relative group cursor-pointer rounded-2xl transition-all duration-300"
                style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}
                onClick={() => { selectTemplate(tmpl.id); setPhase('BUILD'); }}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { selectTemplate(tmpl.id); setPhase('BUILD'); } }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}
                tabIndex={0}
                role="button"
                aria-label={`Select ${tmpl.name} template`}
              >
                {i === 0 && (
                  <div className="absolute top-3 left-3 z-10 badge badge-success" aria-label="Most popular">
                    ★ Popular
                  </div>
                )}

                {/* Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden" style={{ background: 'var(--bg-elevated)' }}>
                  <img
                    src={tmpl.previewImage}
                    alt={`${tmpl.name} template preview`}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                    style={{ opacity: 0.85 }}
                    onError={e => {
                      (e.currentTarget as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  {/* Gradient overlay on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 100%)' }}
                  >
                    <span
                      className="px-5 py-2.5 rounded-xl text-sm font-display font-bold text-white"
                      style={{ background: 'var(--accent)', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
                    >
                      Select This Template
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-2">
                    {/* Accent color dot */}
                    {tmpl.accentColor && (
                      <span
                        className="w-3 h-3 rounded-full flex-shrink-0 ring-2 ring-white/20"
                        style={{ background: tmpl.accentColor }}
                        title={`Accent: ${tmpl.accentColor}`}
                      />
                    )}
                    <h3 className="font-display font-bold text-base leading-tight" style={{ color: 'var(--text-primary)' }}>
                      {tmpl.name}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed mb-3 flex-1" style={{ color: 'var(--text-secondary)' }}>
                    {tmpl.description}
                  </p>
                  {/* Tags */}
                  {tmpl.tags && tmpl.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-auto">
                      {tmpl.tags.slice(0, 3).map(tag => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 rounded-md font-mono"
                          style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ========================================================
     PHASE 3: BUILD FORM
     ======================================================== */
  const isBusiness = portfolioData.purpose === 'Business';
  const STEPS = isBusiness ? [
    { id: 1,  label: 'Identity',      icon: User },
    { id: 2,  label: 'About Us',      icon: Building2 },
    { id: 3,  label: 'Contact',       icon: Phone },
    { id: 4,  label: 'Services',      icon: Sparkles },
    { id: 5,  label: 'Products',      icon: ShoppingBag },
    { id: 6,  label: 'Blog',          icon: BookOpen },
    { id: 7,  label: 'FAQ',           icon: HelpCircle },
    { id: 8,  label: 'Testimonials',  icon: Star },
    { id: 9,  label: 'Landing Page',  icon: Megaphone },
    { id: 10, label: 'Design',        icon: Settings },
  ] : [
    { id: 1, label: 'Identity',  icon: User },
    { id: 2, label: 'Skills',    icon: Sparkles },
    { id: 3, label: 'History',   icon: Briefcase },
    { id: 4, label: 'Projects',  icon: FolderKanban },
    { id: 5, label: 'Design',    icon: Settings },
  ];

  const totalSteps = STEPS.length;
  const progress   = Math.round((step / totalSteps) * 100);

  return (
    <div className="page-wrapper pb-20">
      <div className="container">

        {/* Builder header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-8 mb-4">
          <div>
            <button
              onClick={() => setPhase('TEMPLATE')}
              className="btn-ghost text-xs gap-1.5 mb-2"
              aria-label="Change template"
            >
              <ChevronLeft className="w-3 h-3" aria-hidden="true" /> Change template
            </button>
            <h1 className="font-display font-bold text-2xl" style={{ color: 'var(--text-primary)' }}>
              Portfolio Builder{' '}
              <span className="badge badge-accent ml-2" style={{ verticalAlign: 'middle' }}>
                Step 3 of 3
              </span>
            </h1>
          </div>
          <button
            onClick={() => navigate('/preview')}
            className="btn-secondary gap-2 text-sm self-start md:self-auto"
            aria-label="Preview your portfolio"
          >
            <Eye className="w-4 h-4" aria-hidden="true" /> Live Preview
          </button>
        </div>

        {/* Progress bar */}
        <div
          className="progress-bar mb-8"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Step ${step} of ${totalSteps} — ${STEPS[step - 1]?.label}`}
        >
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* ── Sidebar nav (desktop) / Tab bar (mobile) ── */}
          <nav
            className="lg:col-span-3"
            aria-label="Builder steps navigation"
          >
            {/* Mobile: horizontal scrolling tabs */}
            <div
              className="flex gap-2 overflow-x-auto pb-3 lg:hidden scrollbar-thin"
              role="tablist"
              aria-label="Form steps"
            >
              {STEPS.map(s => (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={step === s.id}
                  aria-controls={`step-panel-${s.id}`}
                  onClick={() => setStep(s.id)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-display font-bold whitespace-nowrap transition-all"
                  style={step === s.id ? {
                    background: 'var(--accent)',
                    color: '#fff',
                    boxShadow: '0 0 16px var(--accent-glow)',
                  } : {
                    background: 'var(--bg-elevated)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <s.icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {s.label}
                </button>
              ))}
            </div>

            {/* Desktop: vertical list */}
            <div className="hidden lg:flex flex-col gap-1.5 sticky top-24" role="tablist" aria-orientation="vertical">
              {STEPS.map(s => (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={step === s.id}
                  aria-controls={`step-panel-${s.id}`}
                  onClick={() => setStep(s.id)}
                  className="w-full px-4 py-3.5 rounded-xl text-sm font-display font-bold flex items-center justify-between transition-all"
                  style={step === s.id ? {
                    background: 'var(--accent)',
                    color: '#fff',
                    boxShadow: '0 4px 20px var(--accent-glow)',
                  } : {
                    background: 'var(--bg-elevated)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <span className="flex items-center gap-3">
                    <s.icon className="w-4 h-4" aria-hidden="true" /> {s.label}
                  </span>
                  {s.id < step && (
                    <Check className="w-3.5 h-3.5 opacity-70" aria-hidden="true" aria-label="Completed" />
                  )}
                </button>
              ))}
            </div>
          </nav>

          {/* ── Main form content ── */}
          <div className="lg:col-span-9">
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}
            >
              {/* Gradient top accent */}
              <div
                aria-hidden="true"
                style={{
                  height: 2,
                  background: 'linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent-3))',
                }}
              />

              <div
                id={`step-panel-${step}`}
                role="tabpanel"
                aria-label={STEPS[step - 1]?.label}
                className="p-6 md:p-10 min-h-[580px] flex flex-col"
              >

                {/* ──── STEP 1: IDENTITY ──── */}
                {step === 1 && (
                  <div className="space-y-6 animate-slide-right flex-1">
                    <StepHeader
                      title={isBusiness ? 'Business Identity' : 'Personal Identity'}
                      desc="Core profile information that will appear throughout your portfolio."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="form-field">
                        <Label htmlFor="field-name">{isBusiness ? 'Business Name' : 'Display Name'}</Label>
                        <Input
                          id="field-name"
                          placeholder={isBusiness ? 'e.g. Nexus Design Co.' : 'e.g. Alex Rivera'}
                          value={portfolioData.name || ''}
                          onChange={e => updateBasics({ name: e.target.value })}
                          aria-required="true"
                        />
                      </div>

                      <div className="form-field">
                        <Label htmlFor="field-title">{isBusiness ? 'Industry / Niche' : 'Professional Role'}</Label>
                        <Input
                          id="field-title"
                          placeholder={isBusiness ? 'e.g. Creative Agency' : 'e.g. Full Stack Engineer'}
                          value={portfolioData.title || ''}
                          onChange={e => updateBasics({ title: e.target.value })}
                        />
                      </div>

                      <div className="form-field">
                        <Label htmlFor="field-email">Contact Email</Label>
                        <Input
                          id="field-email"
                          type="email"
                          autoComplete="email"
                          placeholder="hello@example.com"
                          value={portfolioData.email || ''}
                          onChange={e => updateBasics({ email: e.target.value })}
                          aria-required="true"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="form-field">
                          <Label htmlFor="field-github">
                            <Github className="w-3 h-3 inline mr-1" aria-hidden="true" />
                            GitHub
                          </Label>
                          <Input
                            id="field-github"
                            placeholder="username"
                            value={portfolioData.github || ''}
                            onChange={e => updateBasics({ github: e.target.value })}
                          />
                        </div>
                        <div className="form-field">
                          <Label htmlFor="field-linkedin">
                            <Linkedin className="w-3 h-3 inline mr-1" aria-hidden="true" />
                            LinkedIn
                          </Label>
                          <Input
                            id="field-linkedin"
                            placeholder="profile-url"
                            value={portfolioData.linkedin || ''}
                            onChange={e => updateBasics({ linkedin: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="form-field">
                          <Label htmlFor="field-instagram">Instagram</Label>
                          <Input
                            id="field-instagram"
                            placeholder="@username"
                            value={portfolioData.instagram || ''}
                            onChange={e => updateBasics({ instagram: e.target.value })}
                          />
                        </div>
                        <div className="form-field">
                          <Label htmlFor="field-twitter">Twitter / X</Label>
                          <Input
                            id="field-twitter"
                            placeholder="@username"
                            value={portfolioData.twitter || ''}
                            onChange={e => updateBasics({ twitter: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="md:col-span-2 form-field">
                        <div className="flex justify-between items-center mb-1.5">
                          <Label htmlFor="field-bio">
                            {isBusiness ? 'About the Business' : 'Professional Bio'}
                          </Label>
                          <AIBtn field="bio" />
                        </div>
                        <AISuggestion field="bio" />
                        <textarea
                          id="field-bio"
                          rows={4}
                          className="form-textarea"
                          placeholder="Describe your expertise, background, and what sets you apart…"
                          value={portfolioData.bio}
                          onChange={e => updateBasics({ bio: e.target.value })}
                          aria-describedby={aiSuggestion?.field === 'bio' ? 'ai-suggestion-bio' : undefined}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* ──── STEP 2: ABOUT US (Business) ──── */}
                {step === 2 && isBusiness && (
                  <div className="space-y-6 animate-slide-right flex-1">
                    <StepHeader title="About Us" desc="Company information, brand story, logo, and team members." />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="form-field">
                        <Label htmlFor="field-customers">Customers Count</Label>
                        <Input id="field-customers" placeholder="e.g. 500+ Happy Clients"
                          value={portfolioData.customersCount || ''} onChange={e => updateBasics({ customersCount: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <Label htmlFor="field-reviews-b">Average Rating</Label>
                        <Input id="field-reviews-b" placeholder="e.g. 4.9/5 ★"
                          value={portfolioData.reviews || ''} onChange={e => updateBasics({ reviews: e.target.value })} />
                      </div>
                    </div>
                    <div className="form-field">
                      <Label htmlFor="field-logo">Company Logo URL</Label>
                      <Input id="field-logo" type="url" placeholder="https://yoursite.com/logo.png"
                        value={portfolioData.logoUrl || ''} onChange={e => updateBasics({ logoUrl: e.target.value })} />
                    </div>
                    <div className="form-field">
                      <Label htmlFor="field-companyInfo">Company Information</Label>
                      <textarea id="field-companyInfo" rows={3} className="form-textarea"
                        placeholder="Brief overview of your company's mission and values…"
                        value={portfolioData.companyInfo || ''} onChange={e => updateBasics({ companyInfo: e.target.value })} />
                    </div>
                    <div className="form-field">
                      <Label htmlFor="field-brandStory">Brand Story</Label>
                      <textarea id="field-brandStory" rows={3} className="form-textarea"
                        placeholder="How did the company start? What's the origin story and vision…"
                        value={portfolioData.brandStory || ''} onChange={e => updateBasics({ brandStory: e.target.value })} />
                    </div>
                    <div>
                      <Label>Team Members</Label>
                      <div className="space-y-2 mt-2 mb-3" role="list">
                        {(portfolioData.teamMembers || []).map(m => (
                          <div key={m.id} role="listitem" className="flex items-center justify-between gap-3 p-3 rounded-xl"
                            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                            <div className="flex items-center gap-3">
                              <Users className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--accent)' }} />
                              <div>
                                <div className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{m.name}</div>
                                <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{m.role}</div>
                              </div>
                            </div>
                            <button onClick={() => updateBasics({ teamMembers: (portfolioData.teamMembers || []).filter(x => x.id !== m.id) })}
                              className="btn-icon" aria-label={`Remove ${m.name}`}>
                              <Trash2 className="w-3.5 h-3.5 text-red-400" />
                            </button>
                          </div>
                        ))}
                      </div>
                      <fieldset className="p-4 rounded-xl space-y-3" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                        <legend className="font-display font-bold text-xs px-1" style={{ color: 'var(--text-secondary)' }}>Add Team Member</legend>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <Input placeholder="Full name" value={newTeamMember.name} onChange={e => setNewTeamMember(p => ({ ...p, name: e.target.value }))} />
                          <Input placeholder="Role / Title" value={newTeamMember.role} onChange={e => setNewTeamMember(p => ({ ...p, role: e.target.value }))} />
                          <Input placeholder="Short bio" value={newTeamMember.bio} onChange={e => setNewTeamMember(p => ({ ...p, bio: e.target.value }))} />
                          <Input placeholder="LinkedIn URL (optional)" value={newTeamMember.linkedin} onChange={e => setNewTeamMember(p => ({ ...p, linkedin: e.target.value }))} />
                        </div>
                        <button disabled={!newTeamMember.name || !newTeamMember.role} className="btn-secondary gap-2 text-sm"
                          onClick={() => { updateBasics({ teamMembers: [...(portfolioData.teamMembers || []), { id: Date.now().toString(), ...newTeamMember }] }); setNewTeamMember({ name: '', role: '', bio: '', imageUrl: '', linkedin: '' }); }}>
                          <Plus className="w-4 h-4" /> Add Member
                        </button>
                      </fieldset>
                    </div>
                  </div>
                )}

                {/* ──── STEP 3: CONTACT (Business) ──── */}
                {step === 3 && isBusiness && (
                  <div className="space-y-6 animate-slide-right flex-1">
                    <StepHeader title="Contact Page" desc="Phone number, physical address, and location map." />
                    <div className="space-y-5 max-w-xl">
                      <div className="form-field">
                        <Label htmlFor="field-phone">Phone Number</Label>
                        <Input id="field-phone" type="tel" placeholder="+1 (555) 000-0000"
                          value={portfolioData.phone || ''} onChange={e => updateBasics({ phone: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <Label htmlFor="field-location">Location / Address</Label>
                        <Input id="field-location" placeholder="123 Main St, New York, NY 10001"
                          value={portfolioData.location || ''} onChange={e => updateBasics({ location: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <Label htmlFor="field-mapEmbed">Google Maps Embed URL</Label>
                        <Input id="field-mapEmbed" type="url" placeholder="https://maps.google.com/maps?q=...&output=embed"
                          value={portfolioData.mapEmbedUrl || ''} onChange={e => updateBasics({ mapEmbedUrl: e.target.value })} />
                        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                          Google Maps → Share → Embed a map → Copy the src URL.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* ──── STEP 4: SERVICES (Business) ──── */}
                {step === 4 && isBusiness && (
                  <div className="space-y-6 animate-slide-right flex-1">
                    <div className="flex justify-between items-center">
                      <StepHeader title="Services & Expertise" desc="Core services or expertise areas your business offers." />
                      <AIBtn field="skills" disabled={!portfolioData.title} />
                    </div>
                    <AISuggestion field="skills" />
                    <div className="flex gap-3">
                      <Input aria-label="Add a service" placeholder="e.g. Brand Design, SEO, Web Development"
                        value={skillInput} onChange={e => setSkillInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())} style={{ flex: 1 }} />
                      <button onClick={addSkill} className="btn-primary px-6 text-sm"><Plus className="w-4 h-4" /></button>
                    </div>
                    <div className="flex flex-wrap gap-2 min-h-[80px] p-4 rounded-xl"
                      style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }} role="list">
                      {portfolioData.skills.length === 0 && <span className="text-sm italic" style={{ color: 'var(--text-muted)' }}>No services added yet.</span>}
                      {portfolioData.skills.map((s, i) => (
                        <div key={i} role="listitem" className="skill-chip group">{s}
                          <button onClick={() => updateSkills(portfolioData.skills.filter(x => x !== s))} className="ml-1 opacity-50 group-hover:opacity-100 transition-opacity" aria-label={`Remove: ${s}`}>
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && !isBusiness && (
                  <div className="space-y-6 animate-slide-right flex-1">
                    <div className="flex justify-between items-center">
                      <StepHeader title="Skills & Technologies" desc="Core competencies and tools you work with." />
                      <AIBtn
                        field="skills"
                        disabled={!portfolioData.title}
                      />
                    </div>
                    <AISuggestion field="skills" />

                    <div className="flex gap-3">
                      <Input
                        id="skill-input"
                        aria-label="Add a skill"
                        placeholder="e.g. React, Figma, Python"
                        value={skillInput}
                        onChange={e => setSkillInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                        style={{ flex: 1 }}
                      />
                      <button onClick={addSkill} className="btn-primary px-6 text-sm" aria-label="Add skill">
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div
                      className="flex flex-wrap gap-2 min-h-[80px] p-4 rounded-xl"
                      style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
                      role="list"
                      aria-label="Added skills"
                    >
                      {portfolioData.skills.length === 0 && (
                        <span className="text-sm italic" style={{ color: 'var(--text-muted)' }}>
                          No skills added yet.
                        </span>
                      )}
                      {portfolioData.skills.map((s, i) => (
                        <div
                          key={i}
                          role="listitem"
                          className="skill-chip group"
                        >
                          {s}
                          <button
                            onClick={() => updateSkills(portfolioData.skills.filter(x => x !== s))}
                            className="ml-1 opacity-50 group-hover:opacity-100 transition-opacity"
                            aria-label={`Remove skill: ${s}`}
                          >
                            <X className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ──── STEP 3 (Job Search): EXPERIENCE ──── */}
                {step === 3 && !isBusiness && (
                  <div className="space-y-6 animate-slide-right flex-1">
                    <StepHeader
                      title={isBusiness ? 'Service History' : 'Work Experience'}
                      desc="Add your work history or key projects delivered."
                    />

                    {/* Existing entries */}
                    <div className="space-y-3" role="list" aria-label="Experience entries">
                      {portfolioData.experiences.map(exp => (
                        <div
                          key={exp.id}
                          role="listitem"
                          className="p-5 rounded-xl flex justify-between items-start gap-4 group"
                          style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1 flex-wrap">
                              <span className="font-display font-bold" style={{ color: 'var(--text-primary)' }}>
                                {exp.role}
                              </span>
                              <span
                                className="badge badge-muted"
                                aria-label={`at ${exp.company}`}
                              >
                                @{exp.company}
                              </span>
                            </div>
                            <p className="font-mono text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
                              {exp.duration}
                            </p>
                            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                              {exp.description}
                            </p>
                          </div>
                          <button
                            onClick={() => removeExperience(exp.id)}
                            className="btn-icon flex-shrink-0"
                            aria-label={`Remove experience at ${exp.company}`}
                          >
                            <Trash2 className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Add new entry */}
                    <fieldset
                      className="p-6 rounded-xl space-y-4"
                      style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
                    >
                      <legend
                        className="font-display font-bold text-sm px-1"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Add New Entry
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="form-field">
                          <Label htmlFor="exp-company">Company / Client</Label>
                          <Input id="exp-company" placeholder="Company name" value={newExp.company} onChange={e => setNewExp(p => ({ ...p, company: e.target.value }))} />
                        </div>
                        <div className="form-field">
                          <Label htmlFor="exp-role">Role / Title</Label>
                          <Input id="exp-role" placeholder="Your role" value={newExp.role} onChange={e => setNewExp(p => ({ ...p, role: e.target.value }))} />
                        </div>
                        <div className="form-field sm:col-span-2">
                          <Label htmlFor="exp-duration">Duration</Label>
                          <Input id="exp-duration" placeholder="e.g. Jan 2020 – Present" value={newExp.duration} onChange={e => setNewExp(p => ({ ...p, duration: e.target.value }))} />
                        </div>
                      </div>
                      <div className="form-field">
                        <div className="flex justify-between items-center mb-1.5">
                          <Label htmlFor="exp-desc">Description</Label>
                          <AIBtn field="exp_desc" ctx={{ role: newExp.role, company: newExp.company }} disabled={!newExp.role} />
                        </div>
                        <AISuggestion field="exp_desc" />
                        <textarea
                          id="exp-desc"
                          rows={3}
                          className="form-textarea"
                          placeholder="Key achievements and responsibilities…"
                          value={newExp.description}
                          onChange={e => setNewExp(p => ({ ...p, description: e.target.value }))}
                        />
                      </div>
                      <button
                        onClick={() => {
                          if (newExp.company && newExp.role) {
                            addExperience({ ...newExp, id: Date.now().toString() });
                            setNewExp({ company: '', role: '', duration: '', description: '' });
                          }
                        }}
                        disabled={!newExp.company || !newExp.role}
                        className="btn-secondary w-full gap-2 text-sm"
                        aria-label="Add experience entry"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" /> Add Entry
                      </button>
                    </fieldset>
                  </div>
                )}

                {/* ──── STEP 4 (Job Search): PROJECTS ──── */}
                {step === 4 && !isBusiness && (
                  <div className="space-y-6 animate-slide-right flex-1">
                    <StepHeader
                      title="Projects & Case Studies"
                      desc="Showcase your best work with images and descriptions."
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" role="list" aria-label="Portfolio projects">
                      {portfolioData.projects.map(proj => (
                        <div
                          key={proj.id}
                          role="listitem"
                          className="p-4 rounded-xl group"
                          style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-display font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                              {proj.name}
                            </h3>
                            <button
                              onClick={() => removeProject(proj.id)}
                              className="btn-icon w-7 h-7 flex-shrink-0"
                              aria-label={`Remove project: ${proj.name}`}
                            >
                              <Trash2 className="w-3 h-3 text-red-400" aria-hidden="true" />
                            </button>
                          </div>
                          {proj.imageUrl && (
                            <img
                              src={proj.imageUrl}
                              alt={`${proj.name} project screenshot`}
                              className="w-full h-28 object-cover rounded-lg mb-3"
                            />
                          )}
                          <p className="text-xs mb-2 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                            {proj.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {proj.techStack.map(t => (
                              <span key={t} className="badge badge-muted">{t}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Add new project */}
                    <fieldset
                      className="p-6 rounded-xl space-y-4"
                      style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
                    >
                      <legend className="font-display font-bold text-sm px-1" style={{ color: 'var(--text-secondary)' }}>
                        Add New Project
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="form-field">
                          <Label htmlFor="proj-name">Project Name</Label>
                          <Input id="proj-name" placeholder="My Awesome App" value={newProj.name} onChange={e => setNewProj(p => ({ ...p, name: e.target.value }))} />
                        </div>
                        <div className="form-field">
                          <Label htmlFor="proj-tech">Tech Stack / Tags</Label>
                          <Input id="proj-tech" placeholder="React, Node, Postgres" value={newProj.techStack} onChange={e => setNewProj(p => ({ ...p, techStack: e.target.value }))} />
                        </div>
                        <div className="form-field">
                          <Label htmlFor="proj-link">Live URL</Label>
                          <Input id="proj-link" type="url" placeholder="https://myproject.com" value={newProj.link} onChange={e => setNewProj(p => ({ ...p, link: e.target.value }))} />
                        </div>
                        <div className="form-field">
                          <Label htmlFor="proj-image">Project Screenshot</Label>
                          <div className="flex items-center gap-3">
                            <div
                              className="relative flex-1 flex items-center gap-3 rounded-xl py-2.5 px-4 cursor-pointer transition-colors"
                              style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}
                            >
                              <Upload className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                              <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                                {isUploading ? 'Uploading…' : newProj.imageUrl ? 'Image uploaded ✓' : 'Upload image'}
                              </span>
                              <input
                                id="proj-image"
                                type="file"
                                accept="image/*"
                                aria-label="Upload project screenshot"
                                className="absolute inset-0 opacity-0 cursor-pointer"
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  if (file.size > 5 * 1024 * 1024) { alert('Image must be under 5 MB'); return; }
                                  setIsUploading(true);
                                  try {
                                    const url = await uploadFileSafe(file, 'projects');
                                    setNewProj(p => ({ ...p, imageUrl: url }));
                                  } catch (err: any) {
                                    console.error('Image upload error:', err);
                                    alert(`Upload failed: ${err?.message ?? 'Unknown error'}`);
                                  }
                                  finally { setIsUploading(false); }
                                }}
                              />
                            </div>
                            {newProj.imageUrl && !isUploading && (
                              <img src={newProj.imageUrl} alt="Project preview thumbnail" className="h-10 w-10 object-cover rounded-lg" />
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="form-field">
                        <div className="flex justify-between items-center mb-1.5">
                          <Label htmlFor="proj-desc">Description</Label>
                          <AIBtn field="proj_desc" ctx={{ name: newProj.name, techStack: newProj.techStack }} disabled={!newProj.name} />
                        </div>
                        <AISuggestion field="proj_desc" />
                        <textarea
                          id="proj-desc"
                          rows={3}
                          className="form-textarea"
                          placeholder="Describe what you built and the technical challenge you solved…"
                          value={newProj.description}
                          onChange={e => setNewProj(p => ({ ...p, description: e.target.value }))}
                        />
                      </div>

                      <button
                        onClick={() => {
                          if (newProj.name) {
                            addProject({
                              ...newProj,
                              id: Date.now().toString(),
                              techStack: newProj.techStack.split(',').map(s => s.trim()).filter(Boolean),
                            });
                        setNewProj({ name: '', techStack: '', imageUrl: '', description: '', link: '', userStory: '' });
                          }
                        }}
                        disabled={!newProj.name}
                        className="btn-secondary w-full gap-2 text-sm"
                        aria-label="Add project"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" /> Add Project
                      </button>
                    </fieldset>
                  </div>
                )}

                {/* ──── STEPS 7-11: BUSINESS ONLY ──── */}

                {/* STEP 5: PRODUCTS */}
                {step === 5 && isBusiness && (
                  <div className="space-y-6 animate-slide-right flex-1">
                    <StepHeader title="Product Page" desc="Showcase products with images, pricing, and purchase links." />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" role="list">
                      {(portfolioData.products || []).map(p => (
                        <div key={p.id} role="listitem" className="p-4 rounded-xl group" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                          <div className="flex justify-between items-start mb-1">
                            <div className="font-display font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{p.name}</div>
                            <button onClick={() => updateBasics({ products: (portfolioData.products || []).filter(x => x.id !== p.id) })} className="btn-icon w-7 h-7" aria-label={`Remove ${p.name}`}>
                              <Trash2 className="w-3 h-3 text-red-400" />
                            </button>
                          </div>
                          <div className="font-mono text-xs mb-1" style={{ color: 'var(--accent)' }}>{p.price}</div>
                          <p className="text-xs line-clamp-2" style={{ color: 'var(--text-secondary)' }}>{p.description}</p>
                        </div>
                      ))}
                    </div>
                    <fieldset className="p-5 rounded-xl space-y-4" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                      <legend className="font-display font-bold text-xs px-1" style={{ color: 'var(--text-secondary)' }}>Add Product</legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Input placeholder="Product name" value={newProduct.name} onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))} />
                        <Input placeholder="Price (e.g. $49/mo)" value={newProduct.price} onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))} />
                        <Input placeholder="Image URL (optional)" value={newProduct.imageUrl} onChange={e => setNewProduct(p => ({ ...p, imageUrl: e.target.value }))} />
                        <Input placeholder="Purchase link (optional)" value={newProduct.purchaseLink} onChange={e => setNewProduct(p => ({ ...p, purchaseLink: e.target.value }))} />
                      </div>
                      <textarea rows={2} className="form-textarea" placeholder="Short description…"
                        value={newProduct.description} onChange={e => setNewProduct(p => ({ ...p, description: e.target.value }))} />
                      <button disabled={!newProduct.name || !newProduct.price} className="btn-secondary gap-2 text-sm"
                        onClick={() => { updateBasics({ products: [...(portfolioData.products || []), { id: Date.now().toString(), ...newProduct }] }); setNewProduct({ name: '', description: '', price: '', imageUrl: '', purchaseLink: '' }); }}>
                        <Plus className="w-4 h-4" /> Add Product
                      </button>
                    </fieldset>
                  </div>
                )}

                {/* STEP 6: BLOG */}
                {step === 6 && isBusiness && (
                  <div className="space-y-6 animate-slide-right flex-1">
                    <StepHeader title="Blog" desc="Blog posts with categories and links for social sharing." />
                    <div className="space-y-3" role="list">
                      {(portfolioData.blogPosts || []).map(post => (
                        <div key={post.id} role="listitem" className="p-4 rounded-xl flex justify-between items-start gap-3" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                          <div>
                            <div className="font-display font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{post.title}</div>
                            <div className="flex gap-2 mt-1">
                              <span className="badge badge-muted">{post.category}</span>
                              <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{post.publishedAt}</span>
                            </div>
                          </div>
                          <button onClick={() => updateBasics({ blogPosts: (portfolioData.blogPosts || []).filter(x => x.id !== post.id) })} className="btn-icon" aria-label={`Remove post: ${post.title}`}>
                            <Trash2 className="w-3.5 h-3.5 text-red-400" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <fieldset className="p-5 rounded-xl space-y-3" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                      <legend className="font-display font-bold text-xs px-1" style={{ color: 'var(--text-secondary)' }}>Add Blog Post</legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Input placeholder="Post title" value={newBlogPost.title} onChange={e => setNewBlogPost(p => ({ ...p, title: e.target.value }))} />
                        <Input placeholder="Category (e.g. Design, SEO)" value={newBlogPost.category} onChange={e => setNewBlogPost(p => ({ ...p, category: e.target.value }))} />
                        <Input placeholder="Published date (e.g. Mar 2025)" value={newBlogPost.publishedAt} onChange={e => setNewBlogPost(p => ({ ...p, publishedAt: e.target.value }))} />
                        <Input placeholder="Post link (optional)" value={newBlogPost.link} onChange={e => setNewBlogPost(p => ({ ...p, link: e.target.value }))} />
                      </div>
                      <textarea rows={2} className="form-textarea" placeholder="Short excerpt or summary…"
                        value={newBlogPost.excerpt} onChange={e => setNewBlogPost(p => ({ ...p, excerpt: e.target.value }))} />
                      <button disabled={!newBlogPost.title} className="btn-secondary gap-2 text-sm"
                        onClick={() => { updateBasics({ blogPosts: [...(portfolioData.blogPosts || []), { id: Date.now().toString(), ...newBlogPost }] }); setNewBlogPost({ title: '', excerpt: '', category: '', publishedAt: '', imageUrl: '', link: '' }); }}>
                        <Plus className="w-4 h-4" /> Add Post
                      </button>
                    </fieldset>
                  </div>
                )}

                {/* STEP 7: FAQ */}
                {step === 7 && isBusiness && (
                  <div className="space-y-6 animate-slide-right flex-1">
                    <StepHeader title="FAQ Page" desc="Common questions with concise answers to help visitors." />
                    <div className="space-y-3" role="list">
                      {(portfolioData.faqs || []).map(faq => (
                        <div key={faq.id} role="listitem" className="p-4 rounded-xl" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                          <div className="flex justify-between items-start gap-3 mb-1">
                            <div className="font-display font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{faq.question}</div>
                            <button onClick={() => updateBasics({ faqs: (portfolioData.faqs || []).filter(x => x.id !== faq.id) })} className="btn-icon flex-shrink-0" aria-label="Remove FAQ">
                              <Trash2 className="w-3.5 h-3.5 text-red-400" />
                            </button>
                          </div>
                          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{faq.answer}</p>
                        </div>
                      ))}
                    </div>
                    <fieldset className="p-5 rounded-xl space-y-3" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                      <legend className="font-display font-bold text-xs px-1" style={{ color: 'var(--text-secondary)' }}>Add FAQ</legend>
                      <Input placeholder="Question" value={newFaq.question} onChange={e => setNewFaq(p => ({ ...p, question: e.target.value }))} />
                      <textarea rows={2} className="form-textarea" placeholder="Concise answer…"
                        value={newFaq.answer} onChange={e => setNewFaq(p => ({ ...p, answer: e.target.value }))} />
                      <button disabled={!newFaq.question || !newFaq.answer} className="btn-secondary gap-2 text-sm"
                        onClick={() => { updateBasics({ faqs: [...(portfolioData.faqs || []), { id: Date.now().toString(), ...newFaq }] }); setNewFaq({ question: '', answer: '' }); }}>
                        <Plus className="w-4 h-4" /> Add FAQ
                      </button>
                    </fieldset>
                  </div>
                )}

                {/* STEP 8: TESTIMONIALS */}
                {step === 8 && isBusiness && (
                  <div className="space-y-6 animate-slide-right flex-1">
                    <StepHeader title="Testimonials Page" desc="Customer testimonials, ratings, and reviews." />
                    <div className="space-y-3" role="list">
                      {(portfolioData.testimonials || []).map(t => (
                        <div key={t.id} role="listitem" className="p-4 rounded-xl" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                          <div className="flex justify-between items-start gap-3">
                            <div>
                              <div className="font-display font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{t.author}</div>
                              <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{t.role} @ {t.company}</div>
                              <div className="flex gap-0.5 mt-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`w-3 h-3 ${i < t.rating ? 'text-yellow-400' : 'opacity-20'}`} />)}</div>
                            </div>
                            <button onClick={() => updateBasics({ testimonials: (portfolioData.testimonials || []).filter(x => x.id !== t.id) })} className="btn-icon flex-shrink-0" aria-label="Remove testimonial">
                              <Trash2 className="w-3.5 h-3.5 text-red-400" />
                            </button>
                          </div>
                          <p className="text-sm mt-2 italic" style={{ color: 'var(--text-secondary)' }}>&ldquo;{t.content}&rdquo;</p>
                        </div>
                      ))}
                    </div>
                    <fieldset className="p-5 rounded-xl space-y-3" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                      <legend className="font-display font-bold text-xs px-1" style={{ color: 'var(--text-secondary)' }}>Add Testimonial</legend>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <Input placeholder="Author name" value={newTestimonial.author} onChange={e => setNewTestimonial(p => ({ ...p, author: e.target.value }))} />
                        <Input placeholder="Their role" value={newTestimonial.role} onChange={e => setNewTestimonial(p => ({ ...p, role: e.target.value }))} />
                        <Input placeholder="Company" value={newTestimonial.company} onChange={e => setNewTestimonial(p => ({ ...p, company: e.target.value }))} />
                      </div>
                      <textarea rows={2} className="form-textarea" placeholder="Their review / quote…"
                        value={newTestimonial.content} onChange={e => setNewTestimonial(p => ({ ...p, content: e.target.value }))} />
                      <div className="flex items-center gap-3">
                        <Label>Rating:</Label>
                        <div className="flex gap-1">
                          {[1,2,3,4,5].map(n => (
                            <button key={n} type="button" onClick={() => setNewTestimonial(p => ({ ...p, rating: n }))} aria-label={`${n} star`}>
                              <Star className={`w-5 h-5 transition-colors ${n <= newTestimonial.rating ? 'text-yellow-400' : 'opacity-30'}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                      <button disabled={!newTestimonial.author || !newTestimonial.content} className="btn-secondary gap-2 text-sm"
                        onClick={() => { updateBasics({ testimonials: [...(portfolioData.testimonials || []), { id: Date.now().toString(), ...newTestimonial }] }); setNewTestimonial({ author: '', role: '', company: '', content: '', rating: 5, avatarUrl: '' }); }}>
                        <Plus className="w-4 h-4" /> Add Testimonial
                      </button>
                    </fieldset>
                  </div>
                )}

                {/* STEP 9: LANDING PAGE */}
                {step === 9 && isBusiness && (
                  <div className="space-y-6 animate-slide-right flex-1">
                    <StepHeader title="Landing Page" desc="Call to action, persuasive content, and lead capture form details." />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="form-field">
                        <Label htmlFor="field-heroHeadline">Hero Headline</Label>
                        <Input id="field-heroHeadline" placeholder="The headline visitors see first" value={portfolioData.heroHeadline || ''} onChange={e => updateBasics({ heroHeadline: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <Label htmlFor="field-heroSubtext">Hero Subtext</Label>
                        <Input id="field-heroSubtext" placeholder="Supporting tagline or value proposition" value={portfolioData.heroSubtext || ''} onChange={e => updateBasics({ heroSubtext: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <Label htmlFor="field-ctaHeadline">CTA Headline</Label>
                        <Input id="field-ctaHeadline" placeholder="Ready to grow your business?" value={portfolioData.ctaHeadline || ''} onChange={e => updateBasics({ ctaHeadline: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <Label htmlFor="field-ctaSubtext">CTA Persuasive Copy</Label>
                        <Input id="field-ctaSubtext" placeholder="Join 500+ companies that trust us." value={portfolioData.ctaSubtext || ''} onChange={e => updateBasics({ ctaSubtext: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <Label htmlFor="field-ctaBtn">CTA Button Text</Label>
                        <Input id="field-ctaBtn" placeholder="Get Started" value={portfolioData.ctaButtonText || ''} onChange={e => updateBasics({ ctaButtonText: e.target.value })} />
                      </div>
                      <div className="form-field">
                        <Label htmlFor="field-ctaLink">CTA Button Link</Label>
                        <Input id="field-ctaLink" type="url" placeholder="https://calendly.com/yourlink" value={portfolioData.ctaButtonLink || ''} onChange={e => updateBasics({ ctaButtonLink: e.target.value })} />
                      </div>
                      <div className="form-field sm:col-span-2">
                        <Label htmlFor="field-leadCapture">Lead Capture Placeholder Text</Label>
                        <Input id="field-leadCapture" placeholder="Enter your email…" value={portfolioData.leadCapturePlaceholder || ''} onChange={e => updateBasics({ leadCapturePlaceholder: e.target.value })} />
                      </div>
                    </div>
                  </div>
                )}

                {/* ──── STEP 10 (Business) / 5 (Job Search): DESIGN & EXPORT ──── */}
                {step === (isBusiness ? 10 : 5) && (
                  <div className="space-y-8 animate-slide-right flex-1">
                    <StepHeader title="Design & Export" desc="Customise template settings and deploy your portfolio." />

                    {/* Dynamic template config */}
                    {manifest ? (
                      <DynamicFieldGenerator
                        schema={manifest.configSchema}
                        config={portfolioData.templateConfig || manifest.defaultConfig}
                        onChange={(key, value) => updateConfig(key, value)}
                      />
                    ) : (
                      <div
                        className="p-6 rounded-xl text-center text-sm"
                        style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
                      >
                        No template-specific settings available.
                      </div>
                    )}

                    {/* Publish to showcase banner */}
                    <div
                      className="rounded-xl p-6"
                      style={{ background: 'var(--accent-dim)', border: '1px solid rgba(167,139,250,0.25)' }}
                    >
                      <div className="flex flex-col sm:flex-row items-start gap-4">
                        <div className="flex-1">
                          <h3 className="font-display font-bold text-base mb-1" style={{ color: 'var(--text-primary)' }}>
                            <Globe className="w-4 h-4 inline mr-2" aria-hidden="true" />
                            Publish to Showcase
                          </h3>
                          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                            Share your portfolio in the community gallery and get discovered by recruiters and clients.
                          </p>
                        </div>
                        <button
                          onClick={handlePublish}
                          disabled={isPublishing || !portfolioData.name}
                          className="btn-primary gap-2 text-sm w-full sm:w-auto flex-shrink-0"
                          aria-busy={isPublishing}
                          aria-label="Publish portfolio to community showcase"
                        >
                          {isPublishing
                            ? <><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Publishing…</>
                            : <><Sparkles className="w-4 h-4" aria-hidden="true" /> Publish</>
                          }
                        </button>
                      </div>
                      {publishMsg && (
                        <div
                          role="status"
                          aria-live="polite"
                          className="mt-4 text-sm rounded-lg p-3"
                          style={{
                            background: publishMsg.startsWith('🎉') ? 'rgba(52,211,153,0.1)' : 'rgba(248,113,113,0.1)',
                            color: publishMsg.startsWith('🎉') ? 'var(--success)' : 'var(--error)',
                            border: `1px solid ${publishMsg.startsWith('🎉') ? 'rgba(52,211,153,0.25)' : 'rgba(248,113,113,0.25)'}`,
                          }}
                        >
                          {publishMsg}
                        </div>
                      )}
                    </div>

                    {/* Deploy URL */}
                    {deployUrl && (
                      <div
                        role="status"
                        aria-live="polite"
                        className="rounded-xl p-4 flex justify-between items-center flex-wrap gap-3"
                        style={{
                          background: 'rgba(52,211,153,0.1)',
                          border: '1px solid rgba(52,211,153,0.25)',
                          color: 'var(--success)',
                        }}
                      >
                        <span className="text-sm">
                          <strong>Live!</strong> Your site is at{' '}
                          <a
                            href={deployUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline font-bold"
                            aria-label={`View live site at ${deployUrl}`}
                          >
                            {deployUrl}
                          </a>
                        </span>
                        <button
                          onClick={() => setDeployUrl(null)}
                          className="btn-icon w-7 h-7"
                          aria-label="Dismiss deploy URL"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* ──── NAV FOOTER ──── */}
                <div
                  className="mt-auto pt-8 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                  style={{ borderTop: '1px solid var(--border)' }}
                >
                  <button
                    onClick={() => setStep(p => Math.max(1, p - 1))}
                    disabled={step === 1}
                    className="btn-ghost gap-2 text-sm self-start"
                    aria-label="Go to previous step"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Previous
                  </button>

                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    {step < totalSteps ? (
                      <button
                        onClick={() => setStep(p => Math.min(totalSteps, p + 1))}
                        className="btn-primary gap-2 text-sm w-full sm:w-auto justify-center"
                        aria-label="Go to next step"
                      >
                        Next Step <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={handleExport}
                          disabled={isExporting || isDeploying}
                          className="btn-secondary gap-2 text-sm w-full sm:w-auto justify-center"
                          aria-busy={isExporting}
                          aria-label="Download portfolio as ZIP file"
                        >
                          {isExporting
                            ? <><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Generating…</>
                            : <><FileText className="w-4 h-4" aria-hidden="true" /> Download ZIP</>
                          }
                        </button>
                        <button
                          onClick={handleDeploy}
                          disabled={isDeploying || isExporting}
                          className="btn-secondary gap-2 text-sm w-full sm:w-auto justify-center"
                          aria-busy={isDeploying}
                          aria-label="Deploy portfolio to Netlify"
                        >
                          {isDeploying
                            ? <><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Deploying…</>
                            : <><Terminal className="w-4 h-4" aria-hidden="true" /> Deploy to Netlify</>
                          }
                        </button>
                        <button
                          onClick={() => navigate('/preview')}
                          className="btn-primary gap-2 text-sm w-full sm:w-auto justify-center"
                          aria-label="Preview portfolio"
                        >
                          <Eye className="w-4 h-4" aria-hidden="true" /> Preview
                        </button>
                      </>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

/* ── Step Header ── */
function StepHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="mb-2 pb-5" style={{ borderBottom: '1px solid var(--border)' }}>
      <h2 className="font-display font-bold text-xl" style={{ color: 'var(--text-primary)' }}>
        {title}
      </h2>
      <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{desc}</p>
    </div>
  );
}

export default BuilderPage;
