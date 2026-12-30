---
title: 'Annual climate-zone migration places global terrestrial systems in multi-decadal transition'
authors: [zhang-yongan, zhiling-guo, Yuntian Chen, Jinyue Yan]
author_notes: ['', 'Corresponding author', 'Corresponding author', 'Corresponding author']
author_notes_zh:
  - ''
  - 通讯作者
  - 通讯作者
  - 通讯作者
date: '2026-12-30'
publication_types: ['article-journal']
publication: {name: 'Nature Climate Change (v4.1 Submission Package)'}
featured: true
member_only: true
summary: Introduces the physics-guided Geophysical Spherical–Orographic Neural Network (GPS-Net) on splice-free 0.25° NEX-GDDP-CMIP6 v2.0 projections paired with a matched 10-year moving window (1980–2100), revealing how cumulative turnover and transition-belt residence diverge across forests, staple breadbaskets, 6,997 cities and 176 countries.
summary_zh: 提出物理引导的地球物理球面地形神经网络（GPS-Net），基于无拼接 0.25° NEX-GDDP-CMIP6 v2.0 连续气候场并与 10 年滑动窗口双引擎并跑，逐年重建 1980–2100 年全球一公里柯本气候带迁移轨迹，揭示跃迁量与过渡带驻留期背离及森林、主粮、6,997 城与 176 国的分级适应格局。
tags: [Climate-zone transitions, Köppen–Geiger classification, Physics-conserving AI, Breadbasket resilience, Urban adaptation]
tags_zh:
  - 气候带跃迁
  - 柯本气候分类
  - 物理守恒人工智能
  - 全球主粮韧性
  - 城市气候适应
links:
  - type: site
    label: 3D Digital-Twin Köppen Earth
    url: https://st.yongan.site/share-bj/koppenshift/globe.html
  - type: project
    label: Interactive Research Portal (v4.1)
    url: https://st.yongan.site/share-bj/koppenshift/
  - type: video
    label: Research Explainer Film (1080p)
    url: https://st.yongan.site/share-bj/koppenshift/assets/video/koppenshift_explainer_1080p.mp4
  - type: code
    label: Reproducible v4.1 Capsule (SHA-256 Verified)
    url: https://st.yongan.site/share-bj/koppenshift/capsule/README_CAPSULE.md
image:
  caption: 'Annual 0.25°-to-1-km global Köppen–Geiger climate-zone migration and multi-decadal terrestrial transition dynamics (1980–2100).'
  caption_zh: 1980–2100 年全球 0.25° 至一公里逐年柯本气候带迁移与陆表多圈层过渡带驻留总览。
---

<style>
#member-paper .mp-article-content:has(.ks-wrap)+.mp-detail-figure{display:none}
.ks-wrap{--ks-bg:#ffffff;--ks-surface:#f8fafc;--ks-hero-end:#f0f9ff;--ks-border:#e2e8f0;--ks-border-strong:#cbd5e1;--ks-ink:#0f172a;--ks-lead:#334155;--ks-muted:#64748b;--ks-accent:#4C7A99;--ks-accent-bg:#e8f1f6;--ks-teal:#598C78;--ks-teal-bg:#e6f2ed;--ks-warm:#9e6b3b;--ks-warm-bg:#f8f0e5;--ks-rose:#C4646C;--ks-rose-bg:#fae9eb;--ks-btn-bg:#0f172a;--ks-btn-fg:#ffffff;--ks-radius:18px;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Plus Jakarta Sans","Inter","Segoe UI",Roboto,sans-serif;color:var(--ks-ink);line-height:1.65;margin-top:1.5rem}
.dark .ks-wrap{--ks-bg:#0f172a;--ks-surface:#1e293b;--ks-hero-end:#0c2d48;--ks-border:#334155;--ks-border-strong:#475569;--ks-ink:#f8fafc;--ks-lead:#cbd5e1;--ks-muted:#94a3b8;--ks-accent:#7fb3d5;--ks-accent-bg:#143045;--ks-teal:#6fb89d;--ks-teal-bg:#133b30;--ks-warm:#e5b37c;--ks-warm-bg:#3b2611;--ks-rose:#e28a91;--ks-rose-bg:#471a20;--ks-btn-bg:#7fb3d5;--ks-btn-fg:#0f172a}
.ks-hero{position:relative;background:linear-gradient(145deg,var(--ks-bg) 0%,var(--ks-surface) 60%,var(--ks-hero-end) 100%);border:1px solid var(--ks-border);border-radius:var(--ks-radius);padding:2.2rem 2rem 1.95rem;box-shadow:0 12px 36px rgba(15,23,42,.04);overflow:hidden}
.ks-hero::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#4C7A99,#598C78,#C4646C,#746296)}
.ks-badge{display:inline-flex;align-items:center;gap:.5rem;padding:.3rem .85rem;border-radius:999px;background:var(--ks-bg);border:1px solid var(--ks-border-strong);font-size:.76rem;font-weight:600;letter-spacing:.02em;color:var(--ks-ink);margin-bottom:1.1rem}
.ks-dot{width:7px;height:7px;border-radius:50%;background:var(--ks-teal)}
#member-paper .ks-headline,.ks-headline{font-size:1.58rem !important;font-weight:800 !important;letter-spacing:-.025em !important;line-height:1.24 !important;color:var(--ks-ink) !important;margin:0 0 .78rem !important}
#member-paper .ks-wrap p.ks-lead,.ks-wrap p.ks-lead{font-size:1.02rem !important;color:var(--ks-lead) !important;margin:0 0 1.45rem !important;max-width:65ch;font-weight:400;line-height:1.64}
.ks-cta-row{display:flex;flex-wrap:wrap;gap:.7rem;align-items:center}
#member-paper .ks-btn,.ks-btn{display:inline-flex;align-items:center;gap:.45rem;padding:.6rem 1.24rem;border-radius:999px;font-size:.86rem;font-weight:600;text-decoration:none !important;transition:transform .22s ease,box-shadow .22s ease}
#member-paper .ks-btn-primary,.ks-btn-primary{background:var(--ks-btn-bg) !important;color:var(--ks-btn-fg) !important;box-shadow:0 6px 16px rgba(15,23,42,.14)}
#member-paper .ks-btn-ghost,.ks-btn-ghost{background:var(--ks-bg) !important;color:var(--ks-ink) !important;border:1px solid var(--ks-border-strong)}
.ks-pillars{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:1rem;margin:1.5rem 0 2.4rem}
.ks-pillar{background:var(--ks-bg);border:1px solid var(--ks-border);border-radius:16px;padding:1.25rem 1.3rem}
.ks-pillar-tag{display:inline-block;font-size:.7rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--ks-accent);background:var(--ks-accent-bg);padding:.16rem .58rem;border-radius:999px;margin-bottom:.6rem}
.ks-pillar-tag.teal{color:var(--ks-teal);background:var(--ks-teal-bg)}
.ks-pillar-tag.rose{color:var(--ks-rose);background:var(--ks-rose-bg)}
#member-paper h3.ks-pillar-title,h3.ks-pillar-title{margin:0 0 .38rem !important;font-size:1.02rem !important;font-weight:750 !important;color:var(--ks-ink) !important}
#member-paper .ks-wrap .ks-pillar p,.ks-wrap .ks-pillar p{margin:0 !important;font-size:.86rem !important;color:var(--ks-muted) !important;line-height:1.56}
#member-paper h2.ks-section-title,h2.ks-section-title{display:flex;align-items:center;gap:.65rem;font-size:1.18rem !important;font-weight:750 !important;color:var(--ks-ink) !important;margin:2.4rem 0 1rem !important;padding-bottom:.5rem;border-bottom:1px solid var(--ks-border)}
.ks-section-num{font-size:.72rem;font-weight:700;color:var(--ks-accent);background:var(--ks-accent-bg);padding:.18rem .5rem;border-radius:6px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
.ks-gallery{display:grid;grid-template-columns:1fr;gap:1.35rem}
.ks-fig-card{background:var(--ks-bg);border:1px solid var(--ks-border);border-radius:var(--ks-radius);overflow:hidden}
.ks-fig-media{background:#ffffff;border-bottom:1px solid var(--ks-border)}
.ks-fig-media img{width:100%;height:auto;display:block;margin:0 !important}
.ks-fig-body{padding:1.1rem 1.35rem 1.22rem}
.ks-fig-kicker{font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--ks-accent);margin-bottom:.25rem}
#member-paper h3.ks-fig-title,h3.ks-fig-title{font-size:1.05rem !important;font-weight:750 !important;color:var(--ks-ink) !important;margin:0 0 .32rem !important}
#member-paper .ks-wrap p.ks-fig-desc,.ks-wrap p.ks-fig-desc{font-size:.87rem !important;color:var(--ks-muted) !important;margin:0 !important;line-height:1.58}
.ks-portal-cta{margin-top:1.75rem;background:linear-gradient(145deg,var(--ks-bg) 0%,var(--ks-surface) 100%);border:1px solid var(--ks-border);border-radius:var(--ks-radius);padding:1.65rem 1.8rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1.15rem}
.ks-portal-copy{max-width:44ch}
#member-paper h3.ks-portal-title,h3.ks-portal-title{font-size:1.08rem !important;font-weight:750 !important;color:var(--ks-ink) !important;margin:0 0 .3rem !important}
#member-paper .ks-wrap p.ks-portal-desc,.ks-wrap p.ks-portal-desc{font-size:.87rem !important;color:var(--ks-muted) !important;margin:0 !important;line-height:1.55}
</style>

<div class="ks-wrap">
<div class="ks-hero">
<div class="ks-badge"><span class="ks-dot"></span>KöppenShift v4.1 · Open-Science Showcase</div>
<h2 class="ks-headline">Static maps miss the crossing. Moving climate fronts hold land systems in multi-decadal transition.</h2>
<p class="ks-lead">Thirty-year climate atlases leave a two-decade blind window across 2021–2040, while cross-source splices inject 17.88% artificial boundary jumps. <strong>GPS-Net (0.25°)</strong>—paired across all 30 century sequences with a matched 10-year moving window on splice-free NASA NEX-GDDP-CMIP6 v2.0 projections—reconstructs annual 1-km Köppen–Geiger trajectories from 1980 to 2100 with exact parent–child conservation.</p>
<div class="ks-cta-row">
<a class="ks-btn ks-btn-primary" href="https://st.yongan.site/share-bj/koppenshift/globe.html" target="_blank" rel="noopener noreferrer">Launch 3D Digital-Twin Köppen Earth &rarr;</a>
<a class="ks-btn ks-btn-ghost" href="https://st.yongan.site/share-bj/koppenshift/" target="_blank" rel="noopener noreferrer">Interactive Research Portal (v4.1) &#8599;</a>
<a class="ks-btn ks-btn-ghost" href="https://st.yongan.site/share-bj/koppenshift/capsule/README_CAPSULE.md" target="_blank" rel="noopener noreferrer">v4.1 Verification Capsule &#8599;</a>
</div>
</div>

<div class="ks-pillars">
<div class="ks-pillar"><span class="ks-pillar-tag">Splice-Free 0.25° AI</span><h3 class="ks-pillar-title">Conservation &amp; Reversal Suppression</h3><p>Upgrading forcing from 2° to 0.25° cuts CRU front-location error by 44.5%, while GPS-Net enforces parent–child conservation within 8.0 × 10⁻⁶ (99.998% direct) and cuts annual boundary reversals 25.2% regionally and 30.2% globally.</p></div>
<div class="ks-pillar"><span class="ks-pillar-tag teal">Turnover vs Residence</span><h3 class="ks-pillar-title">Faster Warming Shortens Local Dwell</h3><p>Global 2025–2100 subclass turnover rises from 16.0% to 43.1%, yet median transition-belt residence shortens from 28 to 18 years—confirmed across identical 30-arcsecond pixels (35 to 25 years; 50 to 19 years for common major-class shifts).</p></div>
<div class="ks-pillar"><span class="ks-pillar-tag rose">Farms · Cities · 176 Nations</span><h3 class="ks-pillar-title">Concentrated Transition Exposure</h3><p>Under SSP2-4.5, LUH2 cropland expansion adds +337k–373k km² across all five models, Indo-Gangetic irrigated cropland retains 3.2× more 2100 overlap than under SSP5-8.5, and 88 prolonged-transition nations hold 71.1% of staple cropland and 61.8% of exposed urban residents.</p></div>
</div>

<h2 class="ks-section-title"><span class="ks-section-num">01</span>GPS-Net Three-Layer Architecture &amp; Five-Fold Verification</h2>
<div class="ks-gallery">
<div class="ks-fig-card">
<div class="ks-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/koppenshift-2026/ed_fig1_gpsnet_architecture.png" alt="Three-layer architecture of GPS-Net" loading="lazy"></div>
<div class="ks-fig-body"><div class="ks-fig-kicker">Extended Data Fig. 1 · Architecture</div><h3 class="ks-fig-title">Three-Layer Physics-Guided Spherical–Orographic Framework</h3><p class="ks-fig-desc">Integrates 17-year Gaussian spectral separation, a 2,562-vertex three-hop geodesic icosahedral spherical GNN with ocean-to-land temperature attention, and a dual-dilated 3×3 conservation layer (ΣwΔ = 0, P ≥ 0) driving 30-arcsecond WorldClim 2.1 downscaling and native 0.25° urban-front coupling.</p></div>
</div>
</div>

<h2 class="ks-section-title"><span class="ks-section-num">02</span>Visual Showcase &amp; Cross-Sphere Discoveries (v4.1)</h2>
<div class="ks-gallery">
<div class="ks-fig-card">
<div class="ks-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/koppenshift-2026/fig1_vector_compass_reversal.png" alt="Directional meandering and annual reversal suppression across eight continental frontiers" loading="lazy"></div>
<div class="ks-fig-body"><div class="ks-fig-kicker">Fig. 1 · Continental Frontiers</div><h3 class="ks-fig-title">Annual 0.25° Tracking Exposes Meandering &amp; Suppresses Reversals</h3><p class="ks-fig-desc">Across 120 frontier–model–pathway combinations, GPS-Net and the 10-year control agree on secular displacement sign in 118 of 120 cases while GPS-Net lowers year-to-year reversals by 25.2% regionally (5,214 vs 6,968 across 14,126 shared pairs) and 30.2% globally.</p></div>
</div>
<div class="ks-fig-card">
<div class="ks-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/koppenshift-2026/fig2_physical_front_heterogeneity.png" alt="Global 1-km climate-zone turnover heterogeneity" loading="lazy"></div>
<div class="ks-fig-body"><div class="ks-fig-kicker">Fig. 2 · Global 1-km Turnover</div><h3 class="ks-fig-title">High-Latitude Rapid Turnover Versus Mid-Latitude Prolonged Dwell</h3><p class="ks-fig-desc">Global 1-km subclass turnover scales from 16.0% under SSP1-2.6 to 24.7% under SSP2-4.5 and 43.1% under SSP5-8.5, placing 90% of European nations (35 of 39) in the ≥50% high-shift tier while median national turnover reaches 38.0%.</p></div>
</div>
<div class="ks-fig-card">
<div class="ks-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/koppenshift-2026/fig3_natural_ecosystems_risk.png" alt="Three-band latitudinal forest zonation and protected-area turnover" loading="lazy"></div>
<div class="ks-fig-body"><div class="ks-fig-kicker">Fig. 3 · Forests &amp; Reserves</div><h3 class="ks-fig-title">Three-Band Forest Zonation &amp; Disproportionate Reserve Stress</h3><p class="ks-fig-desc">Evergreen needleleaf turnover reaches 82.6% under SSP5-8.5 (3.8–4.1 yr residence), deciduous broadleaf endures 11.4–11.5 yr of sustained overlap, and WDPA protected areas (21.3M km²) outpace national forests in 79 of 175 countries (&gt;5 pp in 35 nations).</p></div>
</div>
<div class="ks-fig-card">
<div class="ks-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/koppenshift-2026/fig4_biosphere_breadbaskets.png" alt="Staple breadbasket residence and dynamic LUH2 cropland attribution" loading="lazy"></div>
<div class="ks-fig-body"><div class="ks-fig-kicker">Fig. 4 · Breadbaskets &amp; Land Use</div><h3 class="ks-fig-title">Moderate-Warming Overlap &amp; Unanimous LUH2 Cropland Expansion</h3><p class="ks-fig-desc">Indo-Gangetic irrigated cropland retains 30.3% vs 9.5% 2100 active belt under SSP2-4.5 vs SSP5-8.5 on the primary 30-arcsecond ledger (3.2× GPS-Net, 3.1× 10-year control, unanimous 5/5 GCMs). Under SSP2-4.5, LUH2 cropland expansion consistently adds +337,000 to +373,000 km² across all five models.</p></div>
</div>
<div class="ks-fig-card">
<div class="ks-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/koppenshift-2026/fig5_urban_lockin_and_drivers.png" alt="Global urban coupling across 6,997 cities with proximity stratification and Shapley attribution" loading="lazy"></div>
<div class="ks-fig-body"><div class="ks-fig-kicker">Fig. 5 · Global Urban Coupling</div><h3 class="ks-fig-title">Outward Urban Growth &amp; Proximity-Stratified Boundary Exposure</h3><p class="ks-fig-desc">Coupled footprints across 6,997 cities house 1.03 billion deduplicated 2020 baseline residents under SSP2-4.5—comprising 457.9 million (44.6%) directly crossed or growth-ring-severed across 373 agglomerations, 119.6 million (11.7%) within 50 km (56.3% combined ≤50 km), 45.6 million (4.4%) at 50–100 km, and 403.3 million (39.3%) in far-field (&gt;100 km) expansion-led closing.</p></div>
</div>
<div class="ks-fig-card">
<div class="ks-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/koppenshift-2026/fig6_global_archetypes_adaptation.png" alt="Four empirical-median national adaptation archetypes across 176 countries" loading="lazy"></div>
<div class="ks-fig-body"><div class="ks-fig-kicker">Fig. 6 · National Archetypes</div><h3 class="ks-fig-title">Four Empirical-Median Archetypes Across 176 Countries</h3><p class="ks-fig-desc">Objective quadrant partitioning along SSP5-8.5 turnover (38.03%) and SSP2-4.5 residence (7.35 yr) shows 88 prolonged-transition nations (Types II &amp; III) hold 71.1% of national staple cropland and 61.8% of exposed urban residents—robust across 8-yr cutoffs, future-only residence and the 10-year control.</p></div>
</div>
</div>

<div class="ks-portal-cta">
<div class="ks-portal-copy"><h3 class="ks-portal-title">Explore the Living 3D Köppen Earth &amp; v4.1 Verification Capsule</h3><p class="ks-portal-desc">Inspect all 17 audited Supplementary Tables, verify SHA-256 checksums locally in under 5 seconds, and scrub annual climate trajectories from 1980 to 2100 in WebGL.</p></div>
<div class="ks-cta-row">
<a class="ks-btn ks-btn-primary" href="https://st.yongan.site/share-bj/koppenshift/globe.html" target="_blank" rel="noopener noreferrer">Open 3D Köppen Earth &rarr;</a>
<a class="ks-btn ks-btn-ghost" href="https://st.yongan.site/share-bj/koppenshift/" target="_blank" rel="noopener noreferrer">Interactive Portal (v4.1) &#8599;</a>
</div>
</div>
</div>
