---
title: 'Global 10-minute meteorological benchmark and spherical generative downscaling for renewable energy'
authors: [zhang-yongan, zhiling-guo, Yuntian Chen, Zhenzhong Zeng, Yizheng Li, deng-ruizhe, Jinyue Yan]
author_notes: ['', 'Corresponding author', 'Corresponding author', '', '', '', 'Corresponding author']
date: '2026-12-01'
publication_types: ['article-journal']
publication: {name: 'Scientific Data (Under Review)'}
featured: true
summary: Harmonizes 93.24 million valid native 1–10 minute observations into 20.86 million 10-minute station slots across 477 global stations, and introduces SphereClimate-10, a pole-free spherical generative downscaling engine achieving the lowest mean error among 9 models on 58,320 held-out ERA5 cells while guaranteeing zero nocturnal solar leakage.
summary_zh: 首次将覆盖全球 477 个台站、7 大国际观测网的 9,324 万条原始 1–10 分钟有效观测整编为 2,086 万条标准 10 分钟实测基准，并提出无极点球面物理引导生成模型 SphereClimate-10，在 58,320 个留出 ERA5 格点取得 9 模型最低平均误差，同时保证夜间太阳辐射严格零泄漏。
tags: [Sub-hourly meteorology, Renewable energy, Spherical GNN, Generative downscaling, Open benchmark]
tags_zh:
  - 亚小时气象
  - 可再生能源
  - 球面图神经网络
  - 生成式降尺度
  - 开源基准数据集
links:
  - type: site
    label: Interactive Website & Global Error Map
    url: https://yonganzhang.github.io/SphereClimate-10/#global-map
  - type: code
    label: Code & Capsule Source on GitHub
    url: https://github.com/YonganZhang/SphereClimate-10
  - type: video
    label: 1080p Explainer Video (EN / Bilingual Subtitles)
    url: https://github.com/YonganZhang/SphereClimate-10/releases/download/v1.0.0/sphereclimate10-logic-1080p.mp4
image:
  caption: 'Overview of GlobalMet-10-Obs, the SphereClimate-10 spherical generative downscaling engine, and GlobalMet-10-Rec.'
  caption_zh: GlobalMet-10-Obs 全球台站基准、SphereClimate-10 球面物理生成降尺度引擎与 GlobalMet-10-Rec 全球重建总览。
---

<style>
.sc10-wrap{--sc10-bg:#ffffff;--sc10-surface:#f8fafc;--sc10-hero-end:#f0f9ff;--sc10-border:#e2e8f0;--sc10-border-strong:#cbd5e1;--sc10-ink:#0f172a;--sc10-lead:#1e293b;--sc10-muted:#475569;--sc10-accent:#0369a1;--sc10-accent-bg:#e0f2fe;--sc10-teal:#0f766e;--sc10-teal-bg:#ccfbf1;--sc10-btn-bg:#0f172a;--sc10-btn-fg:#ffffff;--sc10-radius:16px;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter","Segoe UI",Roboto,sans-serif;color:var(--sc10-ink);line-height:1.65;margin-top:1.25rem}
.dark .sc10-wrap{--sc10-bg:#0f172a;--sc10-surface:#1e293b;--sc10-hero-end:#0c2d48;--sc10-border:#334155;--sc10-border-strong:#475569;--sc10-ink:#f8fafc;--sc10-lead:#e2e8f0;--sc10-muted:#94a3b8;--sc10-accent:#38bdf8;--sc10-accent-bg:#0c4a6e;--sc10-teal:#2dd4bf;--sc10-teal-bg:#134e4a;--sc10-btn-bg:#38bdf8;--sc10-btn-fg:#0f172a}
@keyframes sc10FadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes sc10Pulse{0%,100%{box-shadow:0 0 0 0 rgba(15,118,110,.45)}50%{box-shadow:0 0 0 6px rgba(15,118,110,0)}}
@keyframes sc10Dash{to{stroke-dashoffset:-28}}
@keyframes sc10Shimmer{0%{background-position:0% 50%}100%{background-position:200% 50%}}
.sc10-hero{position:relative;background:linear-gradient(135deg,var(--sc10-bg) 0%,var(--sc10-surface) 58%,var(--sc10-hero-end) 100%);border:1px solid var(--sc10-border);border-radius:var(--sc10-radius);padding:1.65rem 1.7rem 1.45rem;box-shadow:0 8px 28px rgba(15,23,42,.04);overflow:hidden;animation:sc10FadeUp .5s ease-out both}
.sc10-hero::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#0284c7,#0d9488,#f59e0b,#0284c7);background-size:200% 100%;animation:sc10Shimmer 8s linear infinite}
.sc10-badge{display:inline-flex;align-items:center;gap:.5rem;padding:.28rem .8rem;border-radius:999px;background:var(--sc10-bg);border:1px solid var(--sc10-border-strong);font-size:.78rem;font-weight:600;letter-spacing:.01em;color:var(--sc10-ink);margin-bottom:.85rem}
.sc10-dot{width:8px;height:8px;border-radius:50%;background:var(--sc10-teal);animation:sc10Pulse 2.4s infinite}
.sc10-wrap .sc10-lead{font-size:1.02rem;color:var(--sc10-lead) !important;margin:0 0 1.2rem !important;font-weight:450}
.sc10-lead strong{color:var(--sc10-ink);font-weight:700}
.sc10-cta-row{display:flex;flex-wrap:wrap;gap:.65rem;align-items:center}
.sc10-btn{display:inline-flex;align-items:center;gap:.4rem;padding:.5rem 1.05rem;border-radius:999px;font-size:.84rem;font-weight:600;text-decoration:none !important;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease,background .2s ease}
.sc10-btn-primary{background:var(--sc10-btn-bg);color:var(--sc10-btn-fg) !important;box-shadow:0 4px 12px rgba(15,23,42,.15)}
.sc10-btn-primary:hover{background:#0284c7;color:#ffffff !important;transform:translateY(-2px);box-shadow:0 8px 20px rgba(2,132,199,.25)}
.sc10-btn-ghost{background:var(--sc10-bg);color:var(--sc10-ink) !important;border:1px solid var(--sc10-border-strong)}
.sc10-btn-ghost:hover{border-color:var(--sc10-accent);color:var(--sc10-accent) !important;transform:translateY(-2px)}
.sc10-doi-pill{display:inline-flex;align-items:center;padding:.46rem .9rem;border-radius:999px;font-size:.78rem;font-weight:600;background:var(--sc10-surface);color:var(--sc10-muted);border:1px dashed var(--sc10-border-strong)}
.sc10-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:.85rem;margin:1.35rem 0 2rem}
.sc10-kpi{background:var(--sc10-bg);border:1px solid var(--sc10-border);border-radius:14px;padding:1rem 1.1rem;transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease;animation:sc10FadeUp .55s ease-out both}
.sc10-kpi:hover{transform:translateY(-2px);border-color:var(--sc10-accent);box-shadow:0 10px 24px rgba(15,23,42,.06)}
.sc10-kpi-val{font-size:1.5rem;font-weight:800;letter-spacing:-.02em;color:var(--sc10-accent);line-height:1.2}
.sc10-kpi-label{font-size:.82rem;font-weight:700;color:var(--sc10-ink);margin-top:.22rem}
.sc10-kpi-sub{font-size:.74rem;color:var(--sc10-muted);margin-top:.12rem}
h2.sc10-section-title{display:flex;align-items:center;gap:.6rem;font-size:1.14rem !important;font-weight:750 !important;letter-spacing:-.01em;color:var(--sc10-ink) !important;margin:2rem 0 .9rem !important;padding-bottom:.48rem;border-bottom:1px solid var(--sc10-border)}
.sc10-section-num{font-size:.72rem;font-weight:700;color:var(--sc10-accent);background:var(--sc10-accent-bg);padding:.16rem .48rem;border-radius:6px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
.sc10-video-shell{background:var(--sc10-bg);border:1px solid var(--sc10-border);border-radius:var(--sc10-radius);padding:.75rem;box-shadow:0 10px 28px rgba(15,23,42,.05)}
.sc10-video-shell video{width:100%;border-radius:10px;display:block;background:#0f172a;aspect-ratio:16/9}
.sc10-video-meta{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.5rem;padding:.65rem .35rem .15rem;font-size:.82rem;color:var(--sc10-muted)}
.sc10-link{color:var(--sc10-accent) !important;font-weight:600;text-decoration:none}
.sc10-link:hover{text-decoration:underline}
.sc10-flow-card{background:#ffffff;border:1px solid var(--sc10-border);border-radius:var(--sc10-radius);padding:1rem;margin-bottom:1rem;overflow-x:auto;-webkit-overflow-scrolling:touch}
.sc10-flow-card svg{display:block;width:100%;min-width:640px;height:auto}
.sc10-flow-path{stroke-dasharray:7 7;animation:sc10Dash 1.6s linear infinite}
.sc10-pillars{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:.85rem}
.sc10-pillar{background:var(--sc10-surface);border:1px solid var(--sc10-border);border-radius:14px;padding:1rem 1.1rem;transition:transform .22s ease,background .22s ease,border-color .22s ease}
.sc10-pillar:hover{transform:translateY(-2px);background:var(--sc10-bg);border-color:var(--sc10-accent)}
.sc10-pillar-tag{display:inline-block;font-size:.72rem;font-weight:700;color:var(--sc10-teal);background:var(--sc10-teal-bg);padding:.14rem .5rem;border-radius:999px;margin-bottom:.45rem}
h3.sc10-pillar-title{margin:0 0 .32rem !important;font-size:.96rem !important;font-weight:700 !important;color:var(--sc10-ink) !important}
.sc10-wrap .sc10-pillar p{margin:0 !important;font-size:.84rem;color:var(--sc10-muted) !important}
.sc10-gallery{display:grid;grid-template-columns:1fr;gap:1.1rem}
.sc10-fig-card{background:var(--sc10-bg);border:1px solid var(--sc10-border);border-radius:var(--sc10-radius);overflow:hidden;transition:box-shadow .22s ease,border-color .22s ease}
.sc10-fig-card:hover{border-color:var(--sc10-border-strong);box-shadow:0 12px 28px rgba(15,23,42,.07)}
.sc10-fig-media{background:var(--sc10-surface);border-bottom:1px solid var(--sc10-border)}
.sc10-fig-media img{width:100%;height:auto;display:block;margin:0 !important}
.sc10-fig-body{padding:.95rem 1.15rem 1.05rem}
.sc10-fig-kicker{font-size:.73rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--sc10-accent);margin-bottom:.2rem}
h3.sc10-fig-title{font-size:.98rem !important;font-weight:700 !important;color:var(--sc10-ink) !important;margin:0 0 .25rem !important}
.sc10-wrap .sc10-fig-desc{font-size:.84rem;color:var(--sc10-muted) !important;margin:0 !important}
@media (prefers-reduced-motion:reduce){.sc10-hero,.sc10-hero::before,.sc10-dot,.sc10-kpi,.sc10-flow-path{animation:none !important}.sc10-btn,.sc10-kpi,.sc10-pillar,.sc10-fig-card{transition:none !important}}
</style>

<div class="sc10-wrap">
<div class="sc10-hero">
<div class="sc10-badge"><span class="sc10-dot"></span>Manuscript Under Review at Scientific Data · Open-Science Release</div>
<p class="sc10-lead">On the global station benchmark, deterministic baselines underestimate 99th-percentile 10-minute irradiance ramps by <strong>over 71.9%</strong>. <strong>SphereClimate-10</strong> harmonizes <strong>93.24M valid 1–10 minute observations</strong> into <strong>20.86M standardized 10-minute station slots</strong> across 477 sites and pairs them with a pole-free spherical generative engine that guarantees <strong>strictly zero nocturnal solar leakage</strong>.</p>
<div class="sc10-cta-row">
<a class="sc10-btn sc10-btn-primary" href="https://yonganzhang.github.io/SphereClimate-10/#global-map" target="_blank" rel="noopener noreferrer">Explore 58,320-Cell Global Error Map &rarr;</a>
<a class="sc10-btn sc10-btn-ghost" href="https://github.com/YonganZhang/SphereClimate-10" target="_blank" rel="noopener noreferrer">Code &amp; Capsule Source on GitHub</a>
<span class="sc10-doi-pill">Figshare DOI Reserved · 10.6084/m9.figshare.35232337 (Release Pending)</span>
</div>
</div>
<div class="sc10-kpi-grid">
<div class="sc10-kpi"><div class="sc10-kpi-val">93.24M</div><div class="sc10-kpi-label">Valid 1–10 Min Records</div><div class="sc10-kpi-sub">20.86M 10-Min Slots · 477 Stations</div></div>
<div class="sc10-kpi"><div class="sc10-kpi-val">#1 / 9</div><div class="sc10-kpi-label">Lowest Mean NMAE</div><div class="sc10-kpi-sub">0.02050 · 58,320 Held-Out ERA5 Cells</div></div>
<div class="sc10-kpi"><div class="sc10-kpi-val">0.00 W/m²</div><div class="sc10-kpi-label">Nocturnal Solar Leakage</div><div class="sc10-kpi-sub">Analytical Clear-Sky Bridge</div></div>
<div class="sc10-kpi"><div class="sc10-kpi-val">-25.8%</div><div class="sc10-kpi-label">Global Mean NMAE Cut</div><div class="sc10-kpi-sub">vs. Linear (-34.4% Tibetan Plateau)</div></div>
</div>
<h2 id="sc10-video-heading" class="sc10-section-title"><span class="sc10-section-num">01</span>Research-Logic Explainer Video (1080p · EN Voice · Burned-in EN/ZH Subtitles)</h2>
<div class="sc10-video-shell">
<video controls playsinline preload="metadata" aria-labelledby="sc10-video-heading" poster="https://chokurei.github.io/eies-lab-site/publications/2026-sphereclimate10-global-10min/featured.png">
<source src="https://github.com/YonganZhang/SphereClimate-10/releases/download/v1.0.0/sphereclimate10-logic-1080p.mp4" type="video/mp4">
Your browser does not support embedded MP4 playback. <a class="sc10-link" href="https://github.com/YonganZhang/SphereClimate-10/releases/download/v1.0.0/sphereclimate10-logic-1080p.mp4" target="_blank" rel="noopener noreferrer">Watch / Download 1080p MP4</a>.
</video>
<div class="sc10-video-meta">
<span>6:21 visual walkthrough of the 10-minute meteorological gap, spherical generative physics, and renewable grid impact.</span>
<a class="sc10-link" href="https://github.com/YonganZhang/SphereClimate-10/releases/download/v1.0.0/sphereclimate10-logic-1080p.mp4" target="_blank" rel="noopener noreferrer">Direct 1080p MP4 &darr;</a>
</div>
</div>
<h2 class="sc10-section-title"><span class="sc10-section-num">02</span>Three-Stage Architecture &amp; Core Breakthroughs</h2>
<div class="sc10-flow-card">
<svg viewBox="0 0 880 124" role="img" aria-label="SphereClimate-10 pipeline from hourly inputs to 10-minute global reconstruction">
<title>SphereClimate-10 Spherical Generative Downscaling Pipeline</title>
<defs><linearGradient id="sc10GradA" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#f0fdfa"/></linearGradient></defs>
<rect x="8" y="22" width="175" height="80" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="95" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Hourly Inputs</text>
<text x="95" y="76" text-anchor="middle" font-size="11" fill="#475569">ERA5 / NOAA GFS (1h)</text>
<line x1="183" y1="62" x2="232" y2="62" stroke="#0284c7" stroke-width="2.2" class="sc10-flow-path"/>
<polygon points="232,57 242,62 232,67" fill="#0284c7"/>
<rect x="244" y="16" width="200" height="92" rx="12" fill="url(#sc10GradA)" stroke="#0284c7" stroke-width="1.6"/>
<text x="344" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Icosahedral Graph</text>
<text x="344" y="68" text-anchor="middle" font-size="11" fill="#0369a1">+ Bi-FiLM Climate-Terrain</text>
<text x="344" y="88" text-anchor="middle" font-size="10.5" fill="#475569">Pole-Free Spherical Geometry</text>
<line x1="444" y1="62" x2="493" y2="62" stroke="#0d9488" stroke-width="2.2" class="sc10-flow-path"/>
<polygon points="493,57 503,62 493,67" fill="#0d9488"/>
<rect x="505" y="16" width="175" height="92" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
<text x="592" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Clear-Sky Bridge</text>
<text x="592" y="68" text-anchor="middle" font-size="11" fill="#b45309">+ 2-Step Heun Flow</text>
<text x="592" y="88" text-anchor="middle" font-size="10.5" fill="#475569">0.00 W/m² Night Leakage</text>
<line x1="680" y1="62" x2="725" y2="62" stroke="#0f172a" stroke-width="2.2" class="sc10-flow-path"/>
<polygon points="725,57 735,62 725,67" fill="#0f172a"/>
<rect x="737" y="22" width="135" height="80" rx="12" fill="#0f172a"/>
<text x="804" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">GlobalMet-10</text>
<text x="804" y="76" text-anchor="middle" font-size="11" fill="#bae6fd">10-Min · 1° × 1°</text>
</svg>
</div>
<div class="sc10-pillars">
<div class="sc10-pillar"><span class="sc10-pillar-tag">Benchmark</span><h3 class="sc10-pillar-title">GlobalMet-10-Obs</h3><p>477 stations across 7 global ground &amp; marine networks in CF-1.8 with 5-bit non-destructive QC and WRMC-compliant BSRN DOI retrieval.</p></div>
<div class="sc10-pillar"><span class="sc10-pillar-tag">Physics-Guided AI</span><h3 class="sc10-pillar-title">SphereClimate-10</h3><p>Couples icosahedral spherical message passing, frozen climate-topographic conditioning, and a calibrated clear-sky Brownian bridge.</p></div>
<div class="sc10-pillar"><span class="sc10-pillar-tag">Grid Impact</span><h3 class="sc10-pillar-title">GlobalMet-10-Rec</h3><p>96-hour operational 10-minute global reconstruction from public NOAA GFS forecasts, mapping terrestrial PV and wind power ramping proxies.</p></div>
</div>
<h2 class="sc10-section-title"><span class="sc10-section-num">03</span>Visual Evidence &amp; Interactive Arena</h2>
<div class="sc10-gallery">
<div class="sc10-fig-card">
<div class="sc10-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-sphereclimate10-global-10min/fig2_global_error.png" width="2000" height="1607" alt="Global Spatial Generalization across 58,320 held-out ERA5 grid cells" loading="lazy"></div>
<div class="sc10-fig-body"><div class="sc10-fig-kicker">Figure 2 · ERA5 2 h &rarr; 1 h Spatial Generalization</div><h3 class="sc10-fig-title">Lowest Mean Error Among 9 Models Across 58,320 Held-Out Cells</h3><p class="sc10-fig-desc">Achieves 0.02050 five-variable macro-NMAE globally, cutting mean error by 25.8% relative to linear interpolation (0.02764) and by 34.4% across the Tibetan Plateau.</p></div>
</div>
<div class="sc10-fig-card">
<div class="sc10-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-sphereclimate10-global-10min/fig4_pv_wind.png" width="2000" height="1990" alt="Global 10-Minute Solar PV and Wind Power Ramping Geography from 96-hour GFS reconstruction" loading="lazy"></div>
<div class="sc10-fig-body"><div class="sc10-fig-kicker">Figure 4 · 96-Hour Operational GFS Reconstruction</div><h3 class="sc10-fig-title">Global 10-Minute Solar PV &amp; Wind Power Ramping Proxies</h3><p class="sc10-fig-desc">Demonstrates how sub-hourly meteorological volatility translates into land-masked solar photovoltaic and onshore/offshore wind power ramping proxies worldwide.</p></div>
</div>
<div class="sc10-fig-card">
<div class="sc10-fig-media"><a href="https://yonganzhang.github.io/SphereClimate-10/#global-map" target="_blank" rel="noopener noreferrer" aria-label="Open interactive 58,320-cell global error map in a new tab"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-sphereclimate10-global-10min/global_arena_preview.png" width="2880" height="1840" alt="Interactive 58,320-Cell Global Error Arena Preview" loading="lazy"></a></div>
<div class="sc10-fig-body"><div class="sc10-fig-kicker">Live Web Companion · Click to Explore</div><h3 class="sc10-fig-title">Interactive 58,320-Cell Global Error Arena &amp; Clear-Sky Sandbox</h3><p class="sc10-fig-desc">Select any held-out 1° × 1° cell on Earth to compare nine models, or test the analytical clear-sky bridge in real time on our <a class="sc10-link" href="https://yonganzhang.github.io/SphereClimate-10/#global-map" target="_blank" rel="noopener noreferrer">Live Interactive Website &rarr;</a></p></div>
</div>
</div>
</div>
