import React, { useState, useRef, useId } from 'react';
import {
  Cpu, Target, RefreshCw, BarChart3,
  Upload, FileText, ChevronDown, Sparkles,
  CheckCircle, AlertCircle, Lightbulb, ArrowRight
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";

const ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Engineer",
  "Data Scientist",
  "Product Designer",
  "Product Manager",
  "DevOps Engineer",
  "Cybersecurity Analyst",
  "Mobile Developer (React Native/Flutter)",
  "Machine Learning Engineer"
];

interface AnalysisResult {
  score: number;
  detectedSkills: string[];
  missingSkills: string[];
  suggestions: string[];
  roleMatch: string;
}

function ScoreRing({ score }: { score: number }) {
  const r = 70;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);

  const color = score >= 80
    ? 'var(--success)'
    : score >= 50
    ? 'var(--warning)'
    : 'var(--error)';

  const label = score >= 80 ? 'Excellent' : score >= 50 ? 'Fair' : 'Needs Work';

  return (
    <div className="flex flex-col items-center gap-3" aria-label={`ATS score: ${score} out of 100`}>
      <div className="relative w-44 h-44">
        <svg
          className="w-full h-full -rotate-90"
          viewBox="0 0 160 160"
          aria-hidden="true"
        >
          <circle cx="80" cy="80" r={r} fill="none" stroke="var(--bg-elevated)" strokeWidth="10" />
          <circle
            cx="80" cy="80" r={r}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.22,1,0.36,1)' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-display font-black text-5xl"
            style={{ color, lineHeight: 1 }}
          >
            {score}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest mt-1" style={{ color: 'var(--text-muted)' }}>
            / 100
          </span>
        </div>
      </div>
      <span
        className="badge"
        style={score >= 80
          ? { background: 'rgba(52,211,153,0.1)', color: 'var(--success)', border: '1px solid rgba(52,211,153,0.25)' }
          : score >= 50
          ? { background: 'rgba(251,146,60,0.1)', color: 'var(--warning)', border: '1px solid rgba(251,146,60,0.25)' }
          : { background: 'rgba(248,113,113,0.1)', color: 'var(--error)', border: '1px solid rgba(248,113,113,0.25)' }
        }
      >
        {label} Match
      </span>
    </div>
  );
}

const ATSAnalyzerPage: React.FC = () => {
  const roleSelectId = useId();
  const customRoleId = useId();
  const textareaId   = useId();

  const [text, setText]           = useState('');
  const [jobRole, setJobRole]     = useState(ROLES[0]);
  const [customRole, setCustomRole] = useState('');
  const [isCustomRole, setIsCustomRole] = useState(false);
  const [result, setResult]       = useState<AnalysisResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [fileName, setFileName]   = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    document.title = 'ATS Analyzer — Portfoli AI';
    return () => { document.title = 'Portfoli AI — Build & Deploy Stunning Portfolios'; };
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => setText(event.target?.result as string);
      reader.readAsText(file);
    }
  };

  const analyzeWithAI = async () => {
    if (!text) return;
    setAnalyzing(true);
    try {
      const apiKey =
        (import.meta.env.VITE_GEMINI_API_KEY as string) ||
        (process.env.GEMINI_API_KEY as string) ||
        (process.env.API_KEY as string);
      const ai = new GoogleGenAI({ apiKey });
      const targetRole = isCustomRole ? customRole : jobRole;

      const prompt = `
        Analyze the following resume text against the job role: "${targetRole}".
        Provide a detailed ATS score and feedback in JSON format.

        Resume Content:
        """
        ${text}
        """
      `;

      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER, description: "ATS match score from 0-100" },
              detectedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
              roleMatch: { type: Type.STRING, description: "Short summary of how well they match the role" }
            },
            required: ["score", "detectedSkills", "missingSkills", "suggestions", "roleMatch"]
          }
        }
      });

      const rawText = response.candidates?.[0]?.content?.parts?.[0]?.text ?? response.text ?? '{}';
      const data = JSON.parse(rawText) as AnalysisResult;
      setResult(data);
    } catch (error) {
      console.error("AI Analysis failed:", error);
      setResult({
        score: 0,
        detectedSkills: ["Error analyzing"],
        missingSkills: ["Check your API Key / Environment"],
        suggestions: ["Please ensure your text content is valid and the API key is set."],
        roleMatch: "Analysis could not be completed at this time."
      });
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="page-wrapper pb-20">

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="absolute top-16 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="container relative z-10 pt-14">

        {/* ── Page header ── */}
        <div className="mb-14 animate-slide-up">
          <span className="badge badge-accent mb-4">
            <Cpu className="w-3 h-3" aria-hidden="true" />
            AI-Powered ATS Analysis
          </span>
          <h1
            className="font-display font-bold mb-3"
            style={{
              fontSize: 'clamp(2.2rem, 6vw, 4rem)',
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
              lineHeight: 1.05,
            }}
          >
            ATS{' '}
            <span className="gradient-text font-serif italic">Optimizer</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 520 }}>
            Paste your resume or upload a file. Our AI scores against your target role and
            surfaces exactly which keywords are missing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* ── Left: Input ── */}
          <div className="lg:col-span-7 space-y-6">

            {/* Step 1: Role selection */}
            <section
              className="surface-card overflow-hidden relative"
              aria-labelledby="step1-heading"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-0.5"
                style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
              />
              <div className="p-8 space-y-5">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'var(--accent-dim)', border: '1px solid var(--border)' }}
                    aria-hidden="true"
                  >
                    <Target className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  </div>
                  <h2 id="step1-heading" className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
                    Target Role
                  </h2>
                </div>

                <div className="form-field">
                  <label htmlFor={roleSelectId} className="form-label">Select Job Role</label>
                  <div className="relative">
                    <select
                      id={roleSelectId}
                      disabled={isCustomRole}
                      className="form-input w-full"
                      style={{ paddingRight: '2.5rem', appearance: 'none' }}
                      value={jobRole}
                      onChange={e => setJobRole(e.target.value)}
                      aria-disabled={isCustomRole}
                    >
                      {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                    <ChevronDown
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                      style={{ color: 'var(--text-muted)' }}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    role="switch"
                    aria-checked={isCustomRole}
                    onClick={() => setIsCustomRole(p => !p)}
                    className="relative w-10 h-5 rounded-full transition-all duration-300 flex-shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      background: isCustomRole ? 'var(--accent)' : 'var(--bg-elevated)',
                      border: '1px solid var(--border)',
                    }}
                    aria-label="Toggle custom role input"
                  >
                    <span
                      className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full transition-transform duration-300"
                      style={{
                        background: isCustomRole ? '#fff' : 'var(--text-muted)',
                        transform: isCustomRole ? 'translateX(20px)' : 'translateX(0)',
                      }}
                    />
                  </button>
                  <label
                    className="text-xs font-mono font-bold uppercase tracking-wider cursor-pointer"
                    style={{ color: 'var(--text-secondary)' }}
                    onClick={() => setIsCustomRole(p => !p)}
                  >
                    Define Custom Role
                  </label>
                </div>

                {isCustomRole && (
                  <div className="form-field animate-fade-in">
                    <label htmlFor={customRoleId} className="form-label">Custom Role Title</label>
                    <input
                      id={customRoleId}
                      type="text"
                      placeholder="e.g. Lead VR/AR Engineer"
                      className="form-input"
                      value={customRole}
                      onChange={e => setCustomRole(e.target.value)}
                    />
                  </div>
                )}
              </div>
            </section>

            {/* Step 2: Resume input */}
            <section
              className="surface-card overflow-hidden relative"
              aria-labelledby="step2-heading"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-0.5"
                style={{ background: 'linear-gradient(90deg, var(--accent-2), var(--accent-3))' }}
              />
              <div className="p-8 space-y-5">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'var(--accent-dim)', border: '1px solid var(--border)' }}
                    aria-hidden="true"
                  >
                    <FileText className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  </div>
                  <h2 id="step2-heading" className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
                    Resume Content
                  </h2>
                </div>

                {/* File upload zone */}
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={fileName ? `Resume file selected: ${fileName}. Click to change.` : 'Upload resume file (.txt or .md)'}
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && fileInputRef.current?.click()}
                  className="flex flex-col items-center justify-center text-center cursor-pointer rounded-2xl py-10 px-6 transition-all duration-300 relative"
                  style={{
                    border: `2px dashed ${fileName ? 'var(--accent)' : 'var(--border)'}`,
                    background: fileName ? 'var(--accent-dim)' : 'var(--bg-elevated)',
                  }}
                  onMouseEnter={e => { if (!fileName) (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; }}
                  onMouseLeave={e => { if (!fileName) (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="sr-only"
                    accept=".txt,.md,.rtf"
                    onChange={handleFileUpload}
                    aria-hidden="true"
                    tabIndex={-1}
                  />
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                    style={{
                      background: fileName ? 'var(--accent)' : 'var(--bg-overlay)',
                      transition: 'background 0.3s',
                    }}
                    aria-hidden="true"
                  >
                    <Upload className="w-5 h-5" style={{ color: fileName ? '#fff' : 'var(--text-muted)' }} />
                  </div>
                  <p className="font-display font-bold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
                    {fileName || 'Upload Resume File'}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    .txt or .md format · click or drop
                  </p>
                </div>

                {/* OR divider */}
                <div className="flex items-center gap-4" role="separator">
                  <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
                  <span className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>or paste text</span>
                  <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
                </div>

                {/* Textarea */}
                <div className="form-field">
                  <label htmlFor={textareaId} className="form-label">Paste Resume Text</label>
                  <textarea
                    id={textareaId}
                    className="form-textarea font-mono text-sm"
                    style={{ minHeight: '200px' }}
                    placeholder="Paste your resume text here..."
                    value={text}
                    onChange={e => { setText(e.target.value); setFileName(null); }}
                    aria-multiline="true"
                  />
                </div>

                {/* Analyse button */}
                <button
                  onClick={analyzeWithAI}
                  disabled={!text || analyzing}
                  className="btn-primary w-full justify-center py-4 text-base mt-2"
                  aria-busy={analyzing}
                  aria-label={analyzing ? 'Analyzing resume, please wait' : 'Run ATS analysis'}
                >
                  {analyzing ? (
                    <><RefreshCw className="w-5 h-5 animate-spin" aria-hidden="true" /> Analyzing…</>
                  ) : (
                    <>Run Analysis <Sparkles className="w-5 h-5" aria-hidden="true" /></>
                  )}
                </button>
              </div>
            </section>
          </div>

          {/* ── Right: Results ── */}
          <div className="lg:col-span-5">
            <div
              className="rounded-2xl overflow-hidden sticky top-24"
              style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}
              role="region"
              aria-label="Analysis Results"
              aria-live="polite"
            >
              {/* Top gradient line */}
              <div
                aria-hidden="true"
                className="h-0.5"
                style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent-3))' }}
              />

              <div className="p-6 md:p-8 min-h-[580px] flex flex-col">
                <h3
                  className="font-mono text-xs uppercase tracking-widest text-center pb-5 mb-5"
                  style={{ color: 'var(--text-muted)', borderBottom: '1px solid var(--border)' }}
                >
                  Analysis Results
                </h3>

                {result ? (
                  <div className="flex-1 flex flex-col gap-6 animate-scale-in">

                    {/* Score ring */}
                    <div className="flex justify-center py-2">
                      <ScoreRing score={result.score} />
                    </div>

                    {/* Divider */}
                    <div style={{ height: 1, background: 'var(--border)' }} />

                    {/* Role match summary */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <BarChart3 className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                        <h4 className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          Executive Summary
                        </h4>
                      </div>
                      <p
                        className="text-sm leading-relaxed p-4 rounded-xl font-mono"
                        style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
                      >
                        {result.roleMatch}
                      </p>
                    </div>

                    {/* Detected skills */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle className="w-3.5 h-3.5" style={{ color: 'var(--success)' }} aria-hidden="true" />
                        <h4 className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--success)' }}>
                          Detected Keywords ({result.detectedSkills.length})
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-2" role="list" aria-label="Detected skills">
                        {result.detectedSkills.map(skill => (
                          <span
                            key={skill}
                            role="listitem"
                            className="badge"
                            style={{ background: 'rgba(52,211,153,0.1)', color: 'var(--success)', border: '1px solid rgba(52,211,153,0.2)' }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Missing skills */}
                    {result.missingSkills.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <AlertCircle className="w-3.5 h-3.5" style={{ color: 'var(--error)' }} aria-hidden="true" />
                          <h4 className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--error)' }}>
                            Missing Keywords ({result.missingSkills.length})
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-2" role="list" aria-label="Missing skills">
                          {result.missingSkills.map(skill => (
                            <span
                              key={skill}
                              role="listitem"
                              className="badge"
                              style={{ background: 'rgba(248,113,113,0.1)', color: 'var(--error)', border: '1px solid rgba(248,113,113,0.2)' }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Suggestions */}
                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.25rem' }}>
                      <div className="flex items-center gap-2 mb-3">
                        <Lightbulb className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                        <h4 className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          Optimization Tips
                        </h4>
                      </div>
                      <ol className="space-y-3" role="list">
                        {result.suggestions.map((s, i) => (
                          <li
                            key={i}
                            className="flex gap-3 text-sm leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            <span
                              className="font-display font-bold text-xs flex-shrink-0 mt-0.5"
                              style={{ color: 'var(--accent)' }}
                              aria-hidden="true"
                            >
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            {s}
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Retry */}
                    <button
                      onClick={() => setResult(null)}
                      className="btn-ghost w-full justify-center text-sm mt-auto"
                      aria-label="Clear results and start a new analysis"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" /> New Analysis
                    </button>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center gap-5 text-center">
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center"
                      style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
                      aria-hidden="true"
                    >
                      <BarChart3 className="w-8 h-8" style={{ color: 'var(--text-muted)' }} />
                    </div>
                    <div style={{ maxWidth: 240 }}>
                      <p className="font-display font-bold text-xl mb-2" style={{ color: 'var(--text-primary)' }}>
                        Ready to Analyze
                      </p>
                      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                        Select your target role, paste your resume, and hit Run Analysis.
                      </p>
                    </div>
                    <div
                      className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider"
                      style={{ color: 'var(--text-muted)' }}
                      aria-hidden="true"
                    >
                      <span>Fill form</span>
                      <ArrowRight className="w-3 h-3" />
                      <span>Run analysis</span>
                      <ArrowRight className="w-3 h-3" />
                      <span>Get score</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ATSAnalyzerPage;
