---
title: Spatiotemporal feature encoded deep learning method for rooftop PV potential assessment
authors:
- xu-jian
- zhiling-guo
- Qing Yu
- dong-kechuan
- tan-hongjun
- Haoran Zhang
- Jinyue Yan
author_notes:
- ''
- Corresponding author
- Corresponding author
- ''
- ''
- ''
- ''
author_notes_zh:
- ''
- 通讯作者
- 通讯作者
- ''
- ''
- ''
- ''
date: '2025-05-25'
publication_types:
- article-journal
publication:
  name: Applied Energy, 394, 126171
hugoblox:
  ids:
    doi: 10.1016/j.apenergy.2025.126171
summary: The study reports 89.23% mean IoU for shading and 2.85% annual mean absolute percentage error for generation potential, at about 158 times the simulation speed.
summary_zh: 遮挡预测的平均交并比为 89.23%，年发电潜力的平均绝对百分比误差为 2.85%，速度约为仿真的 158 倍。
tags:
- Solar energy
- Deep learning
- Urban energy
tags_zh:
- 太阳能
- 深度学习
- 城市能源
image:
  source_figure: 8
  caption: Original Fig. 8 (PDF p. 9). Monthly and hourly views of Region B show why a single rooftop map is not enough.
  caption_zh: 原文图 8（PDF 第 9 页）。区域 B 的逐月与逐时分布说明，一张静态图不足以描述屋顶潜力。
  alt: Monthly and hourly views of Region B show why a single rooftop map is not enough.
  alt_zh: 区域 B 的逐月与逐时分布说明，一张静态图不足以描述屋顶潜力。
body_zh: |-
  ## 跟踪街区里不断移动的屋顶阴影

  上午有阴影的屋面在中午未必仍被遮挡。模型联合编码街区空间结构和随时间变化的太阳特征，先预测屋面遮挡，再据此估算不同时间窗口的发电潜力。

  ## 研究发现

  遮挡预测的平均交并比为 89.23%，年发电潜力的平均绝对百分比误差为 2.85%，速度约为仿真的 158 倍。前者检查阴影位置，后者检查全年电量，不能把它们当成同一个准确率。
result_figure:
  file: result.jpg
  caption: Original Fig. 9 (PDF p. 10). Annual rooftop potential and the spatial context of building density in Futian.
  caption_zh: 原文图 9（PDF 第 10 页）。福田区屋顶年潜力与建筑密度、空间布局对照。
deep_dive:
  metric: 2.85%
  metric_label: Annual generation-potential MAPE in the evaluation
  metric_label_zh: 评估中年发电潜力的平均绝对百分比误差
  evidence_title: From a moving shadow to an annual map
  evidence_title_zh: 从移动的阴影到全年资源图
  primary_reading: The monthly and hourly panels answer different questions. An hourly panel reveals when a shadow crosses a roof; aggregation shows whether that event materially changes
    energy over the month.
  primary_reading_zh: 月度与逐时图回答不同问题。逐时图展示阴影何时穿过屋面；把这些时刻累积起来，才能看出它是否显著改变整月能量。
  result_reading: Compare dense and open blocks on the annual map, then return to the hourly plots. The maps locate differences, while the temporal views help distinguish a persistent
    obstruction from a short-lived shadow.
  result_reading_zh: 先比较年潜力图中的密集街区与开阔街区，再回看逐时图。空间图告诉我们差异在哪里，时间图帮助区分持久遮挡与短暂阴影。
  scope: Good annual agreement can hide compensating errors at particular hours. A decision about peak demand or a short supply window needs validation at that time scale, not only the
    annual score.
  scope_zh: 年度结果吻合，可能掩盖不同时刻互相抵消的误差。若决策关注用电尖峰或短时供能，就必须在对应时标验证，不能只看年误差。
---

## Following a moving shadow across a city block

A shadow cast in the morning does not tell us whether the same roof is usable at noon. The model encodes both spatial structure and time-dependent solar features, predicts shaded regions, and uses these maps to estimate rooftop generation.

## What the study found

The study reports 89.23% mean IoU for shading and 2.85% annual mean absolute percentage error for generation potential, at about 158 times the simulation speed. The annual error and the shading metric test two different steps of the workflow.
