/**
 * IsolatedPreview.tsx
 *
 * Renders the generated portfolio inside a completely isolated <iframe>
 * using the srcdoc attribute. The iframe has its own document so:
 *  - None of the parent app's CSS (dark-mode vars, Tailwind) leaks in
 *  - The portfolio's own Tailwind CDN + Google Fonts are self-contained
 *  - The parent app is not affected by the portfolio's styles
 */

import React, { useRef, useEffect, useState } from 'react';
import ReactDOMServer from 'react-dom/server';
import PortfolioView from './PortfolioView';
import { PortfolioData } from '../types';

interface IsolatedPreviewProps {
  data: PortfolioData;
  category?: string;
}

/**
 * Build a complete standalone HTML document that wraps the rendered
 * PortfolioView component. The iframe will display this document.
 */
function buildSrcdoc(data: PortfolioData, category: string): string {
  // Server-render the component tree to an HTML string.
  // Because PortfolioView has no client-side interactivity that breaks SSR
  // (event handlers are ignored in renderToStaticMarkup), this works fine
  // for the preview — it's purely visual.
  let bodyHtml = '';
  try {
    bodyHtml = ReactDOMServer.renderToStaticMarkup(
      React.createElement(PortfolioView, { data, category, isPreview: false })
    );
  } catch (err) {
    bodyHtml = `<div style="padding:2rem;color:#fff;background:#111;font-family:sans-serif">
      <p>Preview rendering error — please check your portfolio data.</p>
    </div>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Portfolio Preview</title>
  <!-- Tailwind CSS (CDN) — completely isolated from the parent app -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; min-height: 100%; }
    body { font-family: 'Inter', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
    /* Custom scrollbar for the preview */
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 9999px; }
  </style>
</head>
<body>
${bodyHtml}
</body>
</html>`;
}

const IsolatedPreview: React.FC<IsolatedPreviewProps> = ({ data, category = 'Developer' }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [srcdoc, setSrcdoc] = useState('');
  const [loading, setLoading] = useState(true);

  // Rebuild the srcdoc whenever the portfolio data or category changes.
  // We debounce slightly so rapid keystrokes in the builder don't thrash.
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      const html = buildSrcdoc(data, category);
      setSrcdoc(html);
    }, 300);
    return () => clearTimeout(timer);
  }, [data, category]);

  const handleLoad = () => setLoading(false);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 'calc(100vh - 4.5rem - 52px)' }}>
      {/* Loading shimmer while iframe rebuilds */}
      {loading && (
        <div
          style={{
            position: 'absolute', inset: 0, zIndex: 2,
            background: 'linear-gradient(90deg, #0d0d1a 25%, #181830 50%, #0d0d1a 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.4s infinite',
          }}
        />
      )}

      <iframe
        ref={iframeRef}
        id="preview-container"
        srcDoc={srcdoc}
        onLoad={handleLoad}
        title="Portfolio Preview"
        sandbox="allow-scripts allow-same-origin"
        style={{
          width: '100%',
          height: '100%',
          minHeight: 'calc(100vh - 4.5rem - 52px)',
          border: 'none',
          display: 'block',
          background: 'transparent',
        }}
      />

      <style>{`
        @keyframes shimmer {
          from { background-position: -200% 0; }
          to   { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
};

export default IsolatedPreview;
