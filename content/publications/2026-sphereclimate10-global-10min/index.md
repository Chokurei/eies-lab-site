---
title: 'Global 10-minute meteorological benchmark and spherical generative downscaling for renewable energy'
authors: [zhang-yongan, zhiling-guo, Yuntian Chen, Zhenzhong Zeng, Yizheng Li, deng-ruizhe, Jinyue Yan]
date: '2026-12-01'
publication_types: ['article']
publication: {name: 'Scientific Data (Under Review)'}
featured: true
summary: Harmonizes 93.24 million native 10-minute observations across 477 global stations and introduces SphereClimate-10, a pole-free spherical generative downscaling engine that ranks first across 58,320 blind global grid cells while guaranteeing zero nocturnal solar leakage.
summary_zh: 首次整编覆盖全球 477 个台站、7 大国际观测网的 9,324 万条原生 10 分钟气象实测基准，并提出无极点球面物理引导生成模型 SphereClimate-10，在 58,320 个全球盲测格点全面领先 8 大主流模型，同时保证夜间太阳辐射严格零泄漏。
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
    url: https://yonganzhang.github.io/SphereClimate-10/
  - type: code
    label: GitHub & Code Ocean Capsule
    url: https://github.com/YonganZhang/SphereClimate-10
  - type: dataset
    label: Figshare Dataset (Reserved DOI)
    url: https://doi.org/10.6084/m9.figshare.35232337
  - type: video
    label: 1080p Explainer Video (EN / Bilingual Subtitles)
    url: https://github.com/YonganZhang/SphereClimate-10/releases/download/v1.0.0/sphereclimate10-logic-1080p.mp4
image:
  caption: 'Overview of GlobalMet-10-Obs, the SphereClimate-10 spherical generative downscaling engine, and GlobalMet-10-Rec.'
  caption_zh: GlobalMet-10-Obs 全球台站基准、SphereClimate-10 球面物理生成降尺度引擎与 GlobalMet-10-Rec 全球重建总览。
---

### Why Sub-Hourly Global Meteorology Matters

Modern renewable power grids are balanced on 5-to-15-minute settlement cycles, where passing cumulus clouds trigger **>300 W/m²** solar plunges and boundary-layer gusts sweep wind turbines across their cubic power curve. Yet global hourly weather archives (ERA5, MERRA-2, NOAA GFS) erase **over 70%** of these rapid 10-minute ramps.

---

### Core Scientific Breakthroughs

1. **GlobalMet-10-Obs (477 Stations · 93.24M Native 10-Min Observations)** — Harmonizes seven international ground and marine networks into a CF-1.8 Open-Core archive with five-bit non-destructive quality control and WRMC-compliant BSRN DOI retrieval.
2. **SphereClimate-10 (Pole-Free Spherical Generative Engine)** — Couples an icosahedral spherical graph backbone, frozen climate-topographic conditioning (`Bi-FiLM`), an analytical clear-sky Brownian bridge, and a calibrated two-step Heun flow, guaranteeing **0.00 W/m² nocturnal solar leakage** and ranking **#1 globally across 9 models** (`0.02050` macro-NMAE across 58,320 blind cells).
3. **GlobalMet-10-Rec & Renewable Grid Impact** — Reconstructs global 1° × 1° 10-minute fields from public-domain NOAA GFS forecasts, mapping terrestrial solar PV and offshore wind ramping hotspots worldwide.

---

### Visual Highlights

![Global Spatial Generalization](fig2_global_error.png)
*Global blind generalization across 58,320 held-out 1° × 1° cells, cutting error by up to 34.4% over linear interpolation across extreme terrains.*

![Global 10-Minute Solar PV and Wind Power Ramping](fig4_pv_wind.png)
*Global 10-minute solar photovoltaic (land-masked) and wind power ramping geography derived from GlobalMet-10-Rec.*

![Interactive Global Error Map](global_arena_preview.png)
*Explore real 9-model global error rankings for any 1° × 1° location on Earth on our [Live Interactive Website](https://yonganzhang.github.io/SphereClimate-10/#global-map).*

---

### Open-Science Ecosystem

| Resource | Description | Link |
| :--- | :--- | :--- |
| **Interactive Website** | Real 58,320-cell global error map, 10-min clear-sky sandbox, extreme-case comparison & 1080p video | [yonganzhang.github.io/SphereClimate-10](https://yonganzhang.github.io/SphereClimate-10/) |
| **Code & Compute Capsule** | MIT-licensed codebase, frozen weights, and offline CPU-verified Code Ocean capsule | [github.com/YonganZhang/SphereClimate-10](https://github.com/YonganZhang/SphereClimate-10) |
| **Static Archival Dataset** | Permanent reserved Figshare DOI (`GlobalMet-10-Obs`, `GlobalMet-10-Rec`, evaluation receipts) | [doi.org/10.6084/m9.figshare.35232337](https://doi.org/10.6084/m9.figshare.35232337) |
| **1080p Explainer Video** | English voiceover with EN/ZH bilingual subtitles walking through the full research logic | [Watch / Download 1080p MP4](https://github.com/YonganZhang/SphereClimate-10/releases/download/v1.0.0/sphereclimate10-logic-1080p.mp4) |
