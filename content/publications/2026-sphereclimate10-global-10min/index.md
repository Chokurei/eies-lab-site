---
title: 'Global 10-minute meteorological benchmark and spherical generative downscaling for renewable energy'
authors: [zhang-yongan, zhiling-guo, Yuntian Chen, Zhenzhong Zeng, Yizheng Li, deng-ruizhe, Jinyue Yan]
author_notes: ['', 'Corresponding author', 'Corresponding author', '', '', '', 'Corresponding author']
date: '2026-12-01'
publication_types: ['article-journal']
publication: {name: 'Scientific Data (Under Review)'}
featured: true
member_only: true
summary: Unites the first global 10-minute meteorological station benchmark with a pole-free spherical generative engine that recovers rapid solar and wind dynamics worldwide while strictly obeying clear-sky physics.
summary_zh: 首次构建全球 10 分钟实测气象基准，并提出无极点球面物理引导生成引擎 SphereClimate-10，在严格遵循昼夜晴空物理规律的前提下，将逐小时气象精准还原为面向新能源电网的全球 10 分钟高频动态。
tags: [Sub-hourly meteorology, Renewable energy, Spherical GNN, Generative downscaling, Open benchmark]
tags_zh:
  - 亚小时气象
  - 可再生能源
  - 球面图神经网络
  - 生成式降尺度
  - 开源基准数据集
links:
  - type: site
    label: Interactive Website & Global Map
    url: https://yonganzhang.github.io/SphereClimate-10/#global-map
  - type: code
    label: GitHub Repository
    url: https://github.com/YonganZhang/SphereClimate-10
  - type: video
    label: 1080p Explainer Video
    url: https://github.com/YonganZhang/SphereClimate-10/releases/download/v1.0.0/sphereclimate10-logic.mp4
image:
  caption: 'Overview of GlobalMet-10-Obs, the SphereClimate-10 spherical generative engine, and GlobalMet-10-Rec.'
  caption_zh: GlobalMet-10-Obs 全球台站基准、SphereClimate-10 球面物理生成引擎与 GlobalMet-10-Rec 全球重建总览。
body_zh: |
  **逐小时气象掩盖了极端爬坡，我们将全球视角推进至 10 分钟尺度。**
  SphereClimate-10 首次整编覆盖全球 477 个地面与海洋台站、7 大国际观测网的原生 10 分钟气象实测基准（GlobalMet-10-Obs），并提出无极点二十面体球面物理引导生成引擎（SphereClimate-10），将逐小时气象预报精准还原为面向新能源电网的全球 10 分钟高频动态（GlobalMet-10-Rec），在严格遵循昼夜晴空物理规律的前提下保证夜间太阳辐射零泄漏。

  - **独立交互式官网与全球误差地图**：[yonganzhang.github.io/SphereClimate-10](https://yonganzhang.github.io/SphereClimate-10/#global-map)
  - **开源代码与可复现计算胶囊**：[github.com/YonganZhang/SphereClimate-10](https://github.com/YonganZhang/SphereClimate-10)
  - **1080p 科研逻辑解说视频（英音双语字幕）**：[观看 / 下载 MP4](https://github.com/YonganZhang/SphereClimate-10/releases/download/v1.0.0/sphereclimate10-logic.mp4)
---

<style>
.mp-detail-figure{display:none !important}
.sc10-wrap{--sc10-bg:#ffffff;--sc10-surface:#f8fafc;--sc10-hero-end:#f0f9ff;--sc10-border:#e2e8f0;--sc10-border-strong:#cbd5e1;--sc10-ink:#0f172a;--sc10-lead:#334155;--sc10-muted:#64748b;--sc10-accent:#0284c7;--sc10-accent-bg:#e0f2fe;--sc10-teal:#0d9488;--sc10-teal-bg:#ccfbf1;--sc10-btn-bg:#0f172a;--sc10-btn-fg:#ffffff;--sc10-radius:18px;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter","Segoe UI",Roboto,sans-serif;color:var(--sc10-ink);line-height:1.65;margin-top:1.5rem}
.dark .sc10-wrap{--sc10-bg:#0f172a;--sc10-surface:#1e293b;--sc10-hero-end:#0c2d48;--sc10-border:#334155;--sc10-border-strong:#475569;--sc10-ink:#f8fafc;--sc10-lead:#cbd5e1;--sc10-muted:#94a3b8;--sc10-accent:#38bdf8;--sc10-accent-bg:#0c4a6e;--sc10-teal:#2dd4bf;--sc10-teal-bg:#134e4a;--sc10-btn-bg:#38bdf8;--sc10-btn-fg:#0f172a}
@keyframes sc10FadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes sc10Pulse{0%,100%{box-shadow:0 0 0 0 rgba(13,148,136,.4)}50%{box-shadow:0 0 0 6px rgba(13,148,136,0)}}
@keyframes sc10Dash{to{stroke-dashoffset:-28}}
@keyframes sc10Shimmer{0%{background-position:0% 50%}100%{background-position:200% 50%}}
.sc10-hero{position:relative;background:linear-gradient(145deg,var(--sc10-bg) 0%,var(--sc10-surface) 60%,var(--sc10-hero-end) 100%);border:1px solid var(--sc10-border);border-radius:var(--sc10-radius);padding:2.2rem 2rem 1.9rem;box-shadow:0 12px 36px rgba(15,23,42,.04);overflow:hidden;animation:sc10FadeUp .55s ease-out both}
.sc10-hero::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#0284c7,#0d9488,#f59e0b,#0284c7);background-size:200% 100%;animation:sc10Shimmer 7s linear infinite}
.sc10-badge{display:inline-flex;align-items:center;gap:.5rem;padding:.3rem .85rem;border-radius:999px;background:var(--sc10-bg);border:1px solid var(--sc10-border-strong);font-size:.76rem;font-weight:600;letter-spacing:.02em;color:var(--sc10-ink);margin-bottom:1.1rem}
.sc10-dot{width:7px;height:7px;border-radius:50%;background:var(--sc10-teal);animation:sc10Pulse 2.4s infinite}
.sc10-headline{font-size:1.55rem;font-weight:800;letter-spacing:-.025em;line-height:1.25;color:var(--sc10-ink);margin:0 0 .75rem}
.sc10-wrap .sc10-lead{font-size:1.02rem;color:var(--sc10-lead) !important;margin:0 0 1.45rem !important;max-width:64ch;font-weight:400}
.sc10-cta-row{display:flex;flex-wrap:wrap;gap:.7rem;align-items:center}
.sc10-btn{display:inline-flex;align-items:center;gap:.45rem;padding:.58rem 1.2rem;border-radius:999px;font-size:.86rem;font-weight:600;text-decoration:none !important;transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease,background .22s ease}
.sc10-btn-primary{background:var(--sc10-btn-bg);color:var(--sc10-btn-fg) !important;box-shadow:0 6px 16px rgba(15,23,42,.14)}
.sc10-btn-primary:hover{background:#0284c7;color:#ffffff !important;transform:translateY(-2px);box-shadow:0 10px 24px rgba(2,132,199,.25)}
.sc10-btn-ghost{background:var(--sc10-bg);color:var(--sc10-ink) !important;border:1px solid var(--sc10-border-strong)}
.sc10-btn-ghost:hover{border-color:var(--sc10-accent);color:var(--sc10-accent) !important;transform:translateY(-2px)}
.sc10-pillars{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:1rem;margin:1.5rem 0 2.4rem}
.sc10-pillar{background:var(--sc10-bg);border:1px solid var(--sc10-border);border-radius:16px;padding:1.25rem 1.3rem;transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;animation:sc10FadeUp .6s ease-out both}
.sc10-pillar:hover{transform:translateY(-3px);border-color:var(--sc10-accent);box-shadow:0 12px 28px rgba(15,23,42,.06)}
.sc10-pillar-tag{display:inline-block;font-size:.7rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--sc10-teal);background:var(--sc10-teal-bg);padding:.16rem .55rem;border-radius:999px;margin-bottom:.6rem}
h3.sc10-pillar-title{margin:0 0 .38rem !important;font-size:1.02rem !important;font-weight:750 !important;letter-spacing:-.01em;color:var(--sc10-ink) !important}
.sc10-wrap .sc10-pillar p{margin:0 !important;font-size:.86rem;color:var(--sc10-muted) !important;line-height:1.55}
h2.sc10-section-title{display:flex;align-items:center;gap:.65rem;font-size:1.18rem !important;font-weight:750 !important;letter-spacing:-.015em;color:var(--sc10-ink) !important;margin:2.4rem 0 1rem !important;padding-bottom:.5rem;border-bottom:1px solid var(--sc10-border)}
.sc10-section-num{font-size:.72rem;font-weight:700;color:var(--sc10-accent);background:var(--sc10-accent-bg);padding:.18rem .5rem;border-radius:6px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
.sc10-video-shell{background:var(--sc10-bg);border:1px solid var(--sc10-border);border-radius:var(--sc10-radius);padding:.8rem;box-shadow:0 12px 32px rgba(15,23,42,.05)}
.sc10-video-shell video{width:100%;border-radius:12px;display:block;background:#0f172a;aspect-ratio:16/9}
.sc10-video-meta{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.5rem;padding:.7rem .4rem .15rem;font-size:.83rem;color:var(--sc10-muted)}
.sc10-link{color:var(--sc10-accent) !important;font-weight:600;text-decoration:none}
.sc10-link:hover{text-decoration:underline}
.sc10-flow-card{background:#ffffff;border:1px solid var(--sc10-border);border-radius:var(--sc10-radius);padding:1.2rem;overflow-x:auto;-webkit-overflow-scrolling:touch;box-shadow:0 8px 24px rgba(15,23,42,.03)}
.sc10-flow-card svg{display:block;width:100%;min-width:640px;height:auto}
.sc10-flow-path{stroke-dasharray:7 7;animation:sc10Dash 1.5s linear infinite}
.sc10-gallery{display:grid;grid-template-columns:1fr;gap:1.35rem}
.sc10-fig-card{background:var(--sc10-bg);border:1px solid var(--sc10-border);border-radius:var(--sc10-radius);overflow:hidden;transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}
.sc10-fig-card:hover{transform:translateY(-2px);border-color:var(--sc10-border-strong);box-shadow:0 16px 36px rgba(15,23,42,.07)}
.sc10-fig-media{background:var(--sc10-surface);border-bottom:1px solid var(--sc10-border)}
.sc10-fig-media img{width:100%;height:auto;display:block;margin:0 !important}
.sc10-fig-body{padding:1.1rem 1.35rem 1.2rem}
.sc10-fig-kicker{font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--sc10-accent);margin-bottom:.25rem}
h3.sc10-fig-title{font-size:1.05rem !important;font-weight:750 !important;letter-spacing:-.01em;color:var(--sc10-ink) !important;margin:0 0 .3rem !important}
.sc10-wrap .sc10-fig-desc{font-size:.87rem;color:var(--sc10-muted) !important;margin:0 !important;line-height:1.55}
@media (prefers-reduced-motion:reduce){.sc10-hero,.sc10-hero::before,.sc10-dot,.sc10-pillar,.sc10-flow-path{animation:none !important}.sc10-btn,.sc10-pillar,.sc10-fig-card{transition:none !important}}
</style>

<div class="sc10-wrap">
<div class="sc10-hero">
<div class="sc10-badge"><span class="sc10-dot"></span>Scientific Data · Open-Science Showcase</div>
<div class="sc10-headline">Hourly weather hides the storm. We bring the globe into 10-minute focus.</div>
<p class="sc10-lead">SphereClimate-10 unites the first global 10-minute meteorological station benchmark with a pole-free spherical generative engine—recovering rapid solar and wind fluctuations anywhere on Earth while strictly obeying the physics of daylight.</p>
<div class="sc10-cta-row">
<a class="sc10-btn sc10-btn-primary" href="https://yonganzhang.github.io/SphereClimate-10/#global-map" target="_blank" rel="noopener noreferrer">Explore the Live Global Map &rarr;</a>
<a class="sc10-btn sc10-btn-ghost" href="https://github.com/YonganZhang/SphereClimate-10" target="_blank" rel="noopener noreferrer">GitHub &amp; Open Code</a>
</div>
</div>
<div class="sc10-pillars">
<div class="sc10-pillar"><span class="sc10-pillar-tag">Global Foundation</span><h3 class="sc10-pillar-title">GlobalMet-10-Obs</h3><p>Unifies 477 ground and marine stations across seven international networks into one clean, open 10-minute benchmark.</p></div>
<div class="sc10-pillar"><span class="sc10-pillar-tag">Core Innovation</span><h3 class="sc10-pillar-title">SphereClimate-10</h3><p>Couples icosahedral spherical geometry with an analytical clear-sky bridge—eliminating pole distortion and nocturnal solar hallucinations.</p></div>
<div class="sc10-pillar"><span class="sc10-pillar-tag">Grid Value</span><h3 class="sc10-pillar-title">GlobalMet-10-Rec</h3><p>Transforms coarse hourly forecasts into crisp 10-minute solar and wind dynamics, revealing renewable ramping hotspots worldwide.</p></div>
</div>
<h2 id="sc10-video-heading" class="sc10-section-title"><span class="sc10-section-num">01</span>Watch the Story</h2>
<div class="sc10-video-shell">
<video controls playsinline preload="metadata" aria-labelledby="sc10-video-heading" poster="https://chokurei.github.io/eies-lab-site/publications/2026-sphereclimate10-global-10min/featured.png">
<source src="https://github.com/YonganZhang/SphereClimate-10/releases/download/v1.0.0/sphereclimate10-logic.mp4" type="video/mp4">
Your browser does not support embedded MP4 playback. <a class="sc10-link" href="https://github.com/YonganZhang/SphereClimate-10/releases/download/v1.0.0/sphereclimate10-logic.mp4" target="_blank" rel="noopener noreferrer">Watch 1080p MP4</a>.
</video>
<div class="sc10-video-meta">
<span>1080p research-logic walkthrough · English voiceover with bilingual subtitles.</span>
<a class="sc10-link" href="https://github.com/YonganZhang/SphereClimate-10/releases/download/v1.0.0/sphereclimate10-logic.mp4" target="_blank" rel="noopener noreferrer">Download MP4 &darr;</a>
</div>
</div>
<h2 class="sc10-section-title"><span class="sc10-section-num">02</span>How It Works</h2>
<div class="sc10-flow-card">
<svg viewBox="0 0 880 124" role="img" aria-label="SphereClimate-10 workflow from hourly forecasts to 10-minute global fields">
<title>SphereClimate-10 Spherical Generative Workflow</title>
<defs><linearGradient id="sc10GradA" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#f0fdfa"/></linearGradient></defs>
<rect x="8" y="22" width="175" height="80" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="95" y="55" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Hourly Forecasts</text>
<text x="95" y="77" text-anchor="middle" font-size="11" fill="#64748b">Coarse Global Weather</text>
<line x1="183" y1="62" x2="232" y2="62" stroke="#0284c7" stroke-width="2.2" class="sc10-flow-path"/>
<polygon points="232,57 242,62 232,67" fill="#0284c7"/>
<rect x="244" y="16" width="200" height="92" rx="14" fill="url(#sc10GradA)" stroke="#0284c7" stroke-width="1.6"/>
<text x="344" y="49" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Spherical Graph AI</text>
<text x="344" y="70" text-anchor="middle" font-size="11" fill="#0369a1">Pole-Free Icosahedral Mesh</text>
<text x="344" y="89" text-anchor="middle" font-size="10.5" fill="#475569">Climate &amp; Terrain Conditioning</text>
<line x1="444" y1="62" x2="493" y2="62" stroke="#0d9488" stroke-width="2.2" class="sc10-flow-path"/>
<polygon points="493,57 503,62 493,67" fill="#0d9488"/>
<rect x="505" y="16" width="175" height="92" rx="14" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
<text x="592" y="49" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Clear-Sky Physics</text>
<text x="592" y="70" text-anchor="middle" font-size="11" fill="#b45309">Analytical Brownian Bridge</text>
<text x="592" y="89" text-anchor="middle" font-size="10.5" fill="#475569">Zero Nighttime Leakage</text>
<line x1="680" y1="62" x2="725" y2="62" stroke="#0f172a" stroke-width="2.2" class="sc10-flow-path"/>
<polygon points="725,57 735,62 725,67" fill="#0f172a"/>
<rect x="737" y="22" width="135" height="80" rx="14" fill="#0f172a"/>
<text x="804" y="55" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">GlobalMet-10</text>
<text x="804" y="77" text-anchor="middle" font-size="11" fill="#bae6fd">10-Min Global Fields</text>
</svg>
</div>
<h2 class="sc10-section-title"><span class="sc10-section-num">03</span>Visual Showcase</h2>
<div class="sc10-gallery">
<div class="sc10-fig-card">
<div class="sc10-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-sphereclimate10-global-10min/fig2_global_error.png" width="2000" height="1607" alt="Global Spatial Generalization" loading="lazy"></div>
<div class="sc10-fig-body"><div class="sc10-fig-kicker">Global Generalization</div><h3 class="sc10-fig-title">Leading Performance Across Complex Terrains Worldwide</h3><p class="sc10-fig-desc">Outperforms eight mainstream interpolation and deep-learning baselines globally, with the strongest gains over high-altitude plateaus and coastal regions.</p></div>
</div>
<div class="sc10-fig-card">
<div class="sc10-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-sphereclimate10-global-10min/fig4_pv_wind.png" width="2000" height="1990" alt="Global 10-Minute Solar PV and Wind Power Ramping" loading="lazy"></div>
<div class="sc10-fig-body"><div class="sc10-fig-kicker">Renewable Energy Impact</div><h3 class="sc10-fig-title">Mapping Global 10-Minute Solar &amp; Wind Ramping Hotspots</h3><p class="sc10-fig-desc">Translates sub-hourly weather volatility directly into terrestrial solar PV and wind power swings for grid-resilience planning.</p></div>
</div>
<div class="sc10-fig-card">
<div class="sc10-fig-media"><a href="https://yonganzhang.github.io/SphereClimate-10/#global-map" target="_blank" rel="noopener noreferrer" aria-label="Open interactive global error map in a new tab"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-sphereclimate10-global-10min/global_arena_preview.png" width="2880" height="1840" alt="Interactive Global Error Map Preview" loading="lazy"></a></div>
<div class="sc10-fig-body"><div class="sc10-fig-kicker">Interactive Companion · Click to Launch</div><h3 class="sc10-fig-title">Explore the Live Global Error Arena &amp; Clear-Sky Sandbox</h3><p class="sc10-fig-desc">Click any point on Earth to compare models interactively and test our physics-guided bridge on the <a class="sc10-link" href="https://yonganzhang.github.io/SphereClimate-10/#global-map" target="_blank" rel="noopener noreferrer">Standalone Interactive Website &rarr;</a></p></div>
</div>
</div>
</div>
