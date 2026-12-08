---
title: Leveraging Pretrained Diffusion Model for Semantic 3-D Reconstruction From Monocular Remote Sensing Image
authors:
- xu-xin
- deng-ruizhe
- Qinglong Cao
- zhiling-guo
- Yuntian Chen
- Jinyue Yan
author_notes:
- ''
- ''
- ''
- Corresponding author
- Corresponding author
- Corresponding author
author_notes_zh:
- ''
- ''
- ''
- 通讯作者
- 通讯作者
- 通讯作者
date: '2026-01-12'
publication_types:
- article-journal
publication:
  name: IEEE Transactions on Geoscience and Remote Sensing, 64, 1-16
summary: On US3D JAX and Open Data DC, the method improved both height estimation and semantic segmentation over the comparison methods.
summary_zh: 在 US3D JAX 和 Open Data DC 两套数据上，方法同时改善了高度估计和语义分割。
tags:
- 3D reconstruction
tags_zh:
- 三维重建
hugoblox:
  ids:
    doi: 10.1109/tgrs.2026.3653117
image:
  source_figure: 1
  caption: Original Fig. 1 (PDF p. 5). Low-rank adaptation tunes the pretrained diffusion network; a task-specific decoder turns its features into height and semantic maps.
  caption_zh: 原文图 1（PDF 第 5 页）。通过低秩适配微调预训练扩散网络，再由任务解码器将影像特征转换为高度图和地物类别图。
  alt: Model architecture for predicting height and land cover from one remote sensing image.
  alt_zh: 从单幅遥感影像预测高度和地物类别的模型结构。
result_figure:
  file: result.jpg
  caption: Original Fig. 11 (PDF p. 14). The same urban area is shown as an RGB image, a predicted height map, a 3D height surface and a 3D reconstruction coloured by land-cover class.
  caption_zh: 原文图 11（PDF 第 14 页）。同一片城区的遥感影像、预测高度图、三维高度表面，以及按地物类别着色的三维重建结果。
body_zh: |-
  ## 一幅遥感图，能否同时推断高度与地物？

  单幅俯视影像并不直接测量高度。研究对预训练扩散模型做低秩适配，同时解码高程和地物类别，并为高度估计给出不确定性，而不是默认所有像素同样可靠。

  ## 研究发现

  在 US3D JAX 和 Open Data DC 两套数据上，方法同时改善了高度估计和语义分割。不确定性图还提供了另一种检查方式：哪些地方的三维推断值得谨慎对待。
deep_dive:
  metric: '2'
  metric_label: 'Benchmarks: US3D JAX and Open Data DC'
  metric_label_zh: 评估基准：US3D JAX 与 Open Data DC
  evidence_title: From one input image to a coloured 3D surface
  evidence_title_zh: 一幅影像如何变成着色的三维表面？
  primary_reading: Follow the single image through the shared feature extractor and into the decoder. A semantic class names the surface; a height estimate positions it vertically. Neither
    output alone produces the coloured 3D scene.
  primary_reading_zh: 沿单幅影像经过共享特征提取器，再看解码器的两个输出。地物类别说明“这是什么”，高度说明“它在什么位置”；只有一个输出，无法得到按类别着色的三维场景。
  result_reading: Compare the RGB view with the height map before looking at the coloured reconstruction. A plausible building height does not guarantee that its roof was assigned the
    correct class; the two views make these errors distinguishable.
  result_reading_zh: 先在原始影像和高度图之间对照，再看着色重建。建筑高度看起来合理，并不能保证屋顶类别正确；分开看几何和语义，才能定位两种错误。
  scope: The authors could not fully evaluate roof-to-base displacement caused by viewing angle or validate fine point-cloud detail against real 3D scans. The large-area visualisation
    demonstrates continuity, not survey-grade geometry.
  scope_zh: 受数据限制，作者未能充分评估视角引起的屋顶与基底错位，也未用真实三维扫描细致验证点云细节。大范围展示说明了重建的连续性，不等于测绘级几何精度。
---

## Getting both height and land cover from a single view

A single overhead image does not measure height directly. The researchers adapt a pretrained diffusion model with low-rank updates, decode elevation and semantic classes together, and estimate uncertainty in height rather than presenting every pixel as equally reliable.

## What the study found

On US3D JAX and Open Data DC, the method improved both height estimation and semantic segmentation over the comparison methods. Its uncertainty maps offer an additional way to inspect where a reconstruction warrants caution.
