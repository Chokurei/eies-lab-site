---
title: Enhancing PV panel segmentation in remote sensing images with constraint refinement modules
authors:
- tan-hongjun
- zhiling-guo
- Haoran Zhang
- Qi Chen
- Zhenjia Lin
- Yuntian Chen
- Jinyue Yan
author_notes:
- ''
- Corresponding author
- ''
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
- ''
date: '2023-08-18'
publication_types:
- article-journal
publication:
  name: Applied Energy
summary: Applied to four initial segmentation modules, refinement improved overlap with the reference masks by up to 7.44%; the best model reached an IoU of 74.66%.
summary_zh: 在四种初始分割模块上，细化后的交并比最多提高 7.44%，最优模型达到 74.66%。
tags:
- PV mapping
tags_zh:
- 光伏制图
hugoblox:
  ids:
    doi: 10.1016/j.apenergy.2023.121757
image:
  source_figure: 11
  caption: Original Fig. 11 (PDF p. 8). Side-by-side examples show what changes when the colour constraint is applied.
  caption_zh: 原文图 11（PDF 第 8 页）。并排示例展示加入颜色约束前后，哪些区域不再被误判为组件。
  alt: Side-by-side examples show what changes when the colour constraint is applied.
  alt_zh: 并排示例展示加入颜色约束前后，哪些区域不再被误判为组件。
body_zh: |-
  ## 用颜色和形状纠正光伏边界

  深色屋面可能与光伏组件外观相似。研究没有推倒重练分割模型，而是在初步预测后加入细化模块：颜色用于排除容易混淆的区域，多层形状目标用于纠正边缘。

  ## 研究发现

  在四种初始分割模块上，细化后的交并比最多提高 7.44%，最优模型达到 74.66%。它衡量的是预测轮廓与标注的重合程度，不是发电量预测误差。
result_figure:
  file: result.jpg
  caption: Original Fig. 15 (PDF p. 10). Irregular panel boundaries before and after shape refinement.
  caption_zh: 原文图 15（PDF 第 10 页）。加入形状约束前后，不规则组件边缘的对比。
deep_dive:
  metric: 74.66%
  metric_label: Best panel-mask overlap in the comparison
  metric_label_zh: 对比中最佳组件掩膜交并比
  evidence_title: Colour errors versus shape errors
  evidence_title_zh: 颜色误判与形状误差有何不同？
  primary_reading: In the colour example, hold the image and the initial segmentation fixed. The useful change is the removal of roof pixels that resemble panels, not simply a smaller
    predicted mask.
  primary_reading_zh: 在颜色约束示例中，固定同一幅输入影像和初始分割。真正有价值的变化，是排除了看起来像光伏的屋面像素，而不是预测掩膜单纯变小了。
  result_reading: Use the ground truth to judge whether the refined edge moves towards the annotated array. A straighter-looking outline alone is not evidence of improvement if it cuts
    away part of the panel.
  result_reading_zh: 对照人工标注，判断修正后的边缘是否向真实阵列靠拢。如果轮廓只是看起来更直、却切掉了组件的一部分，就不能算改进。
  scope: The 74.66% result belongs to the best tested refinement–backbone combination. It is not a fixed bonus that can be added to any segmentation model or any sensor.
  scope_zh: 74.66% 对应受测组合中表现最好的模型，不是可叠加到任意分割网络或任意传感器上的固定增益。
---

## Teaching a segmenter what a panel edge looks like

Dark roofs can resemble PV modules. Instead of discarding an existing segmentation model, the researchers add a refinement step: colour constrains which regions are plausible, while a multilevel shape target constrains their boundaries.

## What the study found

Applied to four initial segmentation modules, refinement improved overlap with the reference masks by up to 7.44%; the best model reached an IoU of 74.66%. The gain concerns the panel footprint, not estimated electricity yield.
