---
title: A Dual Spatial-Graph Refinement Network for Building Extraction From Aerial Images
authors:
- deng-ruizhe
- zhiling-guo
- Qi Chen
- Xian Sun
- Qihao Chen
- Hongping Wang
- Xiuguo Liu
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
date: '2023-09-28'
publication_types:
- article-journal
publication:
  name: IEEE Transactions on Geoscience and Remote Sensing, 61, 1-20
summary: On the Christchurch and Tokyo datasets, the improvement was visible both inside the footprint and along its edges.
summary_zh: 在基督城和东京的数据上，改进不仅体现在建筑内部是否连贯，也体现在轮廓能否贴合边缘。
tags:
- Building extraction
tags_zh:
- 建筑提取
hugoblox:
  ids:
    doi: 10.1109/tgrs.2023.3320146
image:
  source_figure: 3
  caption: Original Fig. 3 (PDF p. 4). The body and edge paths of DSRNet, before their predictions are combined.
  caption_zh: 原文图 3（PDF 第 4 页）。DSRNet 如何分别处理主体和边缘，再合并两条路径的判断。
  alt: The body and edge paths of DSRNet, before their predictions are combined.
  alt_zh: DSRNet 如何分别处理主体和边缘，再合并两条路径的判断。
body_zh: |-
  ## 树冠盖住屋顶之后，模型还能认出整栋楼吗？

  树影容易把一块屋顶切碎，相邻建筑也容易被粘在一起。DSRNet 把判断拆成两路：一路寻找应当连成整体的内部像素，另一路追踪建筑结构；训练时还单独惩罚偏离标注轮廓的预测。

  ## 研究发现

  在基督城和东京的数据上，改进不仅体现在建筑内部是否连贯，也体现在轮廓能否贴合边缘。屋顶填得完整但占到了街道，仍然是错误的建筑提取。
result_figure:
  file: result.jpg
  caption: Original Fig. 13 (PDF p. 14). Contour extraction in Tokyo Koto, with different refinement components.
  caption_zh: 原文图 13（PDF 第 14 页）。东京江东区样本：不同细化组件得到的建筑轮廓。
deep_dive:
  metric: '2'
  metric_label: Complementary reasoning paths
  metric_label_zh: 互补的图推理路径
  evidence_title: Keeping building edges intact
  evidence_title_zh: 屋顶边界有没有被保住？
  primary_reading: 'Follow the split in Fig. 3: linking distant roof pixels can fill a gap under a tree, but that same smoothing can merge neighbouring footprints. The separate structure
    path gives the network a way to preserve the boundary between them.'
  primary_reading_zh: 沿图 3 的分叉看：把相隔较远的屋顶像素连起来，可以补上树冠遮住的缺口，但同样的平滑也可能把相邻屋顶连成一片。单独保留结构分支，是为了让模型同时学会在哪里停下来。
  result_reading: 'Hold the building fixed and compare the baseline with the body, structure and contour-loss variants. The shaded building is a particularly useful test: filling the
    roof interior and fitting the obscured boundary are two different successes.'
  result_reading_zh: 固定同一栋建筑，比较基线模型与加入主体、结构或轮廓约束后的结果。被树影遮挡的样本尤其有辨识力：能补全屋顶内部，不代表轮廓就没有向外扩张。
  scope: The reference is an annotated two-dimensional footprint. Agreement with that outline does not establish the building's height, usable roof area or suitability for solar modules.
  scope_zh: 参照物是标注的二维建筑轮廓。轮廓吻合不表示已经测得建筑高度、可用屋面面积，更不能直接推出光伏可安装量。
---

## When a tree hides part of a building

A shaded roof can look like several buildings, while two adjacent roofs can look like one. DSRNet reasons over two graphs: one connects pixels belonging to a building's interior, the other follows its structure. A contour loss penalizes predictions whose outlines drift from the annotated footprint.

## What the study found

On the Christchurch and Tokyo datasets, the improvement was visible both inside the footprint and along its edges. A filled-in roof alone is not a good extraction if its boundary spills onto the street.
