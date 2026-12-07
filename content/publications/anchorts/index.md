---
title: 'AnchorTS: Selective Text-Series Fusion for Multimodal Time-Series Forecasting'
authors: [zhang-yongan, zhiling-guo]
author_notes: ['', 'Corresponding author']
author_notes_zh:
  - ''
  - 通讯作者
date: '2026-12-06'
publication_types: ['article-journal']
publication: {name: 'IJCAI 2027 (Submitted)'}
featured: false
member_only: true
summary: Asymmetric Modality Decoupling separates steady numeric rhythms from rare exogenous text shocks—keeping routine forecasts anchored to sensor physics while responding cleanly to real turning points and shutting out noisy or mismatched bulletins.
summary_zh: 提出非对称时序解耦框架 AnchorTS，把常态数值节律与突发事件文本分开建模——平时稳守传感器基本盘，变天时精准响应预警，遇到噪声或错配公报则自动关门拦截。
tags: [Multimodal Time-Series, Asymmetric Decoupling, Aviation Weather, Open Benchmark, Plug-in Fusion]
tags_zh:
  - 多模态时序预测
  - 非对称模态解耦
  - 航空气象预测
  - 开源基准数据集
  - 轻量级即插即用插件
links:
  - type: site
    label: Interactive Website & Workbench
    url: https://ai-research-for-industry.github.io/AnchorTS/
  - type: code
    label: Open-Source Repository
    url: https://github.com/AI-research-for-industry/AnchorTS
  - type: video
    label: 1080p Research Film (14:34)
    url: https://github.com/AI-research-for-industry/AnchorTS/releases/download/v1.0-anon/anchorts-ijcai2027-zh.mp4
image:
  caption: 'Overview of AnchorTS asymmetric modality decoupling and the drop-in AnchorFuse plug-in.'
  caption_zh: AnchorTS 非对称模态解耦框架与即插即用插件 AnchorFuse 总览。
---

<style>
#member-paper .mp-article-content:has(.ats-wrap)+.mp-detail-figure{display:none}
.ats-wrap{--ats-bg:#ffffff;--ats-surface:#fcfbf7;--ats-recess:#f5f1e8;--ats-border:#e5e0d3;--ats-border-strong:#cfc8b6;--ats-ink:#1a1d24;--ats-lead:#3c414d;--ats-muted:#686d7a;--ats-blue:#245885;--ats-blue-bg:#edf3f8;--ats-crimson:#a6344e;--ats-crimson-bg:#f9edf0;--ats-teal:#2e6f5e;--ats-teal-bg:#ebf4f1;--ats-btn-bg:#1a1d24;--ats-btn-fg:#ffffff;--ats-radius:16px;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter","Segoe UI",Roboto,sans-serif;color:var(--ats-ink);line-height:1.66;margin-top:1.5rem}
.dark .ats-wrap{--ats-bg:#0f172a;--ats-surface:#162033;--ats-recess:#1e293b;--ats-border:#2d3a4f;--ats-border-strong:#475569;--ats-ink:#f8fafc;--ats-lead:#cbd5e1;--ats-muted:#94a3b8;--ats-blue:#60a5fa;--ats-blue-bg:#172554;--ats-crimson:#f472b6;--ats-crimson-bg:#3b1627;--ats-teal:#2dd4bf;--ats-teal-bg:#134e4a;--ats-btn-bg:#f8fafc;--ats-btn-fg:#0f172a}
@keyframes atsRailFlow{to{stroke-dashoffset:-36}}
@keyframes atsGatePulse{0%,100%{transform:scaleX(.28);opacity:.65}45%,70%{transform:scaleX(1);opacity:1}}
@keyframes atsDecoyBlock{0%,25%{opacity:.25;transform:translateX(0)}50%,75%{opacity:1;transform:translateX(6px)}100%{opacity:.25;transform:translateX(0)}}
.ats-hero{position:relative;background:linear-gradient(150deg,var(--ats-bg) 0%,var(--ats-surface) 62%,var(--ats-recess) 100%);border:1px solid var(--ats-border);border-radius:var(--ats-radius);padding:2.25rem 2.1rem 2rem;box-shadow:0 10px 30px rgba(15,23,42,.04);overflow:hidden}
.ats-badge{display:inline-flex;align-items:center;gap:.5rem;padding:.28rem .82rem;border-radius:999px;background:var(--ats-bg);border:1px solid var(--ats-border-strong);font-size:.76rem;font-weight:600;color:var(--ats-ink);margin-bottom:1.05rem}
.ats-dot{width:7px;height:7px;border-radius:2px;background:var(--ats-crimson)}
#member-paper .ats-headline,.ats-headline{font-size:1.56rem !important;font-weight:750 !important;letter-spacing:-.028em !important;line-height:1.22 !important;color:var(--ats-ink) !important;margin:0 0 .8rem !important}
#member-paper .ats-wrap .ats-lead,.ats-wrap .ats-lead{font-size:1.01rem !important;color:var(--ats-lead) !important;margin:0 0 1.45rem !important;max-width:65ch;font-weight:400;line-height:1.66}
.ats-role-blue{color:var(--ats-blue);font-weight:600}
.ats-role-crimson{color:var(--ats-crimson);font-weight:600}
.ats-role-teal{color:var(--ats-teal);font-weight:600}
.ats-cta-row{display:flex;flex-wrap:wrap;gap:.68rem;align-items:center}
#member-paper .ats-btn,.ats-btn{display:inline-flex;align-items:center;gap:.45rem;padding:.56rem 1.18rem;border-radius:10px;font-size:.86rem;font-weight:600;text-decoration:none !important;transition:border-color .18s ease,background .18s ease}
#member-paper .ats-btn-primary,.ats-btn-primary{background:var(--ats-btn-bg) !important;color:var(--ats-btn-fg) !important;border:1px solid var(--ats-btn-bg)}
#member-paper .ats-btn-primary:hover,.ats-btn-primary:hover{opacity:.9}
#member-paper .ats-btn-ghost,.ats-btn-ghost{background:var(--ats-bg) !important;color:var(--ats-ink) !important;border:1px solid var(--ats-border-strong)}
#member-paper .ats-btn-ghost:hover,.ats-btn-ghost:hover{border-color:var(--ats-ink)}
.ats-pillars{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:1rem;margin:1.35rem 0 2.3rem}
.ats-pillar{background:var(--ats-bg);border:1px solid var(--ats-border);border-radius:14px;padding:1.25rem 1.3rem}
.ats-tag{display:inline-block;font-size:.72rem;font-weight:650;padding:.18rem .58rem;border-radius:6px;margin-bottom:.6rem}
.ats-tag.blue{color:var(--ats-blue);background:var(--ats-blue-bg)}
.ats-tag.crimson{color:var(--ats-crimson);background:var(--ats-crimson-bg)}
.ats-tag.teal{color:var(--ats-teal);background:var(--ats-teal-bg)}
#member-paper h3.ats-pillar-title,h3.ats-pillar-title{margin:0 0 .38rem !important;font-size:1.01rem !important;font-weight:700 !important;letter-spacing:-.012em !important;color:var(--ats-ink) !important}
#member-paper .ats-wrap .ats-pillar p,.ats-wrap .ats-pillar p{margin:0 !important;font-size:.86rem !important;color:var(--ats-muted) !important;line-height:1.58}
#member-paper h2.ats-section-title,h2.ats-section-title{font-size:1.18rem !important;font-weight:700 !important;letter-spacing:-.018em !important;color:var(--ats-ink) !important;margin:2.35rem 0 .95rem !important;padding-bottom:.5rem;border-bottom:1px solid var(--ats-border)}
.ats-video-shell{background:var(--ats-bg);border:1px solid var(--ats-border);border-radius:var(--ats-radius);padding:.8rem;box-shadow:0 10px 28px rgba(15,23,42,.04)}
.ats-video-shell video{width:100%;border-radius:11px;display:block;background:#0f172a;aspect-ratio:16/9}
.ats-video-meta{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.5rem;padding:.68rem .35rem .1rem;font-size:.83rem;color:var(--ats-muted)}
#member-paper .ats-link,.ats-link{color:var(--ats-blue) !important;font-weight:600;text-decoration:none}
#member-paper .ats-link:hover,.ats-link:hover{text-decoration:underline}
.ats-flow-card{background:var(--ats-bg);border:1px solid var(--ats-border);border-radius:var(--ats-radius);padding:1.15rem 1.2rem;overflow-x:auto;-webkit-overflow-scrolling:touch}
.ats-flow-card svg{display:block;width:100%;min-width:660px;height:auto}
.ats-flow-anim{stroke-dasharray:7 7;animation:atsRailFlow 2.2s linear infinite}
.ats-gate-bar{transform-box:fill-box;transform-origin:left center;animation:atsGatePulse 4.4s ease-in-out infinite}
.ats-decoy-pulse{animation:atsDecoyBlock 4.4s ease-in-out infinite}
.ats-gallery{display:grid;grid-template-columns:1fr;gap:1.3rem}
.ats-fig-card{background:var(--ats-bg);border:1px solid var(--ats-border);border-radius:var(--ats-radius);overflow:hidden}
.ats-fig-media{background:var(--ats-surface);border-bottom:1px solid var(--ats-border)}
.ats-fig-media img{width:100%;height:auto;display:block;margin:0 !important}
.ats-fig-body{padding:1.1rem 1.35rem 1.2rem}
.ats-fig-kicker{font-size:.74rem;font-weight:650;color:var(--ats-crimson);margin-bottom:.22rem}
#member-paper h3.ats-fig-title,h3.ats-fig-title{font-size:1.04rem !important;font-weight:700 !important;letter-spacing:-.012em !important;color:var(--ats-ink) !important;margin:0 0 .3rem !important}
#member-paper .ats-wrap .ats-fig-desc,.ats-wrap .ats-fig-desc{font-size:.87rem !important;color:var(--ats-muted) !important;margin:0 !important;line-height:1.58}
.ats-portal-banner{margin-top:1.5rem;background:var(--ats-surface);border:1px solid var(--ats-border);border-radius:var(--ats-radius);padding:1.25rem 1.45rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
#member-paper .ats-portal-banner p,.ats-portal-banner p{margin:.2rem 0 0 !important;font-size:.86rem !important;color:var(--ats-muted) !important;max-width:56ch}
#member-paper .ats-portal-banner strong,.ats-portal-banner strong{font-size:.98rem;color:var(--ats-ink)}
@media (prefers-reduced-motion:reduce){.ats-flow-anim,.ats-gate-bar,.ats-decoy-pulse{animation:none !important}}
</style>

<div class="ats-wrap">
<div class="ats-hero">
<div class="ats-badge"><span class="ats-dot"></span>Multimodal Time-Series Forecasting · Open Benchmark &amp; Plug-in</div>
<h2 class="ats-headline">Forecast from the series. Let text in only when regimes shift.</h2>
<p class="ats-lead">In weather stations, hospital monitors, energy grids, and financial markets, <span class="ats-role-blue">continuous sensor readings govern calm everyday rhythms</span>, while <span class="ats-role-crimson">written bulletins matter only at rare turning points</span>. Blending text into every step equally turns routine prose into noise. <strong>AnchorTS</strong> decouples the two tracks—preserving baseline fidelity on calm days, opening early for genuine shocks, and <span class="ats-role-teal">shutting out delayed or mismatched text</span>.</p>
<div class="ats-cta-row">
<a class="ats-btn ats-btn-primary" href="https://ai-research-for-industry.github.io/AnchorTS/" target="_blank" rel="noopener noreferrer">Launch Interactive Workbench</a>
<a class="ats-btn ats-btn-ghost" href="https://github.com/AI-research-for-industry/AnchorTS" target="_blank" rel="noopener noreferrer">Open-Source Code &amp; FreeTextEventBench</a>
</div>
</div>
<div class="ats-pillars">
<div class="ats-pillar"><span class="ats-tag blue">Protected Numeric Track</span><h3 class="ats-pillar-title">Calm Days Stay Undiluted</h3><p>Maintains an explicitly supervised text-free forecast path so routine daily bulletins never degrade clean sensor extrapolation.</p></div>
<div class="ats-pillar"><span class="ats-tag crimson">Phase-Aware Bi-FiLM Gate</span><h3 class="ats-pillar-title">Opens Ahead of True Shocks</h3><p>Admits textual adjustments only when incoming prose, time of day, and current sensor momentum jointly signal a real regime transition.</p></div>
<div class="ats-pillar"><span class="ats-tag teal">Counterfactual Safety Barrier</span><h3 class="ats-pillar-title">Immune to Wrong Feeds</h3><p>Trains against shuffled decoy bulletins behind a stop-gradient barrier so off-topic or asynchronous text retracts harmlessly without corrupting the backbone.</p></div>
</div>
<h2 id="ats-video-heading" class="ats-section-title">Research Walkthrough Film</h2>
<div class="ats-video-shell">
<video controls playsinline preload="none" aria-labelledby="ats-video-heading" poster="https://chokurei.github.io/eies-lab-site/publications/anchorts/video_poster.png">
<source src="https://github.com/AI-research-for-industry/AnchorTS/releases/download/v1.0-anon/anchorts-ijcai2027-zh.mp4" type="video/mp4">
Your browser does not support embedded MP4 playback. <a class="ats-link" href="https://github.com/AI-research-for-industry/AnchorTS/releases/download/v1.0-anon/anchorts-ijcai2027-zh.mp4" target="_blank" rel="noopener noreferrer">Watch 1080p MP4</a>.
</video>
<div class="ats-video-meta">
<span>14-minute animated research story — from why symmetric fusion fails on calm days to live airport cold-front case studies.</span>
<a class="ats-link" href="https://github.com/AI-research-for-industry/AnchorTS/releases/download/v1.0-anon/anchorts-ijcai2027-zh.mp4" target="_blank" rel="noopener noreferrer">Stream 1080p MP4</a>
</div>
</div>
<h2 class="ats-section-title">How Asymmetric Decoupling Works</h2>
<div class="ats-flow-card">
<svg viewBox="0 0 900 220" role="img" aria-label="AnchorTS asymmetric modality decoupling signal flow across protected numeric track, phase-aware gate, and stop-gradient decoy barrier">
<title>AnchorTS Asymmetric Modality Decoupling Signal Flow</title>
<rect x="10" y="20" width="176" height="76" rx="12" fill="var(--ats-blue-bg)" stroke="var(--ats-blue)" stroke-width="1.5"/>
<text x="98" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ats-ink)">Sensor Series &amp; Clock</text>
<text x="98" y="73" text-anchor="middle" font-size="11" fill="var(--ats-muted)">Dense Routine Rhythm</text>
<rect x="10" y="124" width="176" height="76" rx="12" fill="var(--ats-surface)" stroke="var(--ats-border-strong)" stroke-width="1.5"/>
<text x="98" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ats-ink)">External Event Prose</text>
<text x="98" y="177" text-anchor="middle" font-size="11" fill="var(--ats-muted)">Warnings · Chatter · Decoys</text>
<line x1="186" y1="45" x2="238" y2="45" stroke="var(--ats-blue)" stroke-width="2.1" class="ats-flow-anim"/>
<polygon points="236,40 246,45 236,50" fill="var(--ats-blue)"/>
<path d="M186,70 L212,70 L212,108 L238,108" fill="none" stroke="var(--ats-blue)" stroke-width="1.6" stroke-dasharray="4 4"/>
<line x1="186" y1="142" x2="212" y2="142" stroke="var(--ats-crimson)" stroke-width="1.8"/>
<path d="M212,142 L212,116 L238,116" fill="none" stroke="var(--ats-crimson)" stroke-width="2" class="ats-flow-anim"/>
<polygon points="236,111 246,116 236,121" fill="var(--ats-crimson)"/>
<line x1="186" y1="176" x2="238" y2="176" stroke="var(--ats-teal)" stroke-width="1.8" stroke-dasharray="5 5"/>
<polygon points="236,171 246,176 236,181" fill="var(--ats-teal)"/>
<rect x="248" y="16" width="404" height="54" rx="11" fill="var(--ats-bg)" stroke="var(--ats-blue)" stroke-width="1.6"/>
<text x="266" y="39" font-size="12.5" font-weight="700" fill="var(--ats-blue)">1. Protected Numeric Anchor (g = 0)</text>
<text x="266" y="57" font-size="11" fill="var(--ats-muted)">Self-sufficient baseline trajectory · Never co-adapts with routine text</text>
<rect x="248" y="83" width="404" height="56" rx="11" fill="var(--ats-crimson-bg)" stroke="var(--ats-crimson)" stroke-width="1.6"/>
<text x="266" y="106" font-size="12.5" font-weight="700" fill="var(--ats-crimson)">2. Phase-Aware Bi-FiLM Gate</text>
<rect x="548" y="96" width="84" height="7" rx="3.5" fill="var(--ats-border)"/>
<rect x="548" y="96" width="66" height="7" rx="3.5" fill="var(--ats-crimson)" class="ats-gate-bar"/>
<text x="266" y="125" font-size="11" fill="var(--ats-lead)">Modulates amplitude &amp; shift only when phase and state confirm a shock</text>
<rect x="248" y="152" width="404" height="52" rx="11" fill="var(--ats-teal-bg)" stroke="var(--ats-teal)" stroke-width="1.5"/>
<text x="266" y="174" font-size="12.5" font-weight="700" fill="var(--ats-teal)">3. Stop-Gradient Counterfactual Barrier</text>
<circle cx="606" cy="169" r="4.5" fill="var(--ats-teal)" class="ats-decoy-pulse"/>
<line x1="624" y1="160" x2="624" y2="178" stroke="var(--ats-teal)" stroke-width="2.8" stroke-linecap="round"/>
<text x="266" y="192" font-size="11" fill="var(--ats-lead)">Retracts wrong-city decoys to anchor · Zero reverse gradient</text>
<line x1="652" y1="45" x2="706" y2="86" stroke="var(--ats-blue)" stroke-width="2" class="ats-flow-anim"/>
<line x1="652" y1="111" x2="704" y2="111" stroke="var(--ats-crimson)" stroke-width="2.2" class="ats-flow-anim"/>
<polygon points="702,106 712,111 702,116" fill="var(--ats-crimson)"/>
<rect x="714" y="54" width="176" height="112" rx="14" fill="var(--ats-ink)"/>
<text x="802" y="92" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ats-bg)">Calibrated Forecast</text>
<text x="802" y="114" text-anchor="middle" font-size="11" fill="var(--ats-bg)" opacity=".82">Steady on calm days</text>
<text x="802" y="132" text-anchor="middle" font-size="11" fill="var(--ats-bg)" opacity=".82">Early on true storms</text>
<text x="802" y="150" text-anchor="middle" font-size="11" fill="var(--ats-bg)" opacity=".82">Safe under mismatch</text>
</svg>
</div>
<h2 class="ats-section-title">Architecture &amp; Key Evidence</h2>
<div class="ats-gallery">
<div class="ats-fig-card">
<div class="ats-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/anchorts/fig1_arch.png" width="3805" height="1506" alt="AnchorTS and AnchorFuse architecture diagram" loading="lazy"></div>
<div class="ats-fig-body"><div class="ats-fig-kicker">Method Architecture</div><h3 class="ats-fig-title">Asymmetric Modality Decoupling &amp; Drop-In AnchorFuse</h3><p class="ats-fig-desc">Separates forecasting into a protected primary numeric track and a counterfactually calibrated textual pathway—attaching as a lightweight plug-in without paid LLM APIs.</p></div>
</div>
<div class="ats-fig-card">
<div class="ats-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/anchorts/fig2_universality.png" width="1696" height="638" alt="Plug-in universality across four time-series backbones" loading="lazy"></div>
<div class="ats-fig-body"><div class="ats-fig-kicker">Plug-in Generalization</div><h3 class="ats-fig-title">Consistent Resilience Across Diverse Forecasting Backbones</h3><p class="ats-fig-desc">Transfers seamlessly across linear, multiscale mixer, and Transformer forecasters—preserving routine fidelity while suppressing trajectory drift when external text disagrees with sensor physics.</p></div>
</div>
<div class="ats-fig-card">
<div class="ats-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/anchorts/fig4_mechanistic.png" width="1907" height="542" alt="Mechanistic verification of invariance, steering, and gate retraction" loading="lazy"></div>
<div class="ats-fig-body"><div class="ats-fig-kicker">White-Box Verification</div><h3 class="ats-fig-title">Interpretable Gate Selectivity &amp; Smooth Retraction</h3><p class="ats-fig-desc">Linear probing and latent interventions confirm that the primary numeric anchor remains completely invariant to text noise while the gated residual captures real regime shifts and retracts smoothly under mismatch.</p></div>
</div>
</div>
<div class="ats-portal-banner">
<div><strong>Interactive Workbench &amp; Aviation Weather Benchmark</strong><p>Explore real National Weather Service airport discussions, test wrong-city bulletin perturbations, and inspect multi-domain results on the standalone project site.</p></div>
<a class="ats-btn ats-btn-primary" href="https://ai-research-for-industry.github.io/AnchorTS/" target="_blank" rel="noopener noreferrer">Open Interactive Website</a>
</div>
</div>
