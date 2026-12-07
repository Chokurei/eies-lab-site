---
title: 'Stigmergic Code Integration: Zero-Dialogue Environmental Fields for Concurrent Multi-Agent Software Engineering'
authors: [zhang-yongan, zhiling-guo, Jinyue Yan]
author_notes: ['', 'Corresponding author', 'Corresponding author']
author_notes_zh:
  - ''
  - 通讯作者
  - 通讯作者
date: '2026-12-06'
publication_types: ['article-journal']
publication: {name: 'ACM TOSEM (Under Review)'}
featured: true
member_only: true
summary: Eliminates drifting peer chat and serializing file locks in multi-agent software engineering by relocating coordination into the live repository syntax tree, compact contract digests, and test-guarded barriers.
summary_zh: 提出零对话环境场协同架构 ZDEFC，摒弃易失真的智能体自然语言群聊与串行化写前文件锁，直接以共享代码库实时语法树、有界接口摘要与对称测试屏障驱动多智能体无冲突并发编程。
tags: [Multi-agent systems, Software engineering, Zero-dialogue coordination, Stigmergy, LLM coding agents]
tags_zh:
  - 多智能体系统
  - 软件工程
  - 零对话协同
  - 痕记协同
  - 代码大模型智能体
links:
  - type: site
    label: Interactive Website & Live Sandbox
    url: https://yonganzhang.github.io/ZDEFC/
  - type: code
    label: GitHub Repository
    url: https://github.com/YonganZhang/ZDEFC
  - type: video
    label: Episode 1 · The Idea (1080p)
    url: https://st.yongan.site/share-bj/zdefc-ep1-en.mp4
  - type: video
    label: Episode 2 · The Proof (1080p)
    url: https://st.yongan.site/share-bj/zdefc-ep2-en.mp4
image:
  caption: 'Two-layer zero-dialogue environmental field architecture uniting child-masked AST-OCC, bounded contract digests, bio-inspired dependency cues, and symmetric test-guarded barriers.'
  caption_zh: ZDEFC 双层零对话环境场协同架构：结合子节点掩码语法树并发控制、有界接口签名摘要、仿生依赖线索与对称测试守护屏障。
---

<style>
#member-paper:has(.zd-wrap) .mp-reading{max-width:62rem}
#member-paper .mp-article-content:has(.zd-wrap)+.mp-detail-figure{display:none}
.zd-wrap{--zd-bg:#ffffff;--zd-surface:#f5f7fa;--zd-surface-soft:#f8fafc;--zd-hero-mid:#f4f9fc;--zd-hero-end:#eaf5f9;--zd-border:#e2e8f0;--zd-border-strong:#cbd5e1;--zd-ink:#1d1d1f;--zd-lead:#3b4654;--zd-muted:#64748b;--zd-teal:#0e7490;--zd-teal-bg:#e3f3f7;--zd-caramel:#a64b2a;--zd-caramel-bg:#fdf0ea;--zd-mint:#137333;--zd-mint-bg:#e6f4ea;--zd-btn-bg:#1d1d1f;--zd-btn-fg:#ffffff;--zd-radius:22px;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Plus Jakarta Sans","Inter","Segoe UI",Roboto,sans-serif;color:var(--zd-ink);line-height:1.65;margin-top:1.75rem}
.dark .zd-wrap{--zd-bg:#0f172a;--zd-surface:#162032;--zd-surface-soft:#1e293b;--zd-hero-mid:#122438;--zd-hero-end:#0c2d3e;--zd-border:#334155;--zd-border-strong:#475569;--zd-ink:#f8fafc;--zd-lead:#cbd5e1;--zd-muted:#94a3b8;--zd-teal:#38bdf8;--zd-teal-bg:#0c4a6e;--zd-caramel:#fb923c;--zd-caramel-bg:#3b2113;--zd-mint:#4ade80;--zd-mint-bg:#123120;--zd-btn-bg:#38bdf8;--zd-btn-fg:#0f172a}
@keyframes zdFadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes zdPulse{0%,100%{box-shadow:0 0 0 0 rgba(19,115,51,.36)}50%{box-shadow:0 0 0 6px rgba(19,115,51,0)}}
@keyframes zdShimmer{0%{background-position:0% 50%}100%{background-position:200% 50%}}
@keyframes zdMascotFloat{0%,100%{transform:translateY(0) rotate(-1.2deg)}50%{transform:translateY(-8px) rotate(1.2deg)}}
.zd-hero{position:relative;display:grid;grid-template-columns:minmax(0,1.34fr) minmax(200px,.66fr);gap:1.75rem;align-items:center;background:linear-gradient(138deg,var(--zd-bg) 0%,var(--zd-hero-mid) 56%,var(--zd-hero-end) 100%);border:1px solid var(--zd-border);border-radius:var(--zd-radius);padding:2.4rem 2.35rem 2.25rem;box-shadow:0 18px 44px rgba(15,23,42,.05),0 2px 8px rgba(15,23,42,.02);overflow:hidden;animation:zdFadeUp .55s ease-out both}
.zd-hero::before{content:"";position:absolute;top:0;left:0;right:0;height:3.5px;background:linear-gradient(90deg,#0e7490,#137333,#a64b2a,#0e7490);background-size:200% 100%;animation:zdShimmer 8s linear infinite}
.zd-hero-copy{position:relative;z-index:1;min-width:0}
.zd-badge{display:inline-flex;align-items:center;gap:.5rem;padding:.32rem .9rem;border-radius:999px;background:var(--zd-bg);border:1px solid var(--zd-border-strong);font-size:.76rem;font-weight:650;letter-spacing:.01em;color:var(--zd-ink);margin-bottom:1.15rem;box-shadow:0 2px 6px rgba(15,23,42,.03)}
.zd-dot{width:7px;height:7px;border-radius:50%;background:var(--zd-mint);animation:zdPulse 2.4s infinite}
#member-paper .zd-headline,.zd-headline{font-size:clamp(1.62rem,2.35vw,1.98rem) !important;font-weight:800 !important;letter-spacing:-.028em !important;line-height:1.18 !important;color:var(--zd-ink) !important;margin:0 0 .9rem !important}
.zd-headline-accent{display:block;color:var(--zd-teal)}
#member-paper .zd-wrap .zd-lead,.zd-wrap .zd-lead{font-size:1.02rem !important;color:var(--zd-lead) !important;margin:0 0 1.55rem !important;max-width:58ch;font-weight:400;line-height:1.65}
.zd-code-pill{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.85em;font-weight:600;background:var(--zd-mint-bg);color:var(--zd-mint);padding:2px 7px;border-radius:6px}
.zd-cta-row{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center}
#member-paper .zd-btn,.zd-btn{display:inline-flex;align-items:center;gap:.45rem;padding:.62rem 1.3rem;border-radius:999px;font-size:.87rem;font-weight:650;text-decoration:none !important;transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease,background .22s ease}
#member-paper .zd-btn-primary,.zd-btn-primary{background:var(--zd-btn-bg) !important;color:var(--zd-btn-fg) !important;box-shadow:0 8px 20px rgba(15,23,42,.15)}
#member-paper .zd-btn-primary:hover,.zd-btn-primary:hover{background:#0e7490 !important;color:#ffffff !important;transform:translateY(-2px);box-shadow:0 12px 26px rgba(14,116,144,.26)}
#member-paper .zd-btn-ghost,.zd-btn-ghost{background:var(--zd-bg) !important;color:var(--zd-ink) !important;border:1px solid var(--zd-border-strong)}
#member-paper .zd-btn-ghost:hover,.zd-btn-ghost:hover{border-color:var(--zd-teal);color:var(--zd-teal) !important;transform:translateY(-2px)}
.zd-hero-visual{position:relative;display:flex;align-items:center;justify-content:center;padding:.4rem}
.zd-hero-halo{position:absolute;width:236px;height:236px;border-radius:50%;background:radial-gradient(circle,rgba(14,116,144,.16) 0%,rgba(19,115,51,.08) 48%,rgba(255,255,255,0) 74%);pointer-events:none}
.zd-mascot-img{position:relative;z-index:1;width:100%;max-width:238px;height:auto;display:block;margin:0 !important;filter:drop-shadow(0 18px 28px rgba(14,116,144,.18));animation:zdMascotFloat 4.8s ease-in-out infinite}
.zd-pillars{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.15rem;margin:1.55rem 0 2.75rem}
.zd-pillar{position:relative;background:var(--zd-bg);border:1px solid var(--zd-border);border-radius:18px;padding:1.4rem 1.45rem 1.45rem;box-shadow:0 10px 28px rgba(15,23,42,.03);transition:transform .24s ease,box-shadow .24s ease,border-color .24s ease;animation:zdFadeUp .6s ease-out both}
.zd-pillar:hover{transform:translateY(-3px);border-color:var(--zd-teal);box-shadow:0 16px 34px rgba(15,23,42,.07)}
.zd-pillar-tag{display:inline-block;font-size:.69rem;font-weight:750;letter-spacing:.045em;text-transform:uppercase;color:var(--zd-teal);background:var(--zd-teal-bg);padding:.2rem .62rem;border-radius:999px;margin-bottom:.7rem}
.zd-pillar-tag.caramel{color:var(--zd-caramel);background:var(--zd-caramel-bg)}
.zd-pillar-tag.mint{color:var(--zd-mint);background:var(--zd-mint-bg)}
#member-paper h3.zd-pillar-title,h3.zd-pillar-title{margin:0 0 .45rem !important;font-size:1.05rem !important;font-weight:750 !important;letter-spacing:-.012em !important;line-height:1.3 !important;color:var(--zd-ink) !important}
#member-paper .zd-wrap .zd-pillar p,.zd-wrap .zd-pillar p{margin:0 !important;font-size:.88rem !important;color:var(--zd-muted) !important;line-height:1.58}
.zd-sec-head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:.5rem 1rem;margin:2.85rem 0 1.15rem;padding-bottom:.6rem;border-bottom:1px solid var(--zd-border)}
#member-paper h2.zd-section-title,h2.zd-section-title{display:inline-flex;align-items:center;gap:.65rem;font-size:1.25rem !important;font-weight:780 !important;letter-spacing:-.018em !important;color:var(--zd-teal) !important;margin:0 !important;padding:0 !important;border:0 !important}
.zd-sec-sub{font-size:.86rem;color:var(--zd-muted);font-weight:500}
.zd-section-num{font-size:.73rem;font-weight:750;color:var(--zd-teal);background:var(--zd-teal-bg);padding:.2rem .52rem;border-radius:7px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
.zd-video-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.25rem}
.zd-video-shell{display:flex;flex-direction:column;justify-content:space-between;background:var(--zd-bg);border:1px solid var(--zd-border);border-radius:20px;padding:.95rem .95rem 1.05rem;box-shadow:0 14px 34px rgba(15,23,42,.045)}
.zd-video-shell video{width:100%;border-radius:13px;display:block;background:#0f172a;aspect-ratio:16/9}
.zd-video-body{padding:.85rem .3rem 0;display:flex;flex-direction:column;gap:.35rem}
.zd-video-top{display:flex;align-items:center;justify-content:space-between;gap:.5rem}
.zd-ep-tag{font-size:.72rem;font-weight:750;letter-spacing:.03em;text-transform:uppercase;color:var(--zd-caramel);background:var(--zd-caramel-bg);padding:.16rem .56rem;border-radius:999px}
.zd-ep-tag.ep2{color:var(--zd-mint);background:var(--zd-mint-bg)}
#member-paper h3.zd-video-title,h3.zd-video-title{font-size:1rem !important;font-weight:750 !important;color:var(--zd-ink) !important;margin:.1rem 0 0 !important;letter-spacing:-.01em !important}
#member-paper .zd-wrap .zd-video-desc,.zd-wrap .zd-video-desc{font-size:.85rem !important;color:var(--zd-muted) !important;margin:0 !important;line-height:1.54}
#member-paper .zd-link,.zd-link{color:var(--zd-teal) !important;font-weight:650;font-size:.82rem;text-decoration:none !important}
#member-paper .zd-link:hover,.zd-link:hover{text-decoration:underline !important}
.zd-flow-card{background:#ffffff;border:1px solid var(--zd-border);border-radius:var(--zd-radius);padding:1.25rem 1.3rem 1.05rem;overflow-x:auto;-webkit-overflow-scrolling:touch;box-shadow:0 12px 32px rgba(15,23,42,.04)}
.zd-flow-card img,.zd-flow-card svg{display:block;width:100%;min-width:680px;height:auto;margin:0 !important}
.zd-flow-cap{margin-top:.8rem;padding-top:.7rem;border-top:1px solid #eef2f6;font-size:.83rem;color:#64748b;display:flex;flex-wrap:wrap;justify-content:space-between;gap:.4rem 1rem}
.zd-gallery{display:grid;grid-template-columns:1fr;gap:1.5rem}
.zd-fig-card{background:var(--zd-bg);border:1px solid var(--zd-border);border-radius:var(--zd-radius);overflow:hidden;box-shadow:0 12px 32px rgba(15,23,42,.035);transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}
.zd-fig-card:hover{transform:translateY(-2px);border-color:var(--zd-border-strong);box-shadow:0 18px 40px rgba(15,23,42,.07)}
.zd-fig-media{background:var(--zd-surface-soft);padding:1.1rem 1.2rem;border-bottom:1px solid var(--zd-border)}
.zd-fig-media.flush{padding:0}
.zd-fig-media img{width:100%;height:auto;display:block;margin:0 !important;border-radius:10px}
.zd-fig-media.flush img{border-radius:0}
.zd-fig-body{padding:1.2rem 1.5rem 1.35rem}
.zd-fig-body-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.9rem 1.25rem}
.zd-fig-body-copy{min-width:0;flex:1 1 360px}
.zd-fig-kicker{font-size:.72rem;font-weight:750;text-transform:uppercase;letter-spacing:.055em;color:var(--zd-caramel);margin-bottom:.28rem}
#member-paper h3.zd-fig-title,h3.zd-fig-title{font-size:1.08rem !important;font-weight:760 !important;letter-spacing:-.012em !important;color:var(--zd-ink) !important;margin:0 0 .35rem !important}
#member-paper .zd-wrap .zd-fig-desc,.zd-wrap .zd-fig-desc{font-size:.89rem !important;color:var(--zd-muted) !important;margin:0 !important;line-height:1.58}
@media (max-width:860px){.zd-hero{grid-template-columns:1fr;padding:1.85rem 1.5rem 1.7rem;text-align:left}.zd-hero-visual{order:-1;justify-content:flex-start}.zd-mascot-img{max-width:176px}.zd-pillars,.zd-video-grid{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.zd-hero,.zd-hero::before,.zd-dot,.zd-pillar,.zd-mascot-img{animation:none !important}.zd-btn,.zd-pillar,.zd-fig-card{transition:none !important}}
</style>

<div class="zd-wrap">
<div class="zd-hero">
<div class="zd-hero-copy">
<div class="zd-badge"><span class="zd-dot"></span>ACM TOSEM · Open-Source Research Showcase</div>
<h2 class="zd-headline">Zero-dialogue multi-agent coding.<span class="zd-headline-accent">Code coordinates itself.</span></h2>
<p class="zd-lead">When multiple AI coding agents work inside the same repository, free-form peer chat drifts behind live edits while pre-write file locks stall parallel progress. <strong>ZDEFC</strong> (<span class="zd-code-pill">Chat = 0</span>) relocates coordination directly into the live repository syntax tree—so concurrent agents ship interdependent features together without merge conflicts.</p>
<div class="zd-cta-row">
<a class="zd-btn zd-btn-primary" href="https://yonganzhang.github.io/ZDEFC/" target="_blank" rel="noopener noreferrer">Explore Interactive Sandbox &rarr;</a>
<a class="zd-btn zd-btn-ghost" href="https://github.com/YonganZhang/ZDEFC" target="_blank" rel="noopener noreferrer">GitHub &amp; Open Code</a>
</div>
</div>
<div class="zd-hero-visual">
<div class="zd-hero-halo" aria-hidden="true"></div>
<img class="zd-mascot-img" src="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/zdefc_mascot.png" width="510" height="432" alt="ZDEFC 3D zero-dialogue coding mascots collaborating silently around a glowing syntax tree">
</div>
</div>
<div class="zd-pillars">
<div class="zd-pillar"><span class="zd-pillar-tag">Lock-Free Writing</span><h3 class="zd-pillar-title">Child-Masked AST-OCC</h3><p>Hashes sibling methods independently so concurrent edits splice into the same file without leases, returning a compact local refresh hint only when two agents touch the exact same function.</p></div>
<div class="zd-pillar"><span class="zd-pillar-tag caramel">Zero-Chat Awareness</span><h3 class="zd-pillar-title">Bounded Frontier Digest</h3><p>Replaces drifting natural-language chatter with a compact signature receipt and one-hop dependency alerts extracted directly from committed syntax trees.</p></div>
<div class="zd-pillar"><span class="zd-pillar-tag mint">Zero-Conflict Sealing</span><h3 class="zd-pillar-title">Barrier &amp; Living Test Guard</h3><p>Holds an early-finishing agent at zero token cost while guarding its passing tests and issuing one targeted repair turn before sealing a single verified snapshot.</p></div>
</div>
<div class="zd-sec-head"><h2 id="zd-video-heading" class="zd-section-title"><span class="zd-section-num">01</span>Watch the Story</h2><span class="zd-sec-sub">Two narrated 1080p short films · English voiceover with bilingual subtitles</span></div>
<div class="zd-video-grid">
<div class="zd-video-shell">
<video controls playsinline preload="none" aria-label="Episode 1: The Idea" poster="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/poster_ep1.jpg">
<source src="https://st.yongan.site/share-bj/zdefc-ep1-en.mp4" type="video/mp4">
Your browser does not support embedded MP4 playback. <a class="zd-link" href="https://st.yongan.site/share-bj/zdefc-ep1-en.mp4" target="_blank" rel="noopener noreferrer">Watch Episode 1 MP4</a>.
</video>
<div class="zd-video-body">
<div class="zd-video-top"><span class="zd-ep-tag">Episode 1 · 4:29</span><a class="zd-link" href="https://st.yongan.site/share-bj/zdefc-ep1-en.mp4" target="_blank" rel="noopener noreferrer">Stream 1080p MP4 &darr;</a></div>
<h3 class="zd-video-title">The Idea: Why Code Should Coordinate Itself</h3>
<p class="zd-video-desc">Why conversational chat and file leases break down in shared repositories, and how biological stigmergy turns committed syntax trees into the message bus.</p>
</div>
</div>
<div class="zd-video-shell">
<video controls playsinline preload="none" aria-label="Episode 2: The Proof" poster="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/poster_ep2.jpg">
<source src="https://st.yongan.site/share-bj/zdefc-ep2-en.mp4" type="video/mp4">
Your browser does not support embedded MP4 playback. <a class="zd-link" href="https://st.yongan.site/share-bj/zdefc-ep2-en.mp4" target="_blank" rel="noopener noreferrer">Watch Episode 2 MP4</a>.
</video>
<div class="zd-video-body">
<div class="zd-video-top"><span class="zd-ep-tag ep2">Episode 2 · 4:17</span><a class="zd-link" href="https://st.yongan.site/share-bj/zdefc-ep2-en.mp4" target="_blank" rel="noopener noreferrer">Stream 1080p MP4 &darr;</a></div>
<h3 class="zd-video-title">The Proof: Conflict-Free Parallel Delivery</h3>
<p class="zd-video-desc">How zero-dialogue coordination generalizes across open-source codebases, unseen holdout tasks, and commercial LLM families without serializing agents.</p>
</div>
</div>
</div>
<div class="zd-sec-head"><h2 class="zd-section-title"><span class="zd-section-num">02</span>How It Works</h2><span class="zd-sec-sub">Live pure-CSS animated signal flow through the ZDEFC runtime harness</span></div>
<div class="zd-flow-card">
<img src="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/overview.svg" width="1200" height="464" alt="ZDEFC zero-dialogue harness flowchart from parallel agent edits through AST-OCC, BOFCQ swarm cues, and barrier test verification to a single joint seal">
<div class="zd-flow-cap"><span><strong>Three-Stage Closed Loop:</strong> Parallel AST slot writes &rarr; bounded repository state cues &rarr; test-guarded joint seal.</span><span>Zero peer messages · Zero pre-write locks</span></div>
</div>
<div class="zd-sec-head"><h2 class="zd-section-title"><span class="zd-section-num">03</span>Visual Showcase</h2><span class="zd-sec-sub">Architecture design, delivery-efficiency frontier, and interactive protocol simulator</span></div>
<div class="zd-gallery">
<div class="zd-fig-card">
<div class="zd-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/fig1_overview.png" width="4170" height="2358" alt="ZDEFC Two-Layer Bio-Inspired Coordination Architecture" loading="lazy"></div>
<div class="zd-fig-body"><div class="zd-fig-kicker">Architecture Overview</div><h3 class="zd-fig-title">Two-Layer Bio-Inspired Environmental Field</h3><p class="zd-fig-desc">Unites a language-agnostic shared-state protocol layer with bio-inspired local dependency trails, bounded snippet pulses, and living regression guards—eliminating peer chat altogether.</p></div>
</div>
<div class="zd-fig-card">
<div class="zd-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/fig2_main_benchmark.png" width="3103" height="1319" alt="Conflict-Free Feature Delivery and Cost-Efficiency Frontier" loading="lazy"></div>
<div class="zd-fig-body"><div class="zd-fig-kicker">Concurrent Delivery &amp; Efficiency</div><h3 class="zd-fig-title">Doubling Conflict-Free Resolution at Lower Token Cost</h3><p class="zd-fig-desc">More than doubles joint feature delivery over conversational multi-agent baselines while eliminating post-barrier merge conflicts and cutting wasted coordination chatter.</p></div>
</div>
<div class="zd-fig-card">
<div class="zd-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/fig3_generalization_and_interleaving.png" width="3315" height="1202" alt="Cross-Repository Generalization and Concurrent Interleaving" loading="lazy"></div>
<div class="zd-fig-body"><div class="zd-fig-kicker">Cross-Repo &amp; Cross-Model Audit</div><h3 class="zd-fig-title">True Parallel Interleaving Without Lock Serialization</h3><p class="zd-fig-desc">Sustains conflict-free integration across diverse open-source repositories, unseen holdout tasks, and DeepSeek, Claude, and Gemini model families without forcing agents into single-file queues.</p></div>
</div>
<div class="zd-fig-card">
<div class="zd-fig-media flush"><a href="https://yonganzhang.github.io/ZDEFC/#walkthrough" target="_blank" rel="noopener noreferrer" aria-label="Open interactive ZDEFC protocol simulator in a new tab"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/interactive_demo_preview.png" width="2880" height="1840" alt="Interactive ZDEFC Protocol Simulator Preview" loading="lazy"></a></div>
<div class="zd-fig-body"><div class="zd-fig-body-row"><div class="zd-fig-body-copy"><div class="zd-fig-kicker">Interactive Companion · Live Sandbox</div><h3 class="zd-fig-title">Step Through Real Coding Clashes in Your Browser</h3><p class="zd-fig-desc">Compare peer chat, pre-write file locks, and zero-dialogue AST splicing side by side across same-file edits, parameter renames, and coupled test suites.</p></div><a class="zd-btn zd-btn-primary" href="https://yonganzhang.github.io/ZDEFC/#walkthrough" target="_blank" rel="noopener noreferrer">Launch Live Simulator &rarr;</a></div></div>
</div>
</div>
</div>
