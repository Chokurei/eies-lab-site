---
title: Terrain-aware end-to-end deep learning for temporally flexible rooftop photovoltaic potential assessment
authors:
- xu-jian
- zhiling-guo
- dong-kechuan
- liu-xuanyu
- Qing Yu
- Jia Zhang
- Jinyue Yan
author_notes:
- ''
- Corresponding author
- ''
- ''
- ''
- ''
- Corresponding author
author_notes_zh:
- ''
- 通讯作者
- ''
- ''
- ''
- ''
- 通讯作者
date: '2026-10-29'
publication_types:
- article-journal
publication:
  name: Applied Energy, 427, 128986
summary: Terrain, rooftop form and weather sequences are combined in a model trained in Hong Kong and tested in Shenzhen without local retraining.
summary_zh: 联合地形、屋顶形态和气象序列，在香港训练后直接迁移到深圳检验。
tags:
- Rooftop PV
tags_zh:
- 屋顶光伏
hugoblox:
  ids:
    doi: 10.1016/j.apenergy.2026.128986
image:
  source_figure: 4
  caption: 'Original Fig. 4 (PDF p. 10). Zero-shot transfer to Shenzhen: reference and predicted rooftop yields across time windows (author manuscript).'
  caption_zh: 原文图 4（PDF 第 10 页）。作者稿中的深圳零样本迁移检验：比较多个时段下的参考值与屋顶预测值。
  alt: 'Zero-shot transfer to Shenzhen: reference and predicted rooftop yields across time windows (author manuscript).'
  alt_zh: 作者稿中的深圳零样本迁移检验：比较多个时段下的参考值与屋顶预测值。
result_figure:
  file: result.jpg
  caption: Original Fig. 8 (PDF p. 14). The same building can receive different yield estimates when surrounding terrain is included. The difference is spatially structured rather than
    a uniform citywide correction.
  caption_zh: 原文图 8（PDF 第 14 页）。在同一栋建筑上，是否计入周边地形会改变发电估计。这种差异随空间位置而变，不是全市统一加减一个修正值。
body_zh: |-
  ## 在香港训练的屋顶模型，能直接用于深圳吗？

  网络以光线追踪仿真为参照，从地表模型读取建筑与地形，从气象序列读取评估时段，输出屋顶网格的累计发电量，而不是给整座城市乘一个年度系数。

  ## 研究发现

  香港至深圳的迁移实验没有用深圳标签重新训练模型。较长时段会平滑一部分短期变化，但近处建筑与复杂地形仍会改变屋顶之间的相对优劣。

  ## 地形影响不是全市统一的修正系数

  作者稿报告，香港 360 天窗口的平均绝对相对误差为 1.0%；直接迁移到深圳后，各测试时段为 3.70%–5.18%。这里对照的是仿真给出的发电量，不是运行电站的电表读数。
deep_dive:
  metric: 3.70–5.18%
  metric_label: Shenzhen transfer MARE across tested windows (author manuscript)
  metric_label_zh: 深圳跨时段迁移平均绝对相对误差（作者稿）
  evidence_title: Separating time-window and terrain effects
  evidence_title_zh: 把时段误差与地形影响分开看
  primary_reading: Separate the time-window comparison from the spatial error map. A long accumulation period can reduce the effect of timing errors while a cluster of roofs next to
    a ridge remains difficult across windows.
  primary_reading_zh: 把不同时段的总体误差与空间误差图分开看。较长累计期可以减弱时刻偏差的影响，但山脊旁的一组屋顶仍可能在多个窗口下都难以预测。
  result_reading: Compare results for the same roof with and without terrain rather than comparing two different neighbourhoods. Fixing the building makes it possible to isolate the
    part of the estimated difference associated with its topographic setting.
  result_reading_zh: 固定同一个屋顶，比较计入与忽略地形的结果，而不是比较两个不同街区。这样才能把估计差异中与地形环境有关的部分区分出来。
  scope: Reference generation comes from ray tracing and PV modelling rather than electricity meters. The transfer test measures reproduction of the simulated signal; it does not validate
    operational losses such as downtime or soiling.
  scope_zh: 发电参照来自光线追踪和光伏模型，并非电表读数。迁移结果检验的是模拟信号能否复现，不等于已验证停机、积灰等运行损失。
---

## Can a rooftop model trained in Hong Kong work in Shenzhen?

The network learns from ray-tracing simulations. A surface model captures both buildings and terrain; a weather sequence specifies the assessment window. The output is cumulative generation on roof cells, not a single annual coefficient assigned to the whole city.

## What the study found

In the Hong Kong–Shenzhen transfer experiment, predictions were tested without retraining on Shenzhen labels. Longer windows smooth some short-term variation, but nearby obstructions and complex terrain still change which roofs appear attractive.

## Terrain is not a citywide adjustment factor

The author manuscript reports a 1.0% mean absolute relative error for the Hong Kong 360-day test. Shenzhen transfer errors range from 3.70% to 5.18% across the tested windows. These comparisons use simulation-derived generation as the reference, not metered output from operating systems.
