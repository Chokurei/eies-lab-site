---
title: 'Instantaneous urban facade PV potential assessment: An end-to-end deep learning framework for arbitrary planning horizons'
authors:
- dong-kechuan
- zhiling-guo
- Qing Yu
- xu-jian
- liu-xuanyu
- Jinyue Yan
author_notes:
- ''
- Corresponding author
- ''
- ''
- ''
- ''
author_notes_zh:
- ''
- 通讯作者
- ''
- ''
- ''
- ''
date: '2026-01-28'
publication_types:
- article-journal
publication:
  name: Applied Energy, 409, 127357
summary: For the Hong Kong domain, an annual assessment took 33.79 seconds with a mean relative error of 5.56% against the reference.
summary_zh: 在香港研究区，全年评估耗时 33.79 秒，相对参考结果的平均相对误差为 5.56%。
tags:
- Facade PV
tags_zh:
- 立面光伏
hugoblox:
  ids:
    doi: 10.1016/j.apenergy.2026.127357
image:
  source_figure: 5
  caption: Original Fig. 5 (PDF p. 10). Spatial validation of predicted generation against the physics-based reference.
  caption_zh: 原文图 5（PDF 第 10 页）。预测结果与物理参考结果的空间对照。
  alt: Spatial validation of predicted generation against the physics-based reference.
  alt_zh: 预测结果与物理参考结果的空间对照。
body_zh: |-
  ## 评估周期变了，不必把全年仿真重跑一遍

  模型把建筑空间特征、可变长度的气象序列和组件规格分别编码后融合。使用者可以换一个规划时段，不必为短周期和全年分别设计网络。

  ## 研究发现

  在香港研究区，全年评估耗时 33.79 秒，相对参考结果的平均相对误差为 5.56%。高产立面集中在有限面积内，因此筛选具体墙面比把所有立面等量纳入更有意义。
result_figure:
  file: result.jpg
  caption: Original Fig. 12 (PDF p. 17). Facade selection under a high-efficiency scenario versus using all walls.
  caption_zh: 原文图 12（PDF 第 17 页）。高效率立面优选情景与全部墙面利用情景的比较。
deep_dive:
  metric: 33.79 s
  metric_label: Annual inference for the tested Hong Kong domain
  metric_label_zh: 香港研究区一次全年推理用时
  evidence_title: Trading coverage for generation
  evidence_title_zh: 用多少立面，换多少电量？
  primary_reading: Inspect the residuals alongside the reference and predicted surfaces. A good city total can coexist with errors concentrated on particular walls; those errors matter
    when choosing an installation site.
  primary_reading_zh: 把残差与参考、预测立面并排看。全市电量可以很接近，误差却仍可能集中在少数墙面；当目标是选择安装位置时，这些局部误差尤其重要。
  result_reading: Read area and energy together. The high-efficiency scenario yields 3.2 TWh on 9.2% area coverage; it uses less surface than the all-walls scenario but does not deliver
    the same total electricity. Efficiency and maximum supply are different objectives.
  result_reading_zh: 把面积和电量一起读：高效率方案在 9.2% 面积覆盖下对应 3.2 TWh。它比全墙面铺设更省面积，但总电量并不相同；单位面积效率与最大总供给是两种目标。
  scope: The timing describes model inference, not the time needed to collect city geometry or implement a project. The deployment comparison is a scenario based on predicted yields,
    not measured output from installed systems.
  scope_zh: 这里的耗时指模型推理，不含收集城市几何数据和项目实施的时间。部署比较是基于预测产出的情景，不是已建系统的实发电量。
---

## A facade estimate for the planning window you actually need

The network combines spatial features of buildings, a variable-length weather sequence and module specifications. A planner can ask about a short period or a full year without redesigning the network for each duration.

## What the study found

For the Hong Kong domain, an annual assessment took 33.79 seconds with a mean relative error of 5.56% against the reference. The study also found that high-yield surfaces concentrate in a small share of facade area, making selection more useful than treating every wall equally.
