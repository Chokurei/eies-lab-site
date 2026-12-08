---
title: Data-driven prediction of fine-grained facade solar irradiance for urban PV potential assessment
authors:
- dong-kechuan
- zhiling-guo
- Qing Yu
- xu-jian
- Jinyue Yan
author_notes:
- ''
- Corresponding author
- ''
- ''
- ''
author_notes_zh:
- ''
- 通讯作者
- ''
- ''
- ''
date: '2025-11-19'
publication_types:
- article-journal
publication:
  name: Applied Energy, 403, 127009
summary: Against the simulation reference, mean absolute error was 8.15 W/m² and mean relative error was 4.63%, with speedups up to 48.23 times.
summary_zh: 对照物理仿真，平均绝对误差为 8.15 W/m²，平均相对误差为 4.63%，最高加速 48.23 倍。
tags:
- Facade PV
tags_zh:
- 立面光伏
hugoblox:
  ids:
    doi: 10.1016/j.apenergy.2025.127009
image:
  source_figure: 4
  caption: Original Fig. 4 (PDF p. 9). Reference simulations and predictions on representative facade grids.
  caption_zh: 原文图 4（PDF 第 9 页）。代表性网格上的仿真参考值与立面预测值对照。
  alt: Reference simulations and predictions on representative facade grids.
  alt_zh: 代表性网格上的仿真参考值与立面预测值对照。
body_zh: |-
  ## 不再逐条追踪光线，怎样估算立面辐照？

  SolarCViT 使用物理仿真生成的样本，把城市几何和太阳条件映射到各个立面的辐照度。训练完成后，可以直接预测空间分布，无需对每个位置重新运行完整的遮挡计算。

  ## 研究发现

  对照物理仿真，平均绝对误差为 8.15 W/m²，平均相对误差为 4.63%，最高加速 48.23 倍。文中深圳算例给出的是部署潜力，不能当作电表记录的实发电量。
result_figure:
  file: result.jpg
  caption: Original Fig. 9 (PDF p. 13). SolarCViT versus an orientation-only irradiance baseline.
  caption_zh: 原文图 9（PDF 第 13 页）。SolarCViT 与仅按立面朝向估算的基线对照。
deep_dive:
  metric: 8.15 W/m²
  metric_label: Mean absolute irradiance error against simulation
  metric_label_zh: 相对仿真的平均绝对辐照度误差
  evidence_title: Does geometry add information beyond orientation?
  evidence_title_zh: 知道朝向以后，几何还提供什么信息？
  primary_reading: Compare the irradiance pattern on the same facade, not just the neighbourhood mean. A prediction can reproduce the average while placing a deep shadow on the wrong
    floor.
  primary_reading_zh: 比较同一立面的辐照分布，而不仅是街区平均值。即使总体平均正确，模型仍可能把一片深阴影预测到错误的楼层。
  result_reading: 'The orientation-only estimate is a useful control: if two walls face the same direction but have different neighbours, it cannot resolve the difference in shading.
    Hourly, monthly and facade-level errors test whether the geometry-aware model recovers that missing variation.'
  result_reading_zh: 朝向基线是有意义的对照：两面墙朝向相同、周边建筑不同，单看朝向就无法区分遮挡。逐时、逐月和单立面的误差分别检验，加入几何信息后能否找回这部分变化。
  scope: The reported acceleration is relative to the tested physics-based simulation. It does not include field surveys or establish that every predicted surface can be equipped with
    PV.
  scope_zh: 加速倍数相对于文中受测的物理仿真，不包含现场勘测时间，也不能证明预测的每个表面均可实际铺设组件。
---

## Estimating facade sunlight without tracing every ray

SolarCViT learns from physics-based simulations that pair urban geometry and sun conditions with irradiance on individual facades. Once trained, it predicts the distribution directly rather than repeating the full shading calculation at each location.

## What the study found

Against the simulation reference, mean absolute error was 8.15 W/m² and mean relative error was 4.63%, with speedups up to 48.23 times. The Shenzhen generation estimate is a deployment potential, not recorded electricity production.
