---
title: 'AnchorTS: Selective Text-Series Fusion for Multimodal Time-Series Forecasting'
authors: [zhang-yongan, zhiling-guo]
author_notes: ['', 'Corresponding author']
date: '2026-12-08'
publication_types: ['article-journal']
publication: {name: 'IJCAI 2027 (Under Double-Blind Review · Draft Only, Hold Until Acceptance)'}
featured: true
summary: Asymmetric Modality Decoupling separates steady numeric rhythms from rare exogenous text shocks, protecting calm-day forecasts while reacting cleanly to sudden fronts and blocking mismatched bulletins.
summary_zh: 提出非对称时序解耦框架 AnchorTS，把常态数值规律与突发事件文本分开建模——平时稳守传感器基本盘，变天时精准响应预警，传错或噪声公报则自动关门拦截。
tags: [Multimodal Time-Series, Asymmetric Decoupling, Aviation Weather, Open Benchmark, Plug-in Fusion]
tags_zh:
  - 多模态时序预测
  - 非对称模态解耦
  - 航空气象预测
  - 开源基准数据集
  - 轻量级即插即用插件
links:
  - type: site
    label: Interactive Live GPU Workbench
    url: https://ai-research-for-industry.github.io/AnchorTS/
  - type: code
    label: Open-Source Repository
    url: https://github.com/AI-research-for-industry/AnchorTS
  - type: video
    label: 1080p Research Film (14:34)
    url: https://github.com/AI-research-for-industry/AnchorTS/releases/download/v1.0-anon/anchorts-ijcai2027-zh.mp4
image:
  caption: 'Overview of AnchorTS asymmetric modality decoupling and the drop-in AnchorFuse plug-in.'
  caption_zh: AnchorTS 非对称模态解耦与即插即用插件 AnchorFuse 总览。
---

<style>
.ats-wrap{--ats-bg:#ffffff;--ats-surface:#f8fafc;--ats-hero-end:#fdf2f5;--ats-border:#e2e8f0;--ats-border-strong:#cbd5e1;--ats-ink:#0f172a;--ats-lead:#334155;--ats-muted:#64748b;--ats-accent:#a6344e;--ats-accent-bg:#f9edf0;--ats-blue:#245885;--ats-blue-bg:#e6f0f8;--ats-teal:#2e6f5e;--ats-teal-bg:#ebf4f1;--ats-btn-bg:#0f172a;--ats-btn-fg:#ffffff;--ats-radius:18px;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter","Segoe UI",Roboto,sans-serif;color:var(--ats-ink);line-height:1.65;margin-top:1.5rem}
.dark .ats-wrap{--ats-bg:#0f172a;--ats-surface:#1e293b;--ats-hero-end:#26131c;--ats-border:#334155;--ats-border-strong:#475569;--ats-ink:#f8fafc;--ats-lead:#cbd5e1;--ats-muted:#94a3b8;--ats-accent:#f472b6;--ats-accent-bg:#3b1627;--ats-blue:#60a5fa;--ats-blue-bg:#172554;--ats-teal:#2dd4bf;--ats-teal-bg:#134e4a;--ats-btn-bg:#f472b6;--ats-btn-fg:#0f172a}
.ats-hero{position:relative;background:linear-gradient(145deg,var(--ats-bg) 0%,var(--ats-surface) 60%,var(--ats-hero-end) 100%);border:1px solid var(--ats-border);border-radius:var(--ats-radius);padding:2.2rem 2rem 1.9rem;box-shadow:0 12px 36px rgba(15,23,42,.04);overflow:hidden}
.ats-badge{display:inline-flex;align-items:center;gap:.5rem;padding:.3rem .85rem;border-radius:999px;background:var(--ats-bg);border:1px solid var(--ats-border-strong);font-size:.76rem;font-weight:600;color:var(--ats-ink);margin-bottom:1.1rem}
.ats-dot{width:7px;height:7px;border-radius:50%;background:var(--ats-accent)}
.ats-headline{font-size:1.55rem;font-weight:800;letter-spacing:-.025em;line-height:1.25;color:var(--ats-ink);margin:0 0 .75rem}
.ats-wrap .ats-lead{font-size:1.02rem;color:var(--ats-lead) !important;margin:0 0 1.45rem !important;max-width:64ch}
.ats-cta-row{display:flex;flex-wrap:wrap;gap:.7rem;align-items:center}
.ats-btn{display:inline-flex;align-items:center;gap:.45rem;padding:.58rem 1.2rem;border-radius:999px;font-size:.86rem;font-weight:600;text-decoration:none !important}
.ats-btn-primary{background:var(--ats-btn-bg);color:var(--ats-btn-fg) !important}
.ats-btn-ghost{background:var(--ats-bg);color:var(--ats-ink) !important;border:1px solid var(--ats-border-strong)}
.ats-pillars{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:1rem;margin:1.5rem 0 2.4rem}
.ats-pillar{background:var(--ats-bg);border:1px solid var(--ats-border);border-radius:16px;padding:1.25rem 1.3rem}
.ats-tag{display:inline-block;font-size:.7rem;font-weight:700;color:var(--ats-teal);background:var(--ats-teal-bg);padding:.16rem .55rem;border-radius:999px;margin-bottom:.6rem}
h3.ats-pillar-title{margin:0 0 .38rem !important;font-size:1.02rem !important;font-weight:750 !important;color:var(--ats-ink) !important}
.ats-wrap .ats-pillar p{margin:0 !important;font-size:.86rem;color:var(--ats-muted) !important;line-height:1.55}
h2.ats-section-title{display:flex;align-items:center;gap:.65rem;font-size:1.18rem !important;font-weight:750 !important;color:var(--ats-ink) !important;margin:2.4rem 0 1rem !important;padding-bottom:.5rem;border-bottom:1px solid var(--ats-border)}
.ats-video-shell{background:var(--ats-bg);border:1px solid var(--ats-border);border-radius:var(--ats-radius);padding:.8rem}
.ats-video-shell video{width:100%;border-radius:12px;display:block;background:#0f172a;aspect-ratio:16/9}
.ats-gallery{display:grid;grid-template-columns:1fr;gap:1.35rem}
.ats-fig-card{background:var(--ats-bg);border:1px solid var(--ats-border);border-radius:var(--ats-radius);overflow:hidden}
.ats-fig-media{background:var(--ats-surface);border-bottom:1px solid var(--ats-border)}
.ats-fig-media img{width:100%;height:auto;display:block;margin:0 !important}
.ats-fig-body{padding:1.1rem 1.35rem 1.2rem}
h3.ats-fig-title{font-size:1.05rem !important;font-weight:750 !important;color:var(--ats-ink) !important;margin:0 0 .3rem !important}
.ats-wrap .ats-fig-desc{font-size:.87rem;color:var(--ats-muted) !important;margin:0 !important;line-height:1.55}
</style>

<div class="ats-wrap">
<div class="ats-hero">
<div class="ats-badge"><span class="ats-dot"></span>Multimodal Time-Series Forecasting · Open-Science Showcase</div>
<div class="ats-headline">Asymmetric Modality Decoupling: Separating Routine Dynamics from Rare Events</div>
<p class="ats-lead">Most hours follow steady physical rhythms that numeric sensors forecast cleanly, while text warnings only matter when a sudden front or shock approaches. AnchorTS keeps routine predictions anchored to a protected numeric track and opens a calibrated text gate only when real turning points arrive.</p>
<div class="ats-cta-row">
<a class="ats-btn ats-btn-primary" href="https://ai-research-for-industry.github.io/AnchorTS/" target="_blank" rel="noopener noreferrer">Open Interactive Website &rarr;</a>
<a class="ats-btn ats-btn-ghost" href="https://github.com/AI-research-for-industry/AnchorTS" target="_blank" rel="noopener noreferrer">Open-Source Code &amp; Benchmark</a>
</div>
</div>
<div class="ats-pillars">
<div class="ats-pillar">
<span class="ats-tag">Protected Anchor</span>
<h3 class="ats-pillar-title">Zero Routine Signal Dilution</h3>
<p>Preserves an explicit text-free numeric baseline so daily routine chatter never degrades calm-day forecasts.</p>
</div>
<div class="ats-pillar">
<span class="ats-tag">Phase-Aware Gate</span>
<h3 class="ats-pillar-title">Responds When Regimes Shift</h3>
<p>Opens smoothly only when event text, time of day, and current sensor state jointly confirm an approaching shock.</p>
</div>
<div class="ats-pillar">
<span class="ats-tag">Stop-Gradient Barrier</span>
<h3 class="ats-pillar-title">Blocks Mismatched Text</h3>
<p>Retracts delayed or wrong-city bulletins automatically without sending reverse gradients into the numeric backbone.</p>
</div>
</div>
<h2 class="ats-section-title">14-Minute Research Walkthrough Film</h2>
<div class="ats-video-shell">
<video controls playsinline preload="none" poster="https://chokurei.github.io/eies-lab-site/publications/anchorts/video_poster.png" src="https://github.com/AI-research-for-industry/AnchorTS/releases/download/v1.0-anon/anchorts-ijcai2027-zh.mp4"></video>
</div>
<h2 class="ats-section-title">Architecture &amp; Key Evidence</h2>
<div class="ats-gallery">
<div class="ats-fig-card">
<div class="ats-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/anchorts/fig1_arch.png" alt="AnchorTS architecture"></div>
<div class="ats-fig-body">
<h3 class="ats-fig-title">Asymmetric Modality Decoupling &amp; AnchorFuse Plug-in</h3>
<p class="ats-fig-desc">Decouples dense numeric autoregression from sparse textual modulation with a lightweight plug-in and zero paid LLM APIs.</p>
</div>
</div>
<div class="ats-fig-card">
<div class="ats-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/anchorts/fig2_universality.png" alt="Cross-backbone universality"></div>
<div class="ats-fig-body">
<h3 class="ats-fig-title">Plug-and-Play Universality Across Backbones</h3>
<p class="ats-fig-desc">Delivers consistent gains across linear, mixer, and Transformer time-series backbones under clean and mismatched text.</p>
</div>
</div>
<div class="ats-fig-card">
<div class="ats-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/anchorts/fig4_mechanistic.png" alt="Mechanistic safety"></div>
<div class="ats-fig-body">
<h3 class="ats-fig-title">Mechanistic Verification of Gate Safety</h3>
<p class="ats-fig-desc">Proves text invariance on the protected numeric anchor, monotonic steering on real surges, and smooth retraction under mismatch.</p>
</div>
</div>
</div>
</div>
