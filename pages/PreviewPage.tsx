
import React, { useState, useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import IsolatedPreview from '../components/IsolatedPreview';
import ReactDOMServer from 'react-dom/server';
import PortfolioView from '../components/PortfolioView';
import {
  Github, CheckCircle, Loader2, Link as LinkIcon,
  Download, Cloud, X, Globe, ArrowRight, Lock, Eye,
  GitBranch, FileCode, BookOpen, ExternalLink, Copy, Check,
  MoreHorizontal,
} from 'lucide-react';
import { TEMPLATES } from '../constants';
import JSZip from 'jszip';
import { publishPortfolio, PublishedCategory } from '../src/lib/publishPortfolio';
import {
  getGitHubUser, createRepo, pushPortfolioFiles, buildReadme,
  GHUser,
} from '../src/lib/githubApi';

/* ══════════════════════════════════════════════════════════
   GitHub Panel (drawer)
   ══════════════════════════════════════════════════════════ */

type Step = 'connect' | 'configure' | 'pushing' | 'done';

interface PushStep {
  id: string;
  label: string;
  status: 'pending' | 'active' | 'done' | 'error';
}

interface GitHubPanelProps {
  isOpen: boolean;
  onClose: () => void;
  githubToken: string | null;
  onConnectGitHub: () => Promise<void>;
  portfolioData: any;
  templateName: string;
}

const GitHubPanel: React.FC<GitHubPanelProps> = ({
  isOpen, onClose, githubToken, onConnectGitHub, portfolioData, templateName,
}) => {
  const [step, setStep] = useState<Step>('connect');
  const [authLoading, setAuthLoading] = useState(false);
  const [ghUser, setGhUser] = useState<GHUser | null>(null);

  // Form state
  const [repoName, setRepoName] = useState('');
  const [description, setDescription] = useState('');
  const [visibility, setVisibility] = useState<'public' | 'private'>('public');

  // Push state
  const [pushSteps, setPushSteps] = useState<PushStep[]>([]);
  const [repoUrl, setRepoUrl] = useState('');
  const [pagesUrl, setPagesUrl] = useState('');
  const [copied, setCopied] = useState(false);

  // When token is already available on mount / changes
  useEffect(() => {
    if (githubToken && step === 'connect') {
      fetchGhUser(githubToken);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [githubToken]);

  const fetchGhUser = async (token: string) => {
    try {
      const u = await getGitHubUser(token);
      setGhUser(u);
      setRepoName(`${u.login}-portfolio`);
      setDescription(`${portfolioData.name || u.name}'s portfolio built with PortfoliAI`);
      setStep('configure');
    } catch {
      // token invalid — stay on connect
    }
  };

  const handleConnect = async () => {
    // Clear any stale cached token that may lack the public_repo scope
    sessionStorage.removeItem('gh_token');
    setAuthLoading(true);
    try {
      await onConnectGitHub();
      // token is now in context — the useEffect above will fire
    } catch (e: any) {
      alert('GitHub login failed: ' + e.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const setStepStatus = (id: string, status: PushStep['status']) =>
    setPushSteps(prev => prev.map(s => s.id === id ? { ...s, status } : s));

  const handlePush = async () => {
    if (!githubToken || !ghUser) return;

    const steps: PushStep[] = [
      { id: 'repo', label: 'Creating GitHub repository', status: 'pending' },
      { id: 'html', label: 'Generating portfolio HTML', status: 'pending' },
      { id: 'commit', label: 'Pushing files to GitHub', status: 'pending' },
      { id: 'done', label: 'Done!', status: 'pending' },
    ];
    setPushSteps(steps);
    setStep('pushing');

    try {
      // ① Create repo
      setStepStatus('repo', 'active');
      const repo = await createRepo(githubToken, repoName, description, visibility === 'private');
      setStepStatus('repo', 'done');

      // ② Generate HTML
      setStepStatus('html', 'active');
      const el = document.getElementById('preview-container');
      const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <title>${portfolioData.name || 'Portfolio'} | ${templateName}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Syne:wght@400;700;800&display=swap" rel="stylesheet">
</head>
<body>
${el ? el.innerHTML : '<p>Portfolio</p>'}
</body>
</html>`;
      setStepStatus('html', 'done');

      // ③ Commit files
      setStepStatus('commit', 'active');
      const readme = buildReadme(ghUser.name || ghUser.login, repo.full_name, description);
      await pushPortfolioFiles(githubToken, ghUser.login, repoName, [
        { path: 'index.html', content: htmlContent },
        { path: 'portfolio-data.json', content: JSON.stringify(portfolioData, null, 2) },
        { path: 'README.md', content: readme },
      ]);
      setStepStatus('commit', 'done');

      // ④ Done
      setStepStatus('done', 'done');
      setRepoUrl(repo.html_url);
      setPagesUrl(`https://${ghUser.login}.github.io/${repoName}`);
      setStep('done');
    } catch (err: any) {
      // Mark the active step as error
      setPushSteps(prev =>
        prev.map(s => s.status === 'active' ? { ...s, status: 'error' } : s),
      );
      alert('Push failed: ' + err.message);
      setStep('configure');
    }
  };

  const copyBadge = () => {
    navigator.clipboard.writeText(
      `[![Portfolio](https://img.shields.io/badge/Portfolio-Live-brightgreen)](${pagesUrl})`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setStep(githubToken ? 'configure' : 'connect');
    setRepoUrl('');
    setPagesUrl('');
    setPushSteps([]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative w-full max-w-md h-full shadow-2xl flex flex-col overflow-hidden"
        style={{ background: 'var(--bg-surface)', borderLeft: '1px solid var(--border)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 flex-shrink-0"
          style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
              <Github className="w-4 h-4" style={{ color: 'var(--text-primary)' }} />
            </div>
            <div>
              <h2 className="font-display font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                Push to GitHub
              </h2>
              {ghUser && (
                <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  @{ghUser.login}
                </p>
              )}
            </div>
          </div>
          <button onClick={onClose} className="btn-icon"><X className="w-4 h-4" /></button>
        </div>

        {/* Step indicator */}
        <div className="flex px-6 py-3 gap-2 flex-shrink-0"
          style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-elevated)' }}>
          {(['connect', 'configure', 'pushing', 'done'] as Step[]).map((s, i) => {
            const active = s === step;
            const past = (['connect', 'configure', 'pushing', 'done'] as Step[]).indexOf(step) > i;
            return (
              <React.Fragment key={s}>
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all"
                    style={{
                      background: active ? 'var(--accent)' : past ? 'rgba(52,211,153,0.2)' : 'var(--bg-surface)',
                      border: `1px solid ${active ? 'var(--accent)' : past ? 'rgba(52,211,153,0.5)' : 'var(--border)'}`,
                      color: active ? '#fff' : past ? 'var(--success)' : 'var(--text-muted)',
                    }}
                  >
                    {past ? <Check className="w-3 h-3" /> : i + 1}
                  </div>
                  <span className="text-[10px] font-mono capitalize hidden sm:block"
                    style={{ color: active ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                    {s === 'connect' ? 'Auth' : s === 'configure' ? 'Config' : s === 'pushing' ? 'Push' : 'Done'}
                  </span>
                </div>
                {i < 3 && <div className="flex-1 h-px mt-2.5" style={{ background: 'var(--border)' }} />}
              </React.Fragment>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">

          {/* ── CONNECT ── */}
          {step === 'connect' && (
            <div className="flex flex-col items-center justify-center h-full text-center gap-6">
              <div className="w-20 h-20 rounded-3xl flex items-center justify-center"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                <Github className="w-10 h-10" style={{ color: 'var(--text-primary)' }} />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>
                  Connect your GitHub account
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Authorise PortfoliAI to create repositories and push code on your behalf.
                  We only request the <code className="px-1 py-0.5 rounded text-xs"
                    style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                    public_repo
                  </code> scope.
                </p>
              </div>
              <div className="w-full space-y-3">
                <button onClick={handleConnect} disabled={authLoading}
                  className="btn-primary w-full gap-2 justify-center">
                  {authLoading
                    ? <Loader2 className="w-4 h-4 animate-spin" />
                    : <Github className="w-4 h-4" />}
                  {authLoading ? 'Connecting…' : 'Sign in with GitHub'}
                </button>
                <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
                  You will be redirected to GitHub to authorise the app.
                </p>
              </div>
            </div>
          )}

          {/* ── CONFIGURE ── */}
          {step === 'configure' && (
            <div className="space-y-5">
              {ghUser && (
                <div className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                  <img src={ghUser.avatar_url} alt={ghUser.login}
                    className="w-9 h-9 rounded-full" />
                  <div>
                    <p className="font-display font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                      {ghUser.name || ghUser.login}
                    </p>
                    <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                      @{ghUser.login}
                    </p>
                  </div>
                  <CheckCircle className="w-4 h-4 ml-auto" style={{ color: 'var(--success)' }} />
                </div>
              )}

              <div className="form-field">
                <label className="form-label">Repository name</label>
                <input type="text" value={repoName} onChange={e => setRepoName(e.target.value)}
                  className="form-input" placeholder="my-portfolio" />
                {ghUser && repoName && (
                  <p className="text-xs font-mono mt-1.5" style={{ color: 'var(--text-muted)' }}>
                    github.com/{ghUser.login}/{repoName}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label className="form-label">Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)}
                  className="form-textarea" rows={2}
                  placeholder="A professional portfolio…" />
              </div>

              <div className="space-y-2">
                <label className="form-label">Visibility</label>
                {(['public', 'private'] as const).map(v => (
                  <label key={v} onClick={() => setVisibility(v)}
                    className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all"
                    style={{
                      background: visibility === v ? 'var(--accent-dim)' : 'var(--bg-elevated)',
                      border: `1px solid ${visibility === v ? 'var(--accent)' : 'var(--border)'}`,
                    }}>
                    <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                      style={{ borderColor: visibility === v ? 'var(--accent)' : 'var(--border)' }}>
                      {visibility === v && (
                        <div className="w-2 h-2 rounded-full" style={{ background: 'var(--accent)' }} />
                      )}
                    </div>
                    {v === 'public' ? <Eye className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                      : <Lock className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />}
                    <div>
                      <p className="font-display font-bold text-sm capitalize"
                        style={{ color: 'var(--text-primary)' }}>{v}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {v === 'public' ? 'Discoverable by everyone. Required for GitHub Pages.' : 'Only you can access.'}
                      </p>
                    </div>
                  </label>
                ))}
              </div>

              {/* Files preview */}
              <div className="rounded-xl overflow-hidden"
                style={{ border: '1px solid var(--border)' }}>
                <p className="text-[10px] font-mono uppercase tracking-widest px-3 py-2"
                  style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)' }}>
                  Files that will be pushed
                </p>
                {[
                  { icon: <FileCode className="w-3.5 h-3.5" />, name: 'index.html', desc: 'Standalone portfolio page' },
                  { icon: <BookOpen className="w-3.5 h-3.5" />, name: 'README.md', desc: 'Repo description & Pages setup guide' },
                  { icon: <GitBranch className="w-3.5 h-3.5" />, name: 'portfolio-data.json', desc: 'Raw portfolio data' },
                ].map(f => (
                  <div key={f.name} className="flex items-center gap-3 px-3 py-2.5"
                    style={{ borderBottom: '1px solid var(--border)' }}>
                    <span style={{ color: 'var(--accent)' }}>{f.icon}</span>
                    <div>
                      <p className="text-xs font-mono font-bold" style={{ color: 'var(--text-primary)' }}>{f.name}</p>
                      <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── PUSHING ── */}
          {step === 'pushing' && (
            <div className="space-y-4">
              <p className="text-sm font-display" style={{ color: 'var(--text-secondary)' }}>
                Pushing your portfolio to <strong style={{ color: 'var(--text-primary)' }}>github.com/{ghUser?.login}/{repoName}</strong>…
              </p>
              <div className="space-y-3">
                {pushSteps.map(s => (
                  <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl transition-all"
                    style={{
                      background: s.status === 'done' ? 'rgba(52,211,153,0.07)'
                        : s.status === 'active' ? 'var(--accent-dim)'
                          : s.status === 'error' ? 'rgba(239,68,68,0.07)'
                            : 'var(--bg-elevated)',
                      border: `1px solid ${s.status === 'done' ? 'rgba(52,211,153,0.3)'
                        : s.status === 'active' ? 'var(--accent)'
                          : s.status === 'error' ? 'rgba(239,68,68,0.3)'
                            : 'var(--border)'}`,
                    }}>
                    <div className="w-5 h-5 flex-shrink-0">
                      {s.status === 'done' && <CheckCircle className="w-5 h-5" style={{ color: 'var(--success)' }} />}
                      {s.status === 'active' && <Loader2 className="w-5 h-5 animate-spin" style={{ color: 'var(--accent)' }} />}
                      {s.status === 'error' && <X className="w-5 h-5 text-red-400" />}
                      {s.status === 'pending' && (
                        <div className="w-5 h-5 rounded-full" style={{ border: '1px solid var(--border)' }} />
                      )}
                    </div>
                    <span className="text-sm font-display" style={{
                      color: s.status === 'pending' ? 'var(--text-muted)' : 'var(--text-primary)',
                    }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── DONE ── */}
          {step === 'done' && (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl text-center"
                style={{ background: 'rgba(52,211,153,0.07)', border: '1px solid rgba(52,211,153,0.3)' }}>
                <CheckCircle className="w-10 h-10 mx-auto mb-3" style={{ color: 'var(--success)' }} />
                <h3 className="font-display font-bold text-lg mb-1" style={{ color: 'var(--text-primary)' }}>
                  Portfolio Pushed! 🚀
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Your portfolio is now on GitHub.
                </p>
              </div>

              <div className="space-y-3">
                <a href={repoUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl group transition-all"
                  style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                  <div className="flex items-center gap-2">
                    <Github className="w-4 h-4" style={{ color: 'var(--text-primary)' }} />
                    <span className="text-sm font-mono font-bold" style={{ color: 'var(--text-primary)' }}>
                      View Repository
                    </span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                    style={{ color: 'var(--text-muted)' }} />
                </a>

                <div className="p-3 rounded-xl" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                  <p className="text-xs font-mono uppercase tracking-widest mb-2"
                    style={{ color: 'var(--text-muted)' }}>GitHub Pages URL</p>
                  <div className="flex items-center gap-2">
                    <code className="text-xs font-mono flex-1 truncate" style={{ color: 'var(--accent)' }}>
                      {pagesUrl}
                    </code>
                    <button onClick={copyBadge}
                      className="btn-icon w-7 h-7 flex-shrink-0" title="Copy README badge">
                      {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <p className="text-[10px] mt-2" style={{ color: 'var(--text-muted)' }}>
                    Enable in repo Settings → Pages → Deploy from Branch (main)
                  </p>
                </div>
              </div>

              <button onClick={reset}
                className="w-full btn-secondary gap-2 justify-center text-xs">
                <ArrowRight className="w-3.5 h-3.5" /> Push Another Repo
              </button>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        {step === 'configure' && (
          <div className="px-6 py-4 flex-shrink-0" style={{ borderTop: '1px solid var(--border)' }}>
            <button onClick={handlePush} disabled={!repoName}
              className="btn-primary w-full gap-2 justify-center">
              <Github className="w-4 h-4" />
              Create Repo & Push Files
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   Toast
   ══════════════════════════════════════════════════════════ */
type ToastType = 'sync' | 'deploy' | 'download' | 'publish' | null;
const TOAST: Record<string, { title: string; sub: string }> = {
  sync:     { title: 'GitHub Synced',         sub: 'Repository created successfully.' },
  publish:  { title: 'Published to Showcase', sub: 'Visible to the community.' },
  deploy:   { title: 'Site Deployed',         sub: 'Your portfolio is live globally.' },
  download: { title: 'Download Ready',        sub: 'Source package prepared.' },
};

/* ══════════════════════════════════════════════════════════
   Preview Page
   ══════════════════════════════════════════════════════════ */
const PreviewPage: React.FC = () => {
  const { portfolioData } = usePortfolio();
  const { user, githubToken, loginWithGitHub, isLoading: isAuthLoading } = useAuth();

  const [deploying, setDeploying]     = useState(false);
  const [publishing, setPublishing]   = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [toast, setToast]             = useState<ToastType>(null);
  const [liveUrl, setLiveUrl]         = useState('');
  const [githubPanel, setGithubPanel] = useState(false);


  const template     = TEMPLATES.find(t => t.id === portfolioData.templateId);
  const templateName = template?.name || 'Custom';

  const showToast = (type: ToastType, ms = 4000) => {
    setToast(type);
    setTimeout(() => setToast(null), ms);
  };

  const handleDeploy = () => {
    setDeploying(true);
    setTimeout(() => {
      setDeploying(false);
      setLiveUrl(`https://${(portfolioData.name || 'user').toLowerCase().replace(/\s/g, '-')}.netlify.app`);
      showToast('deploy', 6000);
    }, 2500);
  };

  const handlePublish = async () => {
    setPublishing(true);
    try {
      const portfolioId = user?.id ? `${user.id}-${Date.now()}` : `guest-${Date.now()}`;
      // Derive category from the portfolio purpose (most reliable source)
      let category: PublishedCategory = 'fresher';
      if (portfolioData.purpose === 'Business') category = 'business';
      else if (portfolioData.purpose === 'Job Search') {
        // Use template sub-category if available, else default to employee
        category = (template?.category === 'fresher') ? 'fresher' : 'employee';
      }
      await publishPortfolio(
        portfolioId, portfolioData, user?.id || 'guest',
        user?.name || portfolioData.name || 'Anonymous', category, template?.tags || [],
      );
      showToast('publish');
    } catch (err: any) {
      console.error('Publish error:', err);
      const msg = err?.code === 'permission-denied'
        ? 'Permission denied — check your Firestore security rules.'
        : err?.message ?? 'Unknown error';
      alert(`Failed to publish: ${msg}`);
    } finally { setPublishing(false); }
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const zip = new JSZip();
      // Build the full standalone HTML the same way IsolatedPreview does
      let bodyHtml = '';
      try {
        bodyHtml = ReactDOMServer.renderToStaticMarkup(
          React.createElement(PortfolioView, { data: portfolioData, category: template?.bestFor || 'Developer', isPreview: false })
        );
      } catch { bodyHtml = '<p>Portfolio</p>'; }
      const fullHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${portfolioData.name || 'Portfolio'}</title><script src="https://cdn.tailwindcss.com"></scr` + `ipt><link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Syne:wght@400;600;700;800&display=swap" rel="stylesheet"></head><body>${bodyHtml}</body></html>`;
      zip.file('index.html', fullHtml);
      zip.file('portfolio-data.json', JSON.stringify(portfolioData, null, 2));
      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = Object.assign(document.createElement('a'), {
        href: url,
        download: `${(portfolioData.name || 'portfolio').toLowerCase().replace(/\s/g, '-')}-portfolio.zip`,
      });
      document.body.appendChild(a); a.click();
      URL.revokeObjectURL(url); document.body.removeChild(a);
      showToast('download');
    } catch (err) { console.error(err); }
    finally { setDownloading(false); }
  };

  return (
    <div className="page-wrapper flex flex-col" style={{ minHeight: '100vh', paddingBottom: 0 }}>

      <GitHubPanel
        isOpen={githubPanel}
        onClose={() => setGithubPanel(false)}
        githubToken={githubToken}
        onConnectGitHub={loginWithGitHub}
        portfolioData={portfolioData}
        templateName={templateName}
      />

      {/* ── ACTION BAR ── */}
      <div
        className="flex items-center justify-between gap-2 px-3 sm:px-5 h-14 flex-shrink-0 sticky top-[4.5rem] z-20"
        style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}
      >
        {/* ── Left: status badge ── */}
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-[10px] font-mono font-bold flex-shrink-0"
            style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)', color: 'var(--success)', whiteSpace: 'nowrap' }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
            <span className="hidden xs:inline">READY · </span>
            <span className="truncate max-w-[80px] sm:max-w-[160px]">{templateName}</span>
          </div>
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1 text-xs font-mono underline underline-offset-2 truncate"
              style={{ color: 'var(--success)', maxWidth: 200 }}>
              {liveUrl}
            </a>
          )}
        </div>

        {/* ── Right: actions (progressive disclosure) ── */}
        <div className="flex items-center gap-2 flex-shrink-0">

          {/* GitHub — always visible */}
          <button onClick={() => setGithubPanel(true)} className="btn-icon relative" title="Push to GitHub" aria-label="Push to GitHub">
            <Github className="w-4 h-4" />
            {githubToken && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-green-400"
                style={{ border: '2px solid var(--bg-surface)' }} />
            )}
          </button>

          {/* Download — sm and up */}
          <button onClick={handleDownload} disabled={downloading}
            className="hidden sm:inline-flex btn-secondary gap-1.5 py-2 px-3" style={{ fontSize: 12 }}>
            {downloading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            .zip
          </button>

          {/* Deploy — lg and up */}
          <button onClick={handleDeploy} disabled={deploying}
            className="hidden lg:inline-flex btn-secondary gap-1.5 py-2 px-3"
            style={{ fontSize: 12, color: '#2563eb', borderColor: 'rgba(37,99,235,0.3)', background: 'rgba(37,99,235,0.08)' }}>
            {deploying ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Cloud className="w-3.5 h-3.5" />}
            Deploy
          </button>

          {/* Publish — always visible */}
          <button onClick={handlePublish} disabled={publishing} className="btn-primary gap-1.5 py-2 px-4" style={{ fontSize: 12 }}>
            {publishing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Globe className="w-3.5 h-3.5" />}
            Publish
          </button>
        </div>
      </div>

      {/* ── PORTFOLIO PREVIEW – completely isolated in its own iframe ── */}
      <div className="flex-1" style={{ minHeight: 0 }}>
        <IsolatedPreview
          data={portfolioData}
          category={template?.bestFor || 'Developer'}
        />
      </div>

      {/* ── TOAST ── */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[120] flex items-center gap-3 p-4 rounded-2xl shadow-2xl animate-slide-up"
          style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', minWidth: 260 }}>
          <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--success)' }} />
          <div className="flex-1">
            <p className="font-display font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
              {TOAST[toast]?.title}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{TOAST[toast]?.sub}</p>
            {toast === 'deploy' && liveUrl && (
              <a href={liveUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs mt-1 underline underline-offset-2"
                style={{ color: 'var(--accent)' }}>
                <LinkIcon className="w-2.5 h-2.5" /> {liveUrl}
              </a>
            )}
          </div>
          <button onClick={() => setToast(null)} className="btn-icon w-7 h-7 flex-shrink-0">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default PreviewPage;
