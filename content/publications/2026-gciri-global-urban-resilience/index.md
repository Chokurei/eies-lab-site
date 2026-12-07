---
title: 'Global urban infrastructure resilience deficits and capacity bottlenecks'
title_zh: '全球城市基础设施韧性赤字与能力瓶颈'
authors: [zhang-yongan, Yujie Jiang, zhiling-guo, Yuntian Chen, Jinyue Yan]
author_notes: ['', '', 'Corresponding author', 'Corresponding author', 'Corresponding author']
author_notes_zh:
  - ''
  - ''
  - 通讯作者
  - 通讯作者
  - 通讯作者
date: '2026-12-08'
publication_types: ['article-journal']
publication:
  name: 'Nature Sustainability (Under Review)'
  name_zh: 'Nature Sustainability（审稿中）'
featured: true
member_only: true
url_code: 'https://github.com/YonganZhang/global-city-resilience-paper2'
summary: Couples an eight-model large language model Delphi council with multi-hazard physical baselines across all cities worldwide with at least 100,000 residents (~3.3 billion people), uncovering a stark North–South resilience cliff, a global post-disaster recovery blind spot, and a scale-driven bottleneck shift toward physical absorption in megacities.
summary_zh: 将八模型大语言模型德尔菲议会与多灾种局地物理基线相耦合，系统评估全球所有十万人口以上城市（覆盖约 33 亿人口）的基础设施韧性，揭示了南北中等收入断崖、全球普遍存在的灾后恢复盲区，以及超大城市向吸收能力转移的规模驱动瓶颈规律。
tags: [Urban infrastructure resilience, LLM Delphi council, Capacity bottlenecks, North-South divide, SDG 11]
tags_zh:
  - 城市基础设施韧性
  - 大语言模型德尔菲议会
  - 能力瓶颈转移
  - 南北韧性鸿沟
  - 可持续发展目标 11
links:
  - type: code
    label: GitHub Repository & Open Data
    label_zh: GitHub 开源仓库与数据
    url: https://github.com/YonganZhang/global-city-resilience-paper2
image:
  caption: 'Global urban infrastructure resilience framework and spatial landscape across all cities worldwide with at least 100,000 residents.'
  caption_zh: 全球十万人口以上城市基础设施韧性评估框架与空间格局总览。
body_zh: |-
  <style>
  #member-paper .mp-article-content:has(.gciri-wrap)+.mp-detail-figure{display:none}
  .gciri-wrap{--g-bg:#ffffff;--g-surface:#f8fafc;--g-border:#e2e8f0;--g-ink:#0f172a;--g-lead:#334155;--g-muted:#64748b;--g-accent:#0284c7;--g-teal:#0d9488;--g-coral:#c2413b;--g-radius:18px;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","PingFang SC","Noto Sans SC","Inter",sans-serif;color:var(--g-ink);line-height:1.68;margin-top:1.4rem}
  .dark .gciri-wrap{--g-bg:#0f172a;--g-surface:#1e293b;--g-border:#334155;--g-ink:#f8fafc;--g-lead:#cbd5e1;--g-muted:#94a3b8;--g-accent:#38bdf8;--g-teal:#2dd4bf;--g-coral:#fb7185}
  .gciri-hero{background:linear-gradient(145deg,var(--g-bg) 0%,var(--g-surface) 100%);border:1px solid var(--g-border);border-radius:var(--g-radius);padding:2rem;margin-bottom:1.5rem}
  #member-paper .gciri-h2,.gciri-h2{font-size:1.5rem !important;font-weight:800 !important;color:var(--g-ink) !important;margin:0 0 .7rem !important;line-height:1.3 !important}
  #member-paper .gciri-p,.gciri-p{font-size:.98rem !important;color:var(--g-lead) !important;margin:0 0 .9rem !important;line-height:1.7 !important}
  .gciri-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem;margin:1.2rem 0 1.6rem}
  .gciri-card{background:var(--g-surface);border:1px solid var(--g-border);border-radius:14px;padding:1.2rem}
  .gciri-tag{display:inline-block;font-size:.75rem;font-weight:700;color:var(--g-accent);margin-bottom:.4rem}
  .gciri-card h3{font-size:1.05rem !important;font-weight:700 !important;margin:0 0 .45rem !important;color:var(--g-ink) !important}
  .gciri-fig{margin:1.4rem 0;border:1px solid var(--g-border);border-radius:14px;overflow:hidden;background:var(--g-bg)}
  .gciri-fig img{width:100%;display:block}
  .gciri-cap{padding:.75rem 1rem;font-size:.86rem;color:var(--g-muted);border-top:1px solid var(--g-border)}
  </style>
  <div class="gciri-wrap">
  <div class="gciri-hero">
  <h2 class="gciri-h2">穿透国家均值：揭示全球城市的真实韧性赤字与能力瓶颈</h2>
  <p class="gciri-p">现有国际韧性指数多停留在国家尺度，精细化工程模型又受限于发展中城市缺失的市政管网台账。本研究构建全球城市基础设施韧性指数（GCIRI），以八模型大语言模型德尔菲议会耦合局地多灾种物理基线，首次在统一标尺下刻画全球所有十万人口以上城市（约 33 亿居民）的吸收、响应与恢复三项能力。</p>
  </div>
  <div class="gciri-grid">
  <div class="gciri-card"><span class="gciri-tag">核心发现 01</span><h3>南北鸿沟与中等收入断崖</h3><p class="gciri-p">全球近半数城市处于低韧性水平，波及 12 亿居民（几乎全部位于全球南方）；城市韧性在发展缓冲失效的中等收入区间呈现断崖式下跌，而非平滑递减。</p></div>
  <div class="gciri-card"><span class="gciri-tag">核心发现 02</span><h3>全球恢复盲区与超大城市倒置</h3><p class="gciri-p">打破“重物理加固”的传统认知，超六成城市以灾后恢复能力为最弱短板；但在千万级超大城市中，瓶颈反转至物理与社会吸收能力，凸显分规模治理的紧迫性。</p></div>
  <div class="gciri-card"><span class="gciri-tag">核心发现 03</span><h3>六类韧性模式与精准治理</h3><p class="gciri-p">结合综合韧性与三项能力结构划分六类单调典型模式（P1–P6），区分能力支撑型与低灾缓冲型城市，直接为 SDG 11 与国际适应融资提供可落地的城市级优先清单。</p></div>
  </div>
  <div class="gciri-fig"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-gciri-global-urban-resilience/featured.png" alt="GCIRI Global Overview"><div class="gciri-cap">图 1 · 全球城市基础设施韧性评估框架与多维度空间格局。</div></div>
  <div class="gciri-fig"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-gciri-global-urban-resilience/fig5.png" alt="Six Urban Resilience Archetypes"><div class="gciri-cap">图 2 · 面向定向治理的全球六类城市韧性典型模式（P1–P6）分布与结构特征。</div></div>
  </div>
---

<style>
#member-paper .mp-article-content:has(.gciri-wrap)+.mp-detail-figure{display:none}
.gciri-wrap{--g-bg:#ffffff;--g-surface:#f8fafc;--g-border:#e2e8f0;--g-ink:#0f172a;--g-lead:#334155;--g-muted:#64748b;--g-accent:#0284c7;--g-teal:#0d9488;--g-coral:#c2413b;--g-radius:18px;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter",sans-serif;color:var(--g-ink);line-height:1.68;margin-top:1.4rem}
.dark .gciri-wrap{--g-bg:#0f172a;--g-surface:#1e293b;--g-border:#334155;--g-ink:#f8fafc;--g-lead:#cbd5e1;--g-muted:#94a3b8;--g-accent:#38bdf8;--g-teal:#2dd4bf;--g-coral:#fb7185}
.gciri-hero{background:linear-gradient(145deg,var(--g-bg) 0%,var(--g-surface) 100%);border:1px solid var(--g-border);border-radius:var(--g-radius);padding:2rem;margin-bottom:1.5rem}
#member-paper .gciri-h2,.gciri-h2{font-size:1.5rem !important;font-weight:800 !important;color:var(--g-ink) !important;margin:0 0 .7rem !important;line-height:1.3 !important}
#member-paper .gciri-p,.gciri-p{font-size:.98rem !important;color:var(--g-lead) !important;margin:0 0 .9rem !important;line-height:1.7 !important}
.gciri-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem;margin:1.2rem 0 1.6rem}
.gciri-card{background:var(--g-surface);border:1px solid var(--g-border);border-radius:14px;padding:1.2rem}
.gciri-tag{display:inline-block;font-size:.75rem;font-weight:700;color:var(--g-accent);margin-bottom:.4rem}
.gciri-card h3{font-size:1.05rem !important;font-weight:700 !important;margin:0 0 .45rem !important;color:var(--g-ink) !important}
.gciri-fig{margin:1.4rem 0;border:1px solid var(--g-border);border-radius:14px;overflow:hidden;background:var(--g-bg)}
.gciri-fig img{width:100%;display:block}
.gciri-cap{padding:.75rem 1rem;font-size:.86rem;color:var(--g-muted);border-top:1px solid var(--g-border)}
</style>
<div class="gciri-wrap">
<div class="gciri-hero">
<h2 class="gciri-h2">Beyond national averages: mapping urban resilience deficits and capacity bottlenecks worldwide</h2>
<p class="gciri-p">Global resilience indices stop at national averages, whereas site-specific engineering models require municipal asset ledgers absent across most developing cities. The Global City Infrastructure Resilience Index (GCIRI) couples an eight-model large language model Delphi council with local multi-hazard baselines to evaluate absorptive, response and restorative capacities across all cities worldwide with at least 100,000 residents (~3.3 billion people).</p>
</div>
<div class="gciri-grid">
<div class="gciri-card"><span class="gciri-tag">Discovery 01</span><h3>North–South divide & middle-income cliff</h3><p class="gciri-p">Nearly half of global cities are low-resilience, exposing 1.20 billion residents almost exclusively in the Global South, with resilience plunging across a middle-income cliff rather than declining smoothly.</p></div>
<div class="gciri-card"><span class="gciri-tag">Discovery 02</span><h3>Recovery blind spot & megacity shift</h3><p class="gciri-p">Contrary to physical-hardening assumptions, post-disaster restoration is the weakest capacity in over 60% of cities, yet urban scale shifts binding bottlenecks to physical absorption in megacities.</p></div>
<div class="gciri-card"><span class="gciri-tag">Discovery 03</span><h3>Six archetypes for targeted governance</h3><p class="gciri-p">Six monotonic archetypes (P1–P6) separate capacity-backed from hazard-buffered cities, guiding targeted SDG 11 investments and concessional adaptation finance.</p></div>
</div>
<div class="gciri-fig"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-gciri-global-urban-resilience/featured.png" alt="GCIRI Global Overview"><div class="gciri-cap">Fig. 1 · Global urban infrastructure resilience assessment framework and spatial landscape.</div></div>
<div class="gciri-fig"><img src="https://chokurei.github.io/eies-lab-site/publications/2026-gciri-global-urban-resilience/fig5.png" alt="Six Urban Resilience Archetypes"><div class="gciri-cap">Fig. 2 · Six monotonic urban resilience archetypes (P1–P6) guiding targeted municipal governance.</div></div>
</div>
