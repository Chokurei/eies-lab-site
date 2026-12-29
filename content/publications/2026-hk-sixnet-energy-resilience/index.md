---
title: 'Resilience assessment of six interdependent urban energy and infrastructure networks under extreme weather: A Hong Kong case study'
title_zh: '极端天气下城市能源与六网互依系统的韧性评估：以香港为例'
authors: [zhang-yongan, zhiling-guo, Yuntian Chen, Jinyue Yan]
author_notes: ['', 'Corresponding author', 'Corresponding author', 'Corresponding author']
author_notes_zh:
  - ''
  - 通讯作者
  - 通讯作者
  - 通讯作者
date: '2026-12-28'
publication_types: ['article-journal']
publication:
  name: 'Applied Energy (Under Review)'
  name_zh: 'Applied Energy（审稿中）'
featured: true
member_only: true
url_code: 'https://github.com/YonganZhang/HK-SixNet-Energy-Resilience'
url_project: 'https://yonganzhang.github.io/HK-SixNet-Energy-Resilience/'
summary: Unites electric power, municipal water, underground flood drainage, telecommunications, emergency logistics, and computing inside a six-network dynamic cascading paradigm, revealing why shortest non-fuel emergency buffers govern urban energy resilience and establishing a three-tier planning strategy.
summary_zh: 首次将电力、供水、地下排水、通信、交通与算力纳入统一六网动态级联韧性建模范式，揭示高密度城市能源系统为何在现场柴油远未耗尽前先崩于非燃料应急缓冲短板，并确立面向全球高密度都会区的三阶梯协同规划蓝图。
tags: [Urban energy resilience, Six-network coupling, Emergency buffer cliffs, Underground drainage, Computing infrastructure]
tags_zh:
  - 城市能源韧性
  - 六网动态耦合
  - 应急缓冲短板
  - 地下排涝倒灌
  - 算力基础设施
links:
  - type: site
    label: Interactive Six-Network Sandbox
    url: https://yonganzhang.github.io/HK-SixNet-Energy-Resilience/
  - type: code
    label: GitHub Repository
    url: https://github.com/YonganZhang/HK-SixNet-Energy-Resilience
  - type: dataset
    label: Hugging Face Open Benchmark
    url: https://huggingface.co/datasets/ZhangYA9989/HK-SixNet-Energy-Resilience
  - type: video
    label: 1080p Research Explainer (Ep. 1 & 2)
    url: https://github.com/YonganZhang/HK-SixNet-Energy-Resilience/releases/tag/v1.0.0
image:
  caption: 'Integrated six-network dynamic cascading resilience paradigm and planning architecture for Hong Kong.'
  caption_zh: 面向香港的六网动态级联韧性建模范式与跨设施协同规划总架构。
body_zh: |
  **四十八小时备用柴油充足，高密度城市为何仍会在四到五小时内率先陷入瘫痪？**
  本研究首次将电力、供水、高潮位易倒灌的地下排水、通信、应急交通与电水双控算力中心纳入统一六网动态级联韧性建模范式，并结合香港全城三维建筑形态与多起官方历史灾情档案验证，揭示跨设施链路中最短的非燃料应急缓冲而非容量最大的现场柴油箱决定高密度城市能源韧性底线，确立了“应急通道先行、防灾微网与物理冷源居中、重蓄洪与智能调度赋能”的三阶梯增韧规划路径。

  - **独立交互式六网物理沙盒与十八区地图**：[yonganzhang.github.io/HK-SixNet-Energy-Resilience](https://yonganzhang.github.io/HK-SixNet-Energy-Resilience/)
  - **开源求解核与一键复现代码仓（MIT）**：[github.com/YonganZhang/HK-SixNet-Energy-Resilience](https://github.com/YonganZhang/HK-SixNet-Energy-Resilience)
  - **开放基准数据集与实证账本（CC-BY-4.0）**：[huggingface.co/datasets/ZhangYA9989/HK-SixNet-Energy-Resilience](https://huggingface.co/datasets/ZhangYA9989/HK-SixNet-Energy-Resilience)
---

<style>
.mp-detail-figure{display:none !important}
.hk6-wrap{--hk6-bg:#ffffff;--hk6-surface:#f8fafc;--hk6-hero-end:#f1f5f9;--hk6-border:#e2e8f0;--hk6-border-strong:#cbd5e1;--hk6-ink:#0f172a;--hk6-lead:#334155;--hk6-muted:#64748b;--hk6-accent:#245885;--hk6-accent-bg:#e8f1f8;--hk6-rose:#a6344e;--hk6-rose-bg:#f9edf0;--hk6-emerald:#2e6f5e;--hk6-emerald-bg:#ebf4f1;--hk6-btn-bg:#0f172a;--hk6-btn-fg:#ffffff;--hk6-radius:18px;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter","Segoe UI",Roboto,sans-serif;color:var(--hk6-ink);line-height:1.65;margin-top:1.5rem}
.dark .hk6-wrap{--hk6-bg:#0f172a;--hk6-surface:#1e293b;--hk6-hero-end:#172554;--hk6-border:#334155;--hk6-border-strong:#475569;--hk6-ink:#f8fafc;--hk6-lead:#cbd5e1;--hk6-muted:#94a3b8;--hk6-accent:#60a5fa;--hk6-accent-bg:#1e3a5f;--hk6-rose:#fb7185;--hk6-rose-bg:#4c0519;--hk6-emerald:#34d399;--hk6-emerald-bg:#064e3b;--hk6-btn-bg:#60a5fa;--hk6-btn-fg:#0f172a}
@keyframes hk6Dash{to{stroke-dashoffset:-28}}
@keyframes hk6Shimmer{0%{background-position:0% 50%}100%{background-position:200% 50%}}
.hk6-hero{position:relative;background:linear-gradient(145deg,var(--hk6-bg) 0%,var(--hk6-surface) 60%,var(--hk6-hero-end) 100%);border:1px solid var(--hk6-border);border-radius:var(--hk6-radius);padding:2.2rem 2rem 1.9rem;box-shadow:0 12px 36px rgba(15,23,42,.04);overflow:hidden}
.hk6-hero::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#245885,#a6344e,#2e6f5e,#245885);background-size:200% 100%;animation:hk6Shimmer 7s linear infinite}
.hk6-headline{font-size:1.55rem;font-weight:800;letter-spacing:-.025em;line-height:1.25;color:var(--hk6-ink);margin:0 0 .75rem}
.hk6-wrap .hk6-lead{font-size:1.02rem;color:var(--hk6-lead) !important;margin:0 0 1.45rem !important;max-width:64ch;font-weight:400}
.hk6-cta-row{display:flex;flex-wrap:wrap;gap:.7rem;align-items:center}
.hk6-btn{display:inline-flex;align-items:center;gap:.45rem;padding:.58rem 1.2rem;border-radius:999px;font-size:.86rem;font-weight:600;text-decoration:none !important;transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease,background .22s ease}
.hk6-btn-primary{background:var(--hk6-btn-bg);color:var(--hk6-btn-fg) !important;box-shadow:0 6px 16px rgba(15,23,42,.14)}
.hk6-btn-primary:hover{background:#245885;color:#ffffff !important;transform:translateY(-2px)}
.hk6-btn-ghost{background:var(--hk6-bg);color:var(--hk6-ink) !important;border:1px solid var(--hk6-border-strong)}
.hk6-btn-ghost:hover{border-color:var(--hk6-accent);color:var(--hk6-accent) !important;transform:translateY(-2px)}
.hk6-pillars{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:1rem;margin:1.5rem 0 2.4rem}
.hk6-pillar{background:var(--hk6-bg);border:1px solid var(--hk6-border);border-radius:16px;padding:1.25rem 1.3rem}
.hk6-pillar-tag{display:inline-block;font-size:.7rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--hk6-rose);background:var(--hk6-rose-bg);padding:.16rem .55rem;border-radius:999px;margin-bottom:.6rem}
h3.hk6-pillar-title{margin:0 0 .38rem !important;font-size:1.02rem !important;font-weight:750 !important;color:var(--hk6-ink) !important}
.hk6-wrap .hk6-pillar p{margin:0 !important;font-size:.86rem;color:var(--hk6-muted) !important;line-height:1.55}
h2.hk6-section-title{font-size:1.18rem !important;font-weight:750 !important;letter-spacing:-.015em;color:var(--hk6-ink) !important;margin:2.4rem 0 1rem !important;padding-bottom:.5rem;border-bottom:1px solid var(--hk6-border)}
.hk6-video-grid{display:grid;grid-template-columns:1fr;gap:1.25rem}
.hk6-video-shell{background:var(--hk6-bg);border:1px solid var(--hk6-border);border-radius:var(--hk6-radius);padding:.8rem;box-shadow:0 12px 32px rgba(15,23,42,.05)}
.hk6-video-shell video{width:100%;border-radius:12px;display:block;background:#0f172a;aspect-ratio:16/9}
.hk6-video-meta{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.5rem;padding:.7rem .4rem .15rem;font-size:.83rem;color:var(--hk6-muted)}
.hk6-link{color:var(--hk6-accent) !important;font-weight:600;text-decoration:none}
.hk6-link:hover{text-decoration:underline}
.hk6-flow-card{background:#ffffff;border:1px solid var(--hk6-border);border-radius:var(--hk6-radius);padding:1.2rem;overflow-x:auto;-webkit-overflow-scrolling:touch}
.hk6-flow-card svg{display:block;width:100%;min-width:640px;height:auto}
.hk6-flow-path{stroke-dasharray:7 7;animation:hk6Dash 1.5s linear infinite}
.hk6-gallery{display:grid;grid-template-columns:1fr;gap:1.35rem}
.hk6-fig-card{background:var(--hk6-bg);border:1px solid var(--hk6-border);border-radius:var(--hk6-radius);overflow:hidden}
.hk6-fig-media{background:var(--hk6-surface);border-bottom:1px solid var(--hk6-border)}
.hk6-fig-media img{width:100%;height:auto;display:block;margin:0 !important}
.hk6-fig-body{padding:1.1rem 1.35rem 1.2rem}
h3.hk6-fig-title{font-size:1.05rem !important;font-weight:750 !important;color:var(--hk6-ink) !important;margin:0 0 .3rem !important}
.hk6-wrap .hk6-fig-desc{font-size:.87rem;color:var(--hk6-muted) !important;margin:0 !important;line-height:1.55}
@media (prefers-reduced-motion:reduce){.hk6-hero::before,.hk6-flow-path{animation:none !important}.hk6-btn{transition:none !important}}
</style>

<div class="hk6-wrap">
<div class="hk6-hero">
<div class="hk6-headline">Abundant onsite diesel cannot save a dense city when cooling, drainage, and telecom fail within hours.</div>
<p class="hk6-lead">We couple electric power, municipal water, tide-locked underground drainage, telecommunications, emergency logistics, and computing inside one hourly physics and macroeconomic paradigm for high-density cities.</p>
<div class="hk6-cta-row">
<a class="hk6-btn hk6-btn-primary" href="https://yonganzhang.github.io/HK-SixNet-Energy-Resilience/" target="_blank" rel="noopener noreferrer">Launch Live Six-Network Sandbox</a>
<a class="hk6-btn hk6-btn-ghost" href="https://github.com/YonganZhang/HK-SixNet-Energy-Resilience" target="_blank" rel="noopener noreferrer">GitHub Open Code</a>
<a class="hk6-btn hk6-btn-ghost" href="https://huggingface.co/datasets/ZhangYA9989/HK-SixNet-Energy-Resilience" target="_blank" rel="noopener noreferrer">Hugging Face Dataset</a>
</div>
</div>
<div class="hk6-pillars">
<div class="hk6-pillar"><span class="hk6-pillar-tag">Risk Amplification</span><h3 class="hk6-pillar-title">Six-Network Coupling</h3><p>Adding tide-locked underground drainage and dual-gated computing amplifies pure physical outage losses by 1.88 to 2.45 times under identical economic standards.</p></div>
<div class="hk6-pillar"><span class="hk6-pillar-tag">Shortest-Buffer Law</span><h3 class="hk6-pillar-title">Early Non-Fuel Cliffs</h3><p>Computing cooling water, underground retention, and telecom batteries exhaust in 4 to 25 hours well before 48-hour onsite diesel reserves run dry.</p></div>
<div class="hk6-pillar"><span class="hk6-pillar-tag">Tiered Planning</span><h3 class="hk6-pillar-title">Three-Tier Ladder</h3><p>Emergency corridors lead capital efficiency across weather extremes, physical cooling unlocks computing dispatch synergy, and full bundles flip superlinear under compound stress.</p></div>
</div>
<h2 id="hk6-video-heading" class="hk6-section-title">Watch the Dual-Episode Research Story</h2>
<div class="hk6-video-grid">
<div class="hk6-video-shell">
<video controls playsinline preload="none" aria-labelledby="hk6-video-heading" poster="https://chokurei.github.io/eies-lab-site/publications/2026-hk-sixnet-energy-resilience/featured.png">
<source src="https://github.com/YonganZhang/HK-SixNet-Energy-Resilience/releases/download/v1.0.0/hk-sixnet-ep1-bg-en.mp4" type="video/mp4">
Your browser does not support embedded MP4 playback. <a class="hk6-link" href="https://github.com/YonganZhang/HK-SixNet-Energy-Resilience/releases/download/v1.0.0/hk-sixnet-ep1-bg-en.mp4" target="_blank" rel="noopener noreferrer">Watch Episode 1 (English)</a>.
</video>
<div class="hk6-video-meta">
<span>Episode 1: Research Background, Gaps &amp; Six-Network Paradigm (1080p · English)</span>
<span><a class="hk6-link" href="https://github.com/YonganZhang/HK-SixNet-Energy-Resilience/releases/download/v1.0.0/hk-sixnet-ep1-bg-en.mp4" target="_blank" rel="noopener noreferrer">English MP4</a> · <a class="hk6-link" href="https://github.com/YonganZhang/HK-SixNet-Energy-Resilience/releases/download/v1.0.0/hk-sixnet-ep1-bg.mp4" target="_blank" rel="noopener noreferrer">中文版 MP4</a></span>
</div>
</div>
<div class="hk6-video-shell">
<video controls playsinline preload="none" poster="https://chokurei.github.io/eies-lab-site/publications/2026-hk-sixnet-energy-resilience/fig4_buffers.png">
<source src="https://github.com/YonganZhang/HK-SixNet-Energy-Resilience/releases/download/v1.0.0/hk-sixnet-ep2-res-en.mp4" type="video/mp4">
Your browser does not support embedded MP4 playback. <a class="hk6-link" href="https://github.com/YonganZhang/HK-SixNet-Energy-Resilience/releases/download/v1.0.0/hk-sixnet-ep2-res-en.mp4" target="_blank" rel="noopener noreferrer">Watch Episode 2 (English)</a>.
</video>
<div class="hk6-video-meta">
<span>Episode 2: Four Core Discoveries &amp; Three-Tier Planning Blueprint (1080p · English)</span>
<span><a class="hk6-link" href="https://github.com/YonganZhang/HK-SixNet-Energy-Resilience/releases/download/v1.0.0/hk-sixnet-ep2-res-en.mp4" target="_blank" rel="noopener noreferrer">English MP4</a> · <a class="hk6-link" href="https://github.com/YonganZhang/HK-SixNet-Energy-Resilience/releases/download/v1.0.0/hk-sixnet-ep2-res.mp4" target="_blank" rel="noopener noreferrer">中文版 MP4</a></span>
</div>
</div>
</div>
<h2 class="hk6-section-title">How the Six-Network Paradigm Works</h2>
<div class="hk6-flow-card">
<svg viewBox="0 0 880 124" role="img" aria-label="Six-network workflow from compound weather hazards to tiered urban energy resilience planning">
<title>Six-Network Dynamic Cascading Workflow</title>
<rect x="8" y="20" width="175" height="84" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
<text x="95" y="54" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Compound Hazards</text>
<text x="95" y="76" text-anchor="middle" font-size="11" fill="#64748b">Rain, Surge &amp; Faults</text>
<line x1="183" y1="62" x2="232" y2="62" stroke="#245885" stroke-width="2.2" class="hk6-flow-path"/>
<polygon points="232,57 242,62 232,67" fill="#245885"/>
<rect x="244" y="14" width="205" height="96" rx="14" fill="#e8f1f8" stroke="#245885" stroke-width="1.6"/>
<text x="346" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Six-Network Engine</text>
<text x="346" y="69" text-anchor="middle" font-size="11" fill="#1e3a5f">Tide-Lock + Dual-Gate Compute</text>
<text x="346" y="88" text-anchor="middle" font-size="10.5" fill="#475569">0-72 h Damped Equilibrium</text>
<line x1="449" y1="62" x2="498" y2="62" stroke="#a6344e" stroke-width="2.2" class="hk6-flow-path"/>
<polygon points="498,57 508,62 498,67" fill="#a6344e"/>
<rect x="510" y="14" width="175" height="96" rx="14" fill="#f9edf0" stroke="#a6344e" stroke-width="1.5"/>
<text x="597" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Shortest Buffers</text>
<text x="597" y="69" text-anchor="middle" font-size="11" fill="#881337">4-25 h Non-Fuel Cliffs</text>
<text x="597" y="88" text-anchor="middle" font-size="10.5" fill="#475569">9-Sector Economic Ripple</text>
<line x1="685" y1="62" x2="730" y2="62" stroke="#2e6f5e" stroke-width="2.2" class="hk6-flow-path"/>
<polygon points="730,57 740,62 730,67" fill="#2e6f5e"/>
<rect x="742" y="20" width="130" height="84" rx="14" fill="#0f172a"/>
<text x="807" y="54" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">Tiered Plan</text>
<text x="807" y="76" text-anchor="middle" font-size="11" fill="#bae6fd">Pareto &amp; Synergy</text>
</svg>
</div>
<h2 class="hk6-section-title">Key Visual Highlights</h2>
<div class="hk6-gallery">
<div class="hk6-fig-card">
<div class="hk6-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-hk-sixnet-energy-resilience/fig2_spatial.png" width="1600" height="1600" alt="Hong Kong 18-district spatial vulnerability clustering" loading="lazy"></div>
<div class="hk6-fig-body"><h3 class="hk6-fig-title">Tri-Modal Spatial Vulnerability Across Hong Kong</h3><p class="hk6-fig-desc">Separates vertical high-rise commercial towers, coastal computing parks, and low-lying flood basins into four distinct district archetypes.</p></div>
</div>
<div class="hk6-fig-card">
<div class="hk6-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-hk-sixnet-energy-resilience/fig4_buffers.png" width="1600" height="1322" alt="0 to 72 hour six-network cascade curves and buffer depletion strips" loading="lazy"></div>
<div class="hk6-fig-body"><h3 class="hk6-fig-title">Early Non-Fuel Buffer Cliffs Before 48-Hour Diesel</h3><p class="hk6-fig-desc">Cooling water, underground retention, and telecom batteries run dry hours into compound extremes while onsite diesel remains intact.</p></div>
</div>
<div class="hk6-fig-card">
<div class="hk6-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-hk-sixnet-energy-resilience/fig6_planning.png" width="1600" height="1087" alt="Exploded 3D infrastructure stack, budget regret, Pareto frontier, and microgrid envelopes" loading="lazy"></div>
<div class="hk6-fig-body"><h3 class="hk6-fig-title">Coordinated Portfolio Synergy &amp; Live Interactive Sandbox</h3><p class="hk6-fig-desc">Test custom weather stresses and infrastructure investments live on the <a class="hk6-link" href="https://yonganzhang.github.io/HK-SixNet-Energy-Resilience/" target="_blank" rel="noopener noreferrer">Standalone Interactive Website</a>.</p></div>
</div>
</div>
</div>
