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
publication: {name: 'ACM Transactions on Software Engineering and Methodology (Under Review)'}
featured: true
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
#member-paper .mp-article-content:has(.zd-wrap)+.mp-detail-figure{display:none}
.zd-wrap{--zd-bg:#ffffff;--zd-surface:#f8fafc;--zd-hero-end:#eff8fb;--zd-border:#e2e8f0;--zd-border-strong:#cbd5e1;--zd-ink:#1d1d1f;--zd-lead:#334155;--zd-muted:#64748b;--zd-teal:#0e7490;--zd-teal-bg:#e3f3f7;--zd-caramel:#a64b2a;--zd-caramel-bg:#fdf0ea;--zd-mint:#137333;--zd-mint-bg:#e6f4ea;--zd-btn-bg:#1d1d1f;--zd-btn-fg:#ffffff;--zd-radius:18px;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Plus Jakarta Sans","Inter","Segoe UI",Roboto,sans-serif;color:var(--zd-ink);line-height:1.65;margin-top:1.5rem}
.dark .zd-wrap{--zd-bg:#0f172a;--zd-surface:#1e293b;--zd-hero-end:#0c2d3e;--zd-border:#334155;--zd-border-strong:#475569;--zd-ink:#f8fafc;--zd-lead:#cbd5e1;--zd-muted:#94a3b8;--zd-teal:#38bdf8;--zd-teal-bg:#0c4a6e;--zd-caramel:#fb923c;--zd-caramel-bg:#3b2113;--zd-mint:#4ade80;--zd-mint-bg:#123120;--zd-btn-bg:#38bdf8;--zd-btn-fg:#0f172a}
@keyframes zdFadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes zdPulse{0%,100%{box-shadow:0 0 0 0 rgba(19,115,51,.38)}50%{box-shadow:0 0 0 6px rgba(19,115,51,0)}}
@keyframes zdShimmer{0%{background-position:0% 50%}100%{background-position:200% 50%}}
.zd-hero{position:relative;background:linear-gradient(145deg,var(--zd-bg) 0%,var(--zd-surface) 62%,var(--zd-hero-end) 100%);border:1px solid var(--zd-border);border-radius:var(--zd-radius);padding:2.2rem 2rem 1.9rem;box-shadow:0 12px 36px rgba(15,23,42,.04);overflow:hidden;animation:zdFadeUp .55s ease-out both}
.zd-hero::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#0e7490,#137333,#a64b2a,#0e7490);background-size:200% 100%;animation:zdShimmer 7s linear infinite}
.zd-badge{display:inline-flex;align-items:center;gap:.5rem;padding:.3rem .85rem;border-radius:999px;background:var(--zd-bg);border:1px solid var(--zd-border-strong);font-size:.76rem;font-weight:600;letter-spacing:.01em;color:var(--zd-ink);margin-bottom:1.1rem}
.zd-dot{width:7px;height:7px;border-radius:50%;background:var(--zd-mint);animation:zdPulse 2.4s infinite}
#member-paper .zd-headline,.zd-headline{font-size:1.58rem !important;font-weight:800 !important;letter-spacing:-.025em !important;line-height:1.22 !important;color:var(--zd-ink) !important;margin:0 0 .75rem !important}
#member-paper .zd-wrap .zd-lead,.zd-wrap .zd-lead{font-size:1.02rem !important;color:var(--zd-lead) !important;margin:0 0 1.45rem !important;max-width:65ch;font-weight:400;line-height:1.62}
.zd-code-pill{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.86em;font-weight:600;background:var(--zd-mint-bg);color:var(--zd-mint);padding:2px 6px;border-radius:6px}
.zd-cta-row{display:flex;flex-wrap:wrap;gap:.7rem;align-items:center}
#member-paper .zd-btn,.zd-btn{display:inline-flex;align-items:center;gap:.45rem;padding:.58rem 1.22rem;border-radius:999px;font-size:.86rem;font-weight:600;text-decoration:none !important;transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease,background .22s ease}
#member-paper .zd-btn-primary,.zd-btn-primary{background:var(--zd-btn-bg) !important;color:var(--zd-btn-fg) !important;box-shadow:0 6px 16px rgba(15,23,42,.14)}
#member-paper .zd-btn-primary:hover,.zd-btn-primary:hover{background:#0e7490 !important;color:#ffffff !important;transform:translateY(-2px);box-shadow:0 10px 24px rgba(14,116,144,.25)}
#member-paper .zd-btn-ghost,.zd-btn-ghost{background:var(--zd-bg) !important;color:var(--zd-ink) !important;border:1px solid var(--zd-border-strong)}
#member-paper .zd-btn-ghost:hover,.zd-btn-ghost:hover{border-color:var(--zd-teal);color:var(--zd-teal) !important;transform:translateY(-2px)}
.zd-pillars{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:1rem;margin:1.5rem 0 2.4rem}
.zd-pillar{background:var(--zd-bg);border:1px solid var(--zd-border);border-radius:16px;padding:1.25rem 1.3rem;transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;animation:zdFadeUp .6s ease-out both}
.zd-pillar:hover{transform:translateY(-3px);border-color:var(--zd-teal);box-shadow:0 12px 28px rgba(15,23,42,.06)}
.zd-pillar-tag{display:inline-block;font-size:.7rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--zd-teal);background:var(--zd-teal-bg);padding:.16rem .58rem;border-radius:999px;margin-bottom:.6rem}
.zd-pillar-tag.caramel{color:var(--zd-caramel);background:var(--zd-caramel-bg)}
.zd-pillar-tag.mint{color:var(--zd-mint);background:var(--zd-mint-bg)}
#member-paper h3.zd-pillar-title,h3.zd-pillar-title{margin:0 0 .38rem !important;font-size:1.02rem !important;font-weight:750 !important;letter-spacing:-.01em !important;color:var(--zd-ink) !important}
#member-paper .zd-wrap .zd-pillar p,.zd-wrap .zd-pillar p{margin:0 !important;font-size:.86rem !important;color:var(--zd-muted) !important;line-height:1.56}
#member-paper h2.zd-section-title,h2.zd-section-title{display:flex;align-items:center;gap:.65rem;font-size:1.18rem !important;font-weight:750 !important;letter-spacing:-.015em !important;color:var(--zd-teal) !important;margin:2.4rem 0 1rem !important;padding-bottom:.5rem;border-bottom:1px solid var(--zd-border)}
.zd-section-num{font-size:.72rem;font-weight:700;color:var(--zd-teal);background:var(--zd-teal-bg);padding:.18rem .5rem;border-radius:6px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
.zd-video-grid{display:grid;grid-template-columns:1fr;gap:1.25rem}
.zd-video-shell{background:var(--zd-bg);border:1px solid var(--zd-border);border-radius:var(--zd-radius);padding:.85rem;box-shadow:0 12px 32px rgba(15,23,42,.05)}
.zd-video-shell video{width:100%;border-radius:12px;display:block;background:#0f172a;aspect-ratio:16/9}
.zd-video-meta{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.5rem;padding:.7rem .4rem .15rem;font-size:.84rem;color:var(--zd-muted)}
.zd-video-meta strong{color:var(--zd-ink);font-weight:700}
#member-paper .zd-link,.zd-link{color:var(--zd-teal) !important;font-weight:600;text-decoration:none}
#member-paper .zd-link:hover,.zd-link:hover{text-decoration:underline}
.zd-flow-card{background:#ffffff;border:1px solid var(--zd-border);border-radius:var(--zd-radius);padding:1rem;overflow-x:auto;-webkit-overflow-scrolling:touch;box-shadow:0 8px 24px rgba(15,23,42,.03)}
.zd-flow-card img,.zd-flow-card svg{display:block;width:100%;min-width:680px;height:auto;margin:0 !important}
.zd-gallery{display:grid;grid-template-columns:1fr;gap:1.35rem}
.zd-fig-card{background:var(--zd-bg);border:1px solid var(--zd-border);border-radius:var(--zd-radius);overflow:hidden;transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}
.zd-fig-card:hover{transform:translateY(-2px);border-color:var(--zd-border-strong);box-shadow:0 16px 36px rgba(15,23,42,.07)}
.zd-fig-media{background:var(--zd-surface);border-bottom:1px solid var(--zd-border)}
.zd-fig-media img{width:100%;height:auto;display:block;margin:0 !important}
.zd-fig-body{padding:1.1rem 1.35rem 1.2rem}
.zd-fig-kicker{font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--zd-caramel);margin-bottom:.25rem}
#member-paper h3.zd-fig-title,h3.zd-fig-title{font-size:1.05rem !important;font-weight:750 !important;letter-spacing:-.01em !important;color:var(--zd-ink) !important;margin:0 0 .32rem !important}
#member-paper .zd-wrap .zd-fig-desc,.zd-wrap .zd-fig-desc{font-size:.87rem !important;color:var(--zd-muted) !important;margin:0 !important;line-height:1.56}
@media (prefers-reduced-motion:reduce){.zd-hero,.zd-hero::before,.zd-dot,.zd-pillar{animation:none !important}.zd-btn,.zd-pillar,.zd-fig-card{transition:none !important}}
</style>

<div class="zd-wrap">
<div class="zd-hero">
<div class="zd-badge"><span class="zd-dot"></span>ACM TOSEM · Open-Source Research Showcase</div>
<h2 class="zd-headline">Zero-dialogue multi-agent coding. Code coordinates itself.</h2>
<p class="zd-lead">When multiple AI coding agents work inside the same repository, free-form peer chat drifts behind live edits while pre-write file locks stall parallel progress. <strong>ZDEFC</strong> (<span class="zd-code-pill">Chat = 0</span>) turns the shared repository syntax tree itself into a silent coordination medium—so concurrent agents ship interdependent features together without merge conflicts.</p>
<div class="zd-cta-row">
<a class="zd-btn zd-btn-primary" href="https://yonganzhang.github.io/ZDEFC/" target="_blank" rel="noopener noreferrer">Explore Interactive Sandbox &rarr;</a>
<a class="zd-btn zd-btn-ghost" href="https://github.com/YonganZhang/ZDEFC" target="_blank" rel="noopener noreferrer">GitHub &amp; Open Code</a>
</div>
</div>
<div class="zd-pillars">
<div class="zd-pillar"><span class="zd-pillar-tag">Lock-Free Writing</span><h3 class="zd-pillar-title">Child-Masked AST-OCC</h3><p>Hashes sibling methods independently so concurrent edits splice into the same file without leases, returning a compact local refresh hint only when two agents touch the exact same function.</p></div>
<div class="zd-pillar"><span class="zd-pillar-tag caramel">Zero-Chat Awareness</span><h3 class="zd-pillar-title">Bounded Frontier Digest</h3><p>Replaces drifting natural-language chatter with a compact signature receipt and one-hop dependency alerts extracted directly from committed syntax trees.</p></div>
<div class="zd-pillar"><span class="zd-pillar-tag mint">Zero-Conflict Sealing</span><h3 class="zd-pillar-title">Barrier &amp; Living Test Guard</h3><p>Holds an early-finishing agent at zero token cost while guarding its passing tests and issuing one targeted repair turn before sealing a single verified snapshot.</p></div>
</div>
<h2 id="zd-video-heading" class="zd-section-title"><span class="zd-section-num">01</span>Watch the Story</h2>
<div class="zd-video-grid">
<div class="zd-video-shell">
<video controls playsinline preload="none" aria-label="Episode 1: The Idea" poster="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/poster_ep1.jpg">
<source src="https://st.yongan.site/share-bj/zdefc-ep1-en.mp4" type="video/mp4">
Your browser does not support embedded MP4 playback. <a class="zd-link" href="https://st.yongan.site/share-bj/zdefc-ep1-en.mp4" target="_blank" rel="noopener noreferrer">Watch Episode 1 MP4</a>.
</video>
<div class="zd-video-meta">
<span><strong>Episode 1 · The Idea (4:29)</strong> — Why chat and file locks break down, and how stigmergy turns live code into the message bus.</span>
<a class="zd-link" href="https://st.yongan.site/share-bj/zdefc-ep1-en.mp4" target="_blank" rel="noopener noreferrer">Stream 1080p MP4 &darr;</a>
</div>
</div>
<div class="zd-video-shell">
<video controls playsinline preload="none" aria-label="Episode 2: The Proof" poster="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/poster_ep2.jpg">
<source src="https://st.yongan.site/share-bj/zdefc-ep2-en.mp4" type="video/mp4">
Your browser does not support embedded MP4 playback. <a class="zd-link" href="https://st.yongan.site/share-bj/zdefc-ep2-en.mp4" target="_blank" rel="noopener noreferrer">Watch Episode 2 MP4</a>.
</video>
<div class="zd-video-meta">
<span><strong>Episode 2 · The Proof (4:17)</strong> — Conflict-free concurrent delivery across twelve open-source codebases and three commercial LLM families.</span>
<a class="zd-link" href="https://st.yongan.site/share-bj/zdefc-ep2-en.mp4" target="_blank" rel="noopener noreferrer">Stream 1080p MP4 &darr;</a>
</div>
</div>
</div>
<h2 class="zd-section-title"><span class="zd-section-num">02</span>How It Works</h2>
<div class="zd-flow-card">
<img src="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/overview.svg" width="1200" height="464" alt="ZDEFC zero-dialogue harness flowchart from parallel agent edits through AST-OCC, BOFCQ swarm cues, and barrier test verification to a single joint seal">
</div>
<h2 class="zd-section-title"><span class="zd-section-num">03</span>Visual Showcase</h2>
<div class="zd-gallery">
<div class="zd-fig-card">
<div class="zd-fig-media"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/fig1_overview.png" width="4170" height="2358" alt="ZDEFC Two-Layer Bio-Inspired Coordination Architecture" loading="lazy"></div>
<div class="zd-fig-body"><div class="zd-fig-kicker">Architecture Overview</div><h3 class="zd-fig-title">Two-Layer Bio-Inspired Environmental Field</h3><p class="zd-fig-desc">Pairs a language-agnostic shared-state protocol layer with bio-inspired local dependency trails, bounded snippet pulses, and living regression guards—eliminating peer chat altogether.</p></div>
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
<div class="zd-fig-media"><a href="https://yonganzhang.github.io/ZDEFC/#walkthrough" target="_blank" rel="noopener noreferrer" aria-label="Open interactive ZDEFC protocol simulator in a new tab"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-zdefc-zero-dialogue-coding/interactive_demo_preview.png" width="2880" height="1840" alt="Interactive ZDEFC Protocol Simulator Preview" loading="lazy"></a></div>
<div class="zd-fig-body"><div class="zd-fig-kicker">Interactive Companion · Click to Launch</div><h3 class="zd-fig-title">Step Through Real Coding Clashes Live in Your Browser</h3><p class="zd-fig-desc">Compare peer chat, pre-write file locks, and zero-dialogue AST splicing side by side across same-file edits, parameter renames, and coupled test suites on the <a class="zd-link" href="https://yonganzhang.github.io/ZDEFC/" target="_blank" rel="noopener noreferrer">Standalone Interactive Website &rarr;</a></p></div>
</div>
</div>
</div>
