export const TEMPLATE_REGISTRY = [
  {
    id: 'noir-luxury-1',
    category: 'Employee',
    variation: 'Noir Luxury',
    hasPhoto: false,
    files: [
      {
        path: 'index.html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{SEO_TITLE}}</title><meta name="description" content="{{SEO_DESC}}">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Montserrat:wght@300;400;700&display=swap" rel="stylesheet">
<script type="application/ld+json">{{JSON_LD}}</script>
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{--gold:#c9a84c;--bg:#080808;--text:#e8e0d0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font-family:'Montserrat',sans-serif;overflow-x:hidden}
.cursor{width:12px;height:12px;border:1px solid var(--gold);border-radius:50%;position:fixed;pointer-events:none;z-index:9999;transition:transform .2s,opacity .2s;top:0;left:0}
nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:32px 60px;display:flex;justify-content:space-between;align-items:center;mix-blend-mode:difference}
.logo{font-family:'Cormorant Garamond',serif;font-size:22px;letter-spacing:.3em;font-weight:300;color:white}
.nav-links{display:flex;gap:40px}
.nav-links a{color:white;text-decoration:none;font-size:10px;letter-spacing:.25em;font-weight:300;text-transform:uppercase;transition:color .3s}
.nav-links a:hover{color:var(--gold)}
.hero{min-height:100vh;display:flex;align-items:flex-end;padding:0 60px 80px;position:relative;overflow:hidden}
.hero-bg{position:absolute;inset:0;background:radial-gradient(ellipse at 70% 50%,#1a1200 0%,var(--bg) 70%)}
.hero-line{position:absolute;top:0;right:120px;width:1px;height:100%;background:linear-gradient(to bottom,transparent,var(--gold),transparent);opacity:.4}
.hero-content{position:relative;z-index:1;max-width:800px}
.overline{font-size:10px;letter-spacing:.5em;color:var(--gold);text-transform:uppercase;margin-bottom:24px;font-weight:300}
h1{font-family:'Cormorant Garamond',serif;font-size:clamp(60px,10vw,130px);line-height:.9;font-weight:300;margin-bottom:32px}
h1 em{font-style:italic;color:var(--gold)}
.bio{max-width:500px;font-size:14px;line-height:1.8;color:#888;font-weight:300;margin-bottom:48px}
.cta-row{display:flex;gap:32px;align-items:center}
.btn-gold{padding:16px 40px;background:var(--gold);color:#000;font-size:10px;letter-spacing:.3em;text-transform:uppercase;text-decoration:none;font-weight:700;transition:all .3s}
.btn-gold:hover{background:#fff}
.scroll-hint{font-size:9px;letter-spacing:.4em;color:#444;text-transform:uppercase;display:flex;align-items:center;gap:12px}
.scroll-hint::before{content:'';width:40px;height:1px;background:#444}
section{padding:120px 60px}
.section-label{font-size:9px;letter-spacing:.6em;color:var(--gold);text-transform:uppercase;margin-bottom:60px;display:flex;align-items:center;gap:20px}
.section-label::after{content:'';flex:1;height:1px;background:linear-gradient(to right,#333,transparent)}
.skills-grid{display:flex;flex-wrap:wrap;gap:12px}
.skill-chip{padding:10px 24px;border:1px solid #222;font-size:11px;letter-spacing:.15em;color:#666;transition:all .4s;cursor:default}
.skill-chip:hover{border-color:var(--gold);color:var(--gold)}
.exp-list{display:grid;gap:2px}
.exp-item{display:grid;grid-template-columns:200px 1fr;gap:40px;padding:40px 0;border-top:1px solid #111;transition:all .3s}
.exp-item:hover{padding-left:20px}
.exp-meta span{display:block;font-size:10px;letter-spacing:.2em;color:#444;margin-bottom:8px;text-transform:uppercase}
.exp-meta strong{font-size:11px;color:var(--gold);letter-spacing:.1em}
.exp-body h3{font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:300;margin-bottom:8px}
.exp-body p{font-size:13px;color:#555;line-height:1.7}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:2px}
.proj-card{position:relative;padding:60px 40px;background:#0d0d0d;border:1px solid #111;text-decoration:none;display:block;transition:all .5s;overflow:hidden}
.proj-card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,var(--gold),transparent);opacity:0;transition:opacity .5s}
.proj-card:hover::before{opacity:.05}
.proj-card:hover{border-color:#333;transform:translateY(-4px)}
.proj-num{font-family:'Cormorant Garamond',serif;font-size:80px;position:absolute;top:20px;right:30px;color:#111;font-weight:300;line-height:1;transition:color .5s}
.proj-card:hover .proj-num{color:#1a1200}
.proj-tags{font-size:9px;letter-spacing:.3em;color:var(--gold);text-transform:uppercase;margin-bottom:20px}
.proj-title{font-family:'Cormorant Garamond',serif;font-size:36px;font-weight:300;color:var(--text);margin-bottom:16px;line-height:1.1}
.proj-desc{font-size:12px;color:#555;line-height:1.7}
footer{padding:60px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #111}
.footer-name{font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:300;letter-spacing:.2em}
.footer-links{display:flex;gap:32px}
.footer-links a{color:#444;text-decoration:none;font-size:10px;letter-spacing:.2em;text-transform:uppercase;transition:color .3s}
.footer-links a:hover{color:var(--gold)}
@media(max-width:768px){nav,section,footer{padding-left:24px;padding-right:24px}.hero{padding:0 24px 60px}.exp-item{grid-template-columns:1fr;gap:16px}}
</style>
</head>
<body>
<div class="cursor" id="cursor"></div>
<nav>
  <span class="logo">{{NAME}}</span>
  <div class="nav-links"><a href="#skills">Skills</a><a href="#experience">Work</a><a href="#projects">Projects</a><a href="mailto:{{EMAIL}}">Contact</a></div>
</nav>
<section class="hero">
  <div class="hero-bg"></div>
  <div class="hero-line"></div>
  <div class="hero-content">
    <p class="overline">Portfolio — {{TITLE}}</p>
    <h1>{{NAME}}<br><em>crafts</em><br>excellence.</h1>
    <p class="bio">{{BIO}}</p>
    <div class="cta-row">
      <a href="mailto:{{EMAIL}}" class="btn-gold">Begin Conversation</a>
      <span class="scroll-hint">Scroll to explore</span>
    </div>
  </div>
</section>
<section id="skills">
  <div class="section-label">Skills &amp; Expertise</div>
  <div class="skills-grid">{{#SKILLS}}<span class="skill-chip">{{SKILL}}</span>{{/SKILLS}}</div>
</section>
<section id="experience" style="padding-top:0">
  <div class="section-label">Career History</div>
  <div class="exp-list">
    {{#EXPERIENCES}}<div class="exp-item">
      <div class="exp-meta"><span>{{EXP_DURATION}}</span><strong>{{EXP_COMPANY}}</strong></div>
      <div class="exp-body"><h3>{{EXP_ROLE}}</h3><p>{{EXP_DESC}}</p></div>
    </div>{{/EXPERIENCES}}
  </div>
</section>
<section id="projects" style="padding-top:0">
  <div class="section-label">Selected Projects</div>
  <div class="projects-grid">
    {{#PROJECTS}}<a class="proj-card" href="#">
      <div class="proj-tags">{{PROJ_TAGS}}</div>
      <div class="proj-title">{{PROJ_NAME}}</div>
      <p class="proj-desc">{{PROJ_DESC}}</p>
    </a>{{/PROJECTS}}
  </div>
</section>
<footer>
  <span class="footer-name">{{NAME}}</span>
  <div class="footer-links">
    <a href="mailto:{{EMAIL}}">Email</a>
    <a href="{{LINKEDIN}}" target="_blank">LinkedIn</a>
    <a href="{{GITHUB}}" target="_blank">GitHub</a>
  </div>
</footer>
<script>
const cursor=document.getElementById('cursor');
document.addEventListener('mousemove',e=>{cursor.style.transform=\`translate(\${e.clientX-6}px,\${e.clientY-6}px)\`});
document.addEventListener('mousedown',()=>cursor.style.transform+=' scale(2)');
document.addEventListener('mouseup',()=>cursor.style.transform=cursor.style.transform.replace(' scale(2)',''));
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.style.opacity='1'}),{threshold:.1});
document.querySelectorAll('.exp-item,.proj-card,.skill-chip').forEach(el=>{el.style.opacity='0';el.style.transition='opacity .8s';obs.observe(el)});
</script>
</body></html>`
      }
    ]
  },
  {
    id: 'vibrant-kinetic-1',
    category: 'Business',
    variation: 'Vibrant Kinetic',
    hasPhoto: true,
    files: [
      {
        path: 'index.html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{SEO_TITLE}}</title><meta name="description" content="{{SEO_DESC}}">
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Inter:wght@300;400&display=swap" rel="stylesheet">
<script type="application/ld+json">{{JSON_LD}}</script>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#f0ebe3;color:#111;font-family:'Inter',sans-serif;overflow-x:hidden}
nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:24px 48px;display:flex;justify-content:space-between;align-items:center;background:#f0ebe3}
.logo{font-family:'Syne',sans-serif;font-weight:800;font-size:18px;letter-spacing:-.02em}
.nav-links{display:flex;gap:32px}
.nav-links a{text-decoration:none;color:#111;font-size:13px;font-weight:300;position:relative}
.nav-links a::after{content:'';position:absolute;bottom:-2px;left:0;width:0;height:1px;background:#ff4d00;transition:width .3s}
.nav-links a:hover::after{width:100%}
.hero{min-height:100vh;padding:140px 48px 60px;display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
.hero-left h1{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(56px,7vw,96px);line-height:.93;letter-spacing:-.04em;margin-bottom:32px}
.accent{color:#ff4d00;font-style:italic}
.hero-left p{font-size:15px;line-height:1.75;color:#555;max-width:420px;margin-bottom:40px}
.btn-primary{display:inline-block;padding:16px 36px;background:#111;color:#f0ebe3;font-family:'Syne',sans-serif;font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;transition:all .3s;border-radius:2px}
.btn-primary:hover{background:#ff4d00;color:#fff}
.hero-right{display:grid;grid-template-columns:1fr 1fr;gap:12px;height:500px}
.hero-card{border-radius:16px;overflow:hidden;position:relative}
.hero-card:first-child{grid-row:span 2;background:linear-gradient(145deg,#ff4d00,#ff8c00)}
.hero-card:nth-child(2){background:linear-gradient(145deg,#111,#333)}
.hero-card:nth-child(3){background:linear-gradient(145deg,#4d00ff,#8c00ff)}
.hero-card-label{position:absolute;bottom:20px;left:20px;font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:rgba(255,255,255,.8)}
.marquee{overflow:hidden;border-top:1px solid #ddd;border-bottom:1px solid #ddd;padding:16px 0;margin:0}
.marquee-inner{display:flex;gap:60px;animation:marquee 20s linear infinite;white-space:nowrap}
.marquee-inner span{font-family:'Syne',sans-serif;font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#bbb}
.marquee-inner .dot{color:#ff4d00}
@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
.stats-section{padding:80px 48px; background:#fff; color:#111; display:flex; justify-content:center; gap:80px; flex-wrap:wrap; text-align:center;}
.stat-box h3{font-family:'Syne',sans-serif; font-weight:800; font-size:clamp(40px,5vw,64px); color:#ff4d00; margin-bottom:8px; line-height:1}
.stat-box p{font-size:12px; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; color:#888}
.stat-box.review h3{font-size:clamp(24px,3vw,32px); max-width:500px; color:#111}
.work-section{padding:100px 48px}
.section-header{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:60px}
.section-header h2{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(36px,4vw,56px);letter-spacing:-.03em;line-height:1}
.proj-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.proj-item{border-radius:12px;overflow:hidden;position:relative;aspect-ratio:3/4;background:#e5e0d8;display:flex;flex-direction:column;justify-content:flex-end;padding:28px;cursor:pointer;transition:transform .4s}
.proj-item:first-child{grid-column:span 2;aspect-ratio:16/9}
.proj-item:hover{transform:scale(.98)}
.proj-item-bg{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.8) 0%,transparent 60%);transition:opacity .4s}
.proj-item-content{position:relative;z-index:1}
.proj-item-tags{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#ff4d00;margin-bottom:8px}
.proj-item-title{font-family:'Syne',sans-serif;font-size:22px;font-weight:700;color:#fff}
.exp-section{padding:0 48px 100px}
.exp-section h2{font-family:'Syne',sans-serif;font-size:clamp(36px,4vw,56px);font-weight:800;letter-spacing:-.03em;margin-bottom:60px}
.exp-strip{display:grid;gap:0}
.exp-row{display:flex;align-items:center;justify-content:space-between;padding:28px 0;border-top:1px solid #ddd;transition:all .3s}
.exp-row:hover{padding-left:16px;background:#ece7df;border-radius:8px;border-color:transparent}
.exp-row-left h3{font-family:'Syne',sans-serif;font-size:20px;font-weight:700}
.exp-row-left p{font-size:12px;color:#888;margin-top:4px}
.exp-row-right{text-align:right}
.exp-row-right span{display:block;font-size:12px;color:#ff4d00;font-weight:600}
.exp-row-right p{font-size:12px;color:#999;margin-top:4px}
footer{background:#111;color:#f0ebe3;padding:60px 48px;display:flex;justify-content:space-between;align-items:center;border-radius:24px 24px 0 0}
.footer-big{font-family:'Syne',sans-serif;font-size:clamp(40px,6vw,80px);font-weight:800;letter-spacing:-.04em;line-height:1}
.footer-big em{color:#ff4d00;font-style:italic}
.footer-links{display:flex;flex-direction:column;gap:12px;text-align:right}
.footer-links a{color:#555;text-decoration:none;font-size:13px;transition:color .3s}
.footer-links a:hover{color:#ff4d00}
@media(max-width:768px){.hero{grid-template-columns:1fr}.hero-right{display:none}.proj-grid{grid-template-columns:1fr}.proj-item:first-child{grid-column:span 1;aspect-ratio:3/4}nav,section,.work-section,.exp-section{padding-left:24px;padding-right:24px}}
</style>
</head>
<body>
<nav>
  <span class="logo">{{NAME}}</span>
  <div class="nav-links"><a href="#work">Work</a><a href="#experience">Experience</a><a href="mailto:{{EMAIL}}">Hire Me</a></div>
</nav>
<div class="hero">
  <div class="hero-left">
    <h1>We Build<br><span class="accent">Digital</span><br>Impact.</h1>
    <p>{{BIO}}</p>
    <a href="mailto:{{EMAIL}}" class="btn-primary">Start a Project →</a>
  </div>
  <div class="hero-right">
    <div class="hero-card"><div class="hero-card-label">Design</div></div>
    <div class="hero-card"><div class="hero-card-label">Strategy</div></div>
    <div class="hero-card"><div class="hero-card-label">Growth</div></div>
  </div>
</div>
<div class="marquee">
  <div class="marquee-inner">
    <span>Creative Direction</span><span class="dot">✦</span><span>Brand Strategy</span><span class="dot">✦</span><span>Digital Experiences</span><span class="dot">✦</span><span>Product Design</span><span class="dot">✦</span><span>Creative Direction</span><span class="dot">✦</span><span>Brand Strategy</span><span class="dot">✦</span><span>Digital Experiences</span><span class="dot">✦</span><span>Product Design</span><span class="dot">✦</span>
  </div>
</div>
<div class="stats-section">
  <div class="stat-box">
    <h3>{{CUSTOMERS_COUNT}}</h3>
    <p>Happy Clients</p>
  </div>
  <div class="stat-box review">
    <h3>"{{REVIEWS}}"</h3>
    <p>Client Highlight</p>
  </div>
</div>
<div class="work-section" id="work">
  <div class="section-header">
    <h2>Selected<br>Work.</h2>
    <p style="color:#888;font-size:13px">{{TITLE}}</p>
  </div>
  <div class="proj-grid">
    {{#PROJECTS}}
    <div class="proj-item" style="background:linear-gradient(145deg,#1a1a1a,#333)">
      <div class="proj-item-bg"></div>
      <div class="proj-item-content">
        <div class="proj-item-tags">{{PROJ_TAGS}}</div>
        <div class="proj-item-title">{{PROJ_NAME}}</div>
      </div>
    </div>
    {{/PROJECTS}}
  </div>
</div>
<div class="exp-section" id="experience">
  <h2>Experience<br>&amp; History.</h2>
  <div class="exp-strip">
    {{#EXPERIENCES}}
    <div class="exp-row">
      <div class="exp-row-left"><h3>{{EXP_ROLE}}</h3><p>{{EXP_COMPANY}}</p></div>
      <div class="exp-row-right"><span>{{EXP_DURATION}}</span><p>{{EXP_DESC}}</p></div>
    </div>
    {{/EXPERIENCES}}
  </div>
</div>
<footer>
  <div class="footer-big">Let's<br><em>Talk.</em></div>
  <div class="footer-links">
    <a href="mailto:{{EMAIL}}">{{EMAIL}}</a>
    <a href="{{LINKEDIN}}" target="_blank">LinkedIn</a>
    <a href="{{GITHUB}}" target="_blank">GitHub</a>
  </div>
</footer>
</body></html>`
      }
    ]
  },
  {
    id: 'glass-cosmos-1',
    category: 'Employee',
    variation: 'Glass Cosmos',
    hasPhoto: false,
    files: [
      {
        path: 'index.html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{SEO_TITLE}}</title><meta name="description" content="{{SEO_DESC}}">
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
<script type="application/ld+json">{{JSON_LD}}</script>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{min-height:100vh;background:#03001c;color:#e0d7ff;font-family:'Space Grotesk',sans-serif;overflow-x:hidden}
.orb{position:fixed;border-radius:50%;filter:blur(80px);pointer-events:none;z-index:0;animation:float 8s ease-in-out infinite}
.orb1{width:600px;height:600px;background:radial-gradient(circle,rgba(120,0,255,.25),transparent 70%);top:-100px;right:-100px}
.orb2{width:500px;height:500px;background:radial-gradient(circle,rgba(0,180,255,.2),transparent 70%);bottom:-100px;left:-100px;animation-delay:-4s}
.orb3{width:300px;height:300px;background:radial-gradient(circle,rgba(255,0,200,.15),transparent 70%);top:40%;left:30%;animation-delay:-2s}
@keyframes float{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-30px) scale(1.05)}}
nav{position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:100;background:rgba(255,255,255,.05);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.08);border-radius:50px;padding:12px 32px;display:flex;gap:40px;align-items:center}
nav a{color:rgba(255,255,255,.5);text-decoration:none;font-size:12px;letter-spacing:.1em;text-transform:uppercase;transition:color .3s}
nav a:hover{color:#b57bff}
.dot-sep{width:4px;height:4px;border-radius:50%;background:rgba(255,255,255,.15)}
.hero{position:relative;z-index:1;min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:120px 24px 60px}
.hero-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 20px;background:rgba(181,123,255,.1);border:1px solid rgba(181,123,255,.3);border-radius:50px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#b57bff;margin-bottom:40px}
.hero-badge::before{content:'';width:6px;height:6px;background:#b57bff;border-radius:50%}
h1{font-size:clamp(48px,9vw,110px);font-weight:700;line-height:.95;letter-spacing:-.04em;margin-bottom:32px}
h1 .grad{background:linear-gradient(135deg,#b57bff,#00b4ff,#ff00c8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero-sub{font-size:16px;color:rgba(255,255,255,.4);max-width:500px;line-height:1.7;margin-bottom:48px;font-weight:300}
.cta-row{display:flex;gap:16px;flex-wrap:wrap;justify-content:center}
.btn-glass{padding:14px 32px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:8px;color:#fff;text-decoration:none;font-size:13px;letter-spacing:.05em;backdrop-filter:blur(8px);transition:all .3s}
.btn-glass:hover{background:rgba(181,123,255,.15);border-color:rgba(181,123,255,.4)}
.btn-solid{padding:14px 32px;background:linear-gradient(135deg,#7b00ff,#b57bff);border-radius:8px;color:#fff;text-decoration:none;font-size:13px;font-weight:600;letter-spacing:.05em;transition:all .3s;border:1px solid transparent}
.btn-solid:hover{opacity:.85;transform:translateY(-2px)}
.stats-bar{position:relative;z-index:1;display:flex;justify-content:center;gap:60px;padding:40px 24px;flex-wrap:wrap}
.stat{text-align:center}
.stat-num{font-family:'Space Mono',monospace;font-size:36px;font-weight:700;background:linear-gradient(135deg,#b57bff,#00b4ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.stat-label{font-size:11px;color:rgba(255,255,255,.3);letter-spacing:.2em;text-transform:uppercase;margin-top:4px}
.skills-section{position:relative;z-index:1;padding:80px 48px}
.skills-section h2{font-size:clamp(32px,4vw,48px);font-weight:700;letter-spacing:-.03em;margin-bottom:40px;text-align:center}
.skills-wrap{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;max-width:800px;margin:0 auto}
.skill-tag{padding:10px 24px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:50px;font-size:13px;color:rgba(255,255,255,.6);transition:all .4s}
.skill-tag:hover{background:rgba(181,123,255,.12);border-color:rgba(181,123,255,.3);color:#b57bff;transform:translateY(-2px)}
.cards-section{position:relative;z-index:1;padding:0 48px 80px;display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;max-width:1200px;margin:0 auto}
.glass-card{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:20px;padding:40px;backdrop-filter:blur(8px);transition:all .5s;position:relative;overflow:hidden}
.glass-card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(181,123,255,.08),transparent 60%);opacity:0;transition:opacity .5s}
.glass-card:hover::before{opacity:1}
.glass-card:hover{border-color:rgba(181,123,255,.2);transform:translateY(-4px)}
.card-icon{width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,rgba(181,123,255,.3),rgba(0,180,255,.3));margin-bottom:24px;display:flex;align-items:center;justify-content:center;font-size:20px}
.card-title{font-size:20px;font-weight:600;margin-bottom:12px;letter-spacing:-.02em}
.card-body{font-size:13px;color:rgba(255,255,255,.4);line-height:1.7}
.card-meta{font-size:11px;color:rgba(181,123,255,.6);letter-spacing:.1em;text-transform:uppercase;margin-bottom:12px}
.exp-section{position:relative;z-index:1;padding:0 48px 80px;max-width:1200px;margin:0 auto}
.exp-item-g{display:flex;gap:32px;padding:32px 0;border-top:1px solid rgba(255,255,255,.05)}
.exp-time{width:140px;flex-shrink:0;font-family:'Space Mono',monospace;font-size:11px;color:rgba(181,123,255,.6);padding-top:4px}
.exp-body-g h3{font-size:20px;font-weight:600;letter-spacing:-.02em;margin-bottom:4px}
.exp-body-g .company{font-size:12px;color:rgba(255,255,255,.3);margin-bottom:12px;letter-spacing:.1em;text-transform:uppercase}
.exp-body-g p{font-size:13px;color:rgba(255,255,255,.4);line-height:1.7}
footer{position:relative;z-index:1;text-align:center;padding:60px 24px;border-top:1px solid rgba(255,255,255,.05)}
.footer-cta{font-size:clamp(32px,5vw,64px);font-weight:700;letter-spacing:-.04em;margin-bottom:24px}
.footer-cta span{background:linear-gradient(135deg,#b57bff,#00b4ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.footer-links{display:flex;gap:24px;justify-content:center;flex-wrap:wrap;margin-top:40px}
.footer-links a{color:rgba(255,255,255,.3);text-decoration:none;font-size:12px;letter-spacing:.15em;text-transform:uppercase;transition:color .3s}
.footer-links a:hover{color:#b57bff}
</style>
</head>
<body>
<div class="orb orb1"></div>
<div class="orb orb2"></div>
<div class="orb orb3"></div>
<nav>
  <a href="#skills">Skills</a><div class="dot-sep"></div>
  <a href="#work">Work</a><div class="dot-sep"></div>
  <a href="#experience">Experience</a><div class="dot-sep"></div>
  <a href="mailto:{{EMAIL}}">Contact</a>
</nav>
<div class="hero">
  <div class="hero-badge">{{TITLE}}</div>
  <h1>{{NAME}}<br>builds <span class="grad">the future</span></h1>
  <p class="hero-sub">{{BIO}}</p>
  <div class="cta-row">
    <a href="mailto:{{EMAIL}}" class="btn-solid">Get in Touch</a>
    <a href="#work" class="btn-glass">View Projects</a>
  </div>
</div>
<div id="skills" class="skills-section">
  <h2>Tools &amp; Technologies</h2>
  <div class="skills-wrap">{{#SKILLS}}<div class="skill-tag">{{SKILL}}</div>{{/SKILLS}}</div>
</div>
<div id="work" class="cards-section">
  {{#PROJECTS}}
  <div class="glass-card">
    <div class="card-meta">{{PROJ_TAGS}}</div>
    <div class="card-title">{{PROJ_NAME}}</div>
    <div class="card-body">{{PROJ_DESC}}</div>
  </div>
  {{/PROJECTS}}
</div>
<div id="experience" class="exp-section">
  {{#EXPERIENCES}}
  <div class="exp-item-g">
    <div class="exp-time">{{EXP_DURATION}}</div>
    <div class="exp-body-g">
      <h3>{{EXP_ROLE}}</h3>
      <div class="company">{{EXP_COMPANY}}</div>
      <p>{{EXP_DESC}}</p>
    </div>
  </div>
  {{/EXPERIENCES}}
</div>
<footer>
  <div class="footer-cta">Ready to<br><span>collaborate?</span></div>
  <a href="mailto:{{EMAIL}}" class="btn-solid">{{EMAIL}}</a>
  <div class="footer-links">
    <a href="{{LINKEDIN}}" target="_blank">LinkedIn</a>
    <a href="{{GITHUB}}" target="_blank">GitHub</a>
    <a href="{{TWITTER}}" target="_blank">Twitter</a>
  </div>
</footer>
</body></html>`
      }
    ]
  },
  {
    id: 'bento-fresh-1',
    category: 'Fresher',
    variation: 'Bento Grid',
    hasPhoto: false,
    files: [
      {
        path: 'index.html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{SEO_TITLE}}</title><meta name="description" content="{{SEO_DESC}}">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,500;0,9..40,700;1,9..40,400&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<script type="application/ld+json">{{JSON_LD}}<\/script>
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{--bg:#0d0d12;--surface:#16161e;--border:#1e1e28;--text:#ede9f8;--muted:#6b6886;--accent:#a78bfa;--accent2:#e879f9}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;overflow-x:hidden;min-height:100vh}
a{color:inherit;text-decoration:none}
nav{position:fixed;top:0;inset-x:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:18px 40px;background:rgba(13,13,18,.85);backdrop-filter:blur(16px);border-bottom:1px solid var(--border)}
.nav-logo{font-family:'DM Mono',monospace;font-size:14px;color:var(--accent);letter-spacing:.08em}
.nav-links{display:flex;gap:28px}
.nav-links a{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);transition:color .2s}
.nav-links a:hover{color:var(--text)}
.bento{display:grid;min-height:100vh;padding:96px 40px 60px;grid-template-columns:1fr 1fr 1fr;gap:12px;max-width:1200px;margin:0 auto}
.card{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:36px;transition:border-color .35s,transform .35s;position:relative;overflow:hidden}
.card:hover{border-color:rgba(167,139,250,.2);transform:translateY(-3px)}
.card-hero{grid-column:1/3;display:flex;flex-direction:column;justify-content:flex-end;min-height:360px;background:linear-gradient(135deg,#1a0a2e,#0a1020)}
.card-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 30% 60%,rgba(167,139,250,.15),transparent 60%)}
.card-hero .tag{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--accent);margin-bottom:16px;display:flex;align-items:center;gap:8px}
.card-hero .tag::before{content:'';width:24px;height:1px;background:var(--accent)}
.card-hero h1{font-size:clamp(40px,5vw,64px);font-weight:700;line-height:1;letter-spacing:-.03em;margin-bottom:20px}
.card-hero h1 span{background:linear-gradient(135deg,var(--accent),var(--accent2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.card-hero p{font-size:14px;color:var(--muted);line-height:1.7;max-width:480px}
.card-status{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:16px;background:linear-gradient(145deg,#1a0030,#000d1a)}
.status-dot{width:12px;height:12px;border-radius:50%;background:var(--accent);box-shadow:0 0 20px var(--accent);animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(.9)}}
.card-status p{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.card-status strong{font-size:16px;font-weight:500;color:var(--text)}
.card-skills{grid-column:1/2}
.card-skills h2{font-size:12px;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);margin-bottom:20px}
.skills-wrap{display:flex;flex-wrap:wrap;gap:8px}
.s-chip{padding:7px 16px;border:1px solid var(--border);border-radius:50px;font-family:'DM Mono',monospace;font-size:11px;color:var(--muted);transition:all .25s}
.s-chip:hover{border-color:var(--accent);color:var(--accent)}
.card-contact{grid-column:2/4;display:flex;flex-direction:column;justify-content:center;gap:20px;background:linear-gradient(135deg,rgba(167,139,250,.08),rgba(232,121,249,.05))}
.contact-big{font-size:clamp(28px,4vw,48px);font-weight:700;letter-spacing:-.03em;line-height:1}
.contact-big span{background:linear-gradient(135deg,var(--accent),var(--accent2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.contact-links{display:flex;flex-wrap:wrap;gap:12px}
.contact-link{padding:12px 24px;border:1px solid var(--border);border-radius:10px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);transition:all .25s}
.contact-link:hover{border-color:var(--accent);color:var(--accent);background:rgba(167,139,250,.08)}
.projects{padding:20px 40px 60px;max-width:1200px;margin:0 auto}
.projects h2{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);margin-bottom:24px;display:flex;align-items:center;gap:16px}
.projects h2::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,var(--border),transparent)}
.proj-list{display:grid;gap:3px}
.proj-row{display:grid;grid-template-columns:1fr 160px 200px;align-items:center;gap:20px;padding:24px 20px;border-radius:12px;transition:all .25s}
.proj-row:hover{background:var(--surface)}
.proj-name{font-size:18px;font-weight:500;letter-spacing:-.01em}
.proj-tags-mini{display:flex;flex-wrap:wrap;gap:6px}
.proj-tag{font-family:'DM Mono',monospace;font-size:9px;padding:4px 10px;border-radius:4px;background:rgba(167,139,250,.1);color:var(--accent)}
.proj-desc-short{font-size:13px;color:var(--muted);text-align:right}
.experience{padding:0 40px 80px;max-width:1200px;margin:0 auto}
.experience h2{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);margin-bottom:24px;display:flex;align-items:center;gap:16px}
.experience h2::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,var(--border),transparent)}
.exp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px}
.exp-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:28px;transition:all .3s}
.exp-card:hover{border-color:rgba(167,139,250,.2)}
.exp-company{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.exp-role{font-size:18px;font-weight:600;margin-bottom:6px}
.exp-dur{font-size:11px;color:var(--muted);margin-bottom:14px}
.exp-d{font-size:13px;color:var(--muted);line-height:1.65}
footer{text-align:center;padding:40px;border-top:1px solid var(--border)}
footer p{font-size:12px;color:var(--muted)}
footer a{color:var(--accent)}
@media(max-width:900px){.bento{grid-template-columns:1fr;padding:88px 20px 40px}.card-hero,.card-skills,.card-contact{grid-column:1}.proj-row{grid-template-columns:1fr}.proj-desc-short{text-align:left}.projects,.experience{padding-left:20px;padding-right:20px}nav{padding:16px 20px}}
</style>
</head>
<body>
<nav>
  <span class="nav-logo">{{NAME}}</span>
  <div class="nav-links"><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="mailto:{{EMAIL}}">Contact</a></div>
</nav>
<div class="bento">
  <div class="card card-hero">
    <div class="tag">{{TITLE}}</div>
    <h1>Hi, I'm<br><span>{{NAME}}</span></h1>
    <p>{{BIO}}</p>
  </div>
  <div class="card card-status">
    <div class="status-dot"></div>
    <p>Currently</p>
    <strong>Open to Opportunities</strong>
  </div>
  <div class="card card-skills">
    <h2>Skills</h2>
    <div class="skills-wrap">{{#SKILLS}}<div class="s-chip">{{SKILL}}</div>{{/SKILLS}}</div>
  </div>
  <div class="card card-contact">
    <div class="contact-big">Let's build<br><span>something great</span></div>
    <div class="contact-links">
      <a href="mailto:{{EMAIL}}" class="contact-link">Email me</a>
      <a href="{{LINKEDIN}}" target="_blank" class="contact-link">LinkedIn</a>
      <a href="{{GITHUB}}" target="_blank" class="contact-link">GitHub</a>
    </div>
  </div>
</div>
<div class="projects" id="projects">
  <h2>Selected Projects</h2>
  <div class="proj-list">{{#PROJECTS}}
    <div class="proj-row">
      <div class="proj-name">{{PROJ_NAME}}</div>
      <div class="proj-tags-mini"><span class="proj-tag">{{PROJ_TAGS}}</span></div>
      <div class="proj-desc-short">{{PROJ_DESC}}</div>
    </div>{{/PROJECTS}}
  </div>
</div>
<div class="experience" id="experience">
  <h2>Experience</h2>
  <div class="exp-grid">{{#EXPERIENCES}}
    <div class="exp-card">
      <div class="exp-company">{{EXP_COMPANY}}</div>
      <div class="exp-role">{{EXP_ROLE}}</div>
      <div class="exp-dur">{{EXP_DURATION}}</div>
      <div class="exp-d">{{EXP_DESC}}</div>
    </div>{{/EXPERIENCES}}
  </div>
</div>
<footer><p>Built with Portfoli AI · <a href="mailto:{{EMAIL}}">{{EMAIL}}</a></p></footer>
<script>
const cards=document.querySelectorAll('.card,.proj-row,.exp-card');
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='translateY(0)'}}),{threshold:.1});
cards.forEach(c=>{c.style.opacity='0';c.style.transform='translateY(16px)';c.style.transition='opacity .6s,transform .6s';io.observe(c)});
<\/script>
</body></html>`
      }
    ]
  },
  {
    id: 'editorial-dark-1',
    category: 'Employee',
    variation: 'Editorial Dark',
    hasPhoto: false,
    files: [
      {
        path: 'index.html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{SEO_TITLE}}</title><meta name="description" content="{{SEO_DESC}}">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet">
<script type="application/ld+json">{{JSON_LD}}<\/script>
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{--ink:#090909;--paper:#f6f3ee;--red:#c0392b;--dim:#888;--serif:'Instrument Serif',Georgia,serif;--sans:'Instrument Sans',system-ui,sans-serif}
html{scroll-behavior:smooth}
body{background:var(--paper);color:var(--ink);font-family:var(--sans);overflow-x:hidden}
a{color:inherit;text-decoration:none}
nav{position:sticky;top:0;z-index:100;background:var(--paper);border-bottom:2px solid var(--ink);padding:20px 80px;display:flex;align-items:baseline;justify-content:space-between}
.nav-name{font-family:var(--serif);font-style:italic;font-size:24px;letter-spacing:-.01em}
.nav-links{display:flex;gap:32px}
.nav-links a{font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:var(--dim);transition:color .2s}
.nav-links a:hover{color:var(--ink)}
.hero{padding:80px 80px 60px;border-bottom:1px solid #ddd;display:grid;grid-template-columns:2fr 1fr;gap:60px;align-items:end}
.hero-eyebrow{font-size:11px;letter-spacing:.25em;text-transform:uppercase;color:var(--dim);margin-bottom:20px}
h1{font-family:var(--serif);font-size:clamp(56px,7vw,100px);line-height:.9;letter-spacing:-.03em;margin-bottom:32px}
h1 em{color:var(--red);font-style:italic}
.hero-bio{font-size:16px;line-height:1.7;color:#444;max-width:380px}
.hero-aside{text-align:right}
.hero-contact a{display:block;font-size:13px;color:var(--dim);margin-bottom:10px;letter-spacing:.05em;transition:color .2s}
.hero-contact a:hover{color:var(--ink)}
.hero-cta{display:inline-block;margin-top:20px;padding:14px 32px;background:var(--ink);color:var(--paper);font-size:11px;letter-spacing:.15em;text-transform:uppercase;transition:background .2s}
.hero-cta:hover{background:var(--red)}
.skills-row{padding:32px 80px;border-bottom:1px solid #ddd;display:flex;flex-wrap:wrap;gap:16px;align-items:center}
.skills-row span.label{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--dim);margin-right:8px}
.s-pill{padding:7px 18px;border:1px solid #ccc;font-size:12px;color:#555;border-radius:2px;transition:all .2s}
.s-pill:hover{border-color:var(--ink);color:var(--ink)}
.content-grid{display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #ddd}
.grid-col{padding:60px 80px}
.grid-col:first-child{border-right:1px solid #ddd}
.section-label{font-size:10px;letter-spacing:.25em;text-transform:uppercase;color:var(--dim);margin-bottom:40px;display:flex;align-items:center;gap:12px}
.section-label::before{content:'';width:20px;height:1px;background:currentColor}
.exp-item-e{padding:28px 0;border-bottom:1px solid #eee}
.exp-item-e:last-child{border-bottom:none}
.exp-co{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--red);margin-bottom:6px}
.exp-role-e{font-family:var(--serif);font-size:22px;font-style:italic;margin-bottom:4px}
.exp-dur-e{font-size:11px;color:var(--dim);margin-bottom:10px}
.exp-desc-e{font-size:13px;color:#555;line-height:1.65}
.proj-item-e{padding:28px 0;border-bottom:1px solid #eee;display:flex;flex-direction:column;gap:8px}
.proj-item-e:last-child{border-bottom:none}
.proj-name-e{font-family:var(--serif);font-size:26px;font-style:italic;letter-spacing:-.01em}
.proj-stack{display:flex;flex-wrap:wrap;gap:6px}
.proj-stack span{font-size:10px;padding:3px 10px;border:1px solid #ddd;color:var(--dim);border-radius:2px}
.proj-desc-e{font-size:12px;color:#666;line-height:1.6}
footer{padding:40px 80px;display:flex;justify-content:space-between;align-items:center}
.footer-serif{font-family:var(--serif);font-size:36px;font-style:italic;color:var(--dim)}
footer p{font-size:11px;color:var(--dim);letter-spacing:.1em;text-transform:uppercase}
@media(max-width:900px){nav,footer{padding:18px 24px}.hero{grid-template-columns:1fr;padding:40px 24px;gap:32px}.hero-aside{text-align:left}.skills-row,.grid-col{padding:32px 24px}.content-grid{grid-template-columns:1fr}.grid-col:first-child{border-right:none;border-bottom:1px solid #ddd}}
</style>
</head>
<body>
<nav>
  <span class="nav-name">{{NAME}}</span>
  <div class="nav-links"><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="mailto:{{EMAIL}}">Hire</a></div>
</nav>
<div class="hero">
  <div>
    <p class="hero-eyebrow">{{TITLE}}</p>
    <h1>{{NAME}}<br><em>builds</em><br>things.</h1>
    <p class="hero-bio">{{BIO}}</p>
  </div>
  <div class="hero-aside">
    <div class="hero-contact">
      <a href="mailto:{{EMAIL}}">{{EMAIL}}</a>
      <a href="{{LINKEDIN}}" target="_blank">LinkedIn</a>
      <a href="{{GITHUB}}" target="_blank">GitHub</a>
    </div>
    <a href="mailto:{{EMAIL}}" class="hero-cta">Get in Touch</a>
  </div>
</div>
<div class="skills-row">
  <span class="label">Stack</span>
  {{#SKILLS}}<span class="s-pill">{{SKILL}}</span>{{/SKILLS}}
</div>
<div class="content-grid">
  <div class="grid-col" id="experience">
    <div class="section-label">Experience</div>
    {{#EXPERIENCES}}<div class="exp-item-e">
      <div class="exp-co">{{EXP_COMPANY}}</div>
      <div class="exp-role-e">{{EXP_ROLE}}</div>
      <div class="exp-dur-e">{{EXP_DURATION}}</div>
      <div class="exp-desc-e">{{EXP_DESC}}</div>
    </div>{{/EXPERIENCES}}
  </div>
  <div class="grid-col" id="projects">
    <div class="section-label">Projects</div>
    {{#PROJECTS}}<div class="proj-item-e">
      <div class="proj-name-e">{{PROJ_NAME}}</div>
      <div class="proj-stack"><span>{{PROJ_TAGS}}</span></div>
      <div class="proj-desc-e">{{PROJ_DESC}}</div>
    </div>{{/PROJECTS}}
  </div>
</div>
<footer>
  <div class="footer-serif">{{NAME}}</div>
  <p>Built with Portfoli AI</p>
</footer>
<script>
const items=document.querySelectorAll('.exp-item-e,.proj-item-e,.s-pill');
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='none'}}),{threshold:.05});
items.forEach(i=>{i.style.opacity='0';i.style.transform='translateX(-8px)';i.style.transition='opacity .5s,transform .5s';io.observe(i)});
<\/script>
</body></html>`
      }
    ]
  }
];
