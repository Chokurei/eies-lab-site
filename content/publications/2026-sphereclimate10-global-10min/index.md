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

Hourly global weather archives erase over 70% of the violent 10-minute solar cloud-edge drops and wind-gust ramps that destabilize modern renewable power grids. **GlobalMet-10** and **SphereClimate-10** close this global sub-hourly resolution gap through three open-science pillars:

1. **GlobalMet-10-Obs**: Harmonizes 93.24 million native 1-to-10-minute observations across 477 stations from 7 international networks with CF-1.8 compliance and five-bit non-destructive quality control.
2. **SphereClimate-10**: Couples a pole-free icosahedral spherical graph network, climate-geographic semantic conditioning, an analytical clear-sky Brownian bridge, and a calibrated two-step Heun flow—ranking #1 across 58,320 blind global cells (`0.02050` NMAE) with strict `0.00 W/m²` nocturnal solar leakage.
3. **Interactive Open-Science Ecosystem**: Explore real 9-model global error comparisons on our [Interactive Website](https://yonganzhang.github.io/SphereClimate-10/), run our [GitHub & Code Ocean Capsule](https://github.com/YonganZhang/SphereClimate-10), watch the [1080p Research-Logic Video](https://github.com/YonganZhang/SphereClimate-10/releases/download/v1.0.0/sphereclimate10-logic-1080p.mp4), or cite the [Figshare Archival Deposit](https://doi.org/10.6084/m9.figshare.35232337).
