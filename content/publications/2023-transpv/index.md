---
title: 'TransPV: Refining photovoltaic panel detection accuracy through a vision transformer-based deep learning model'
authors:
- zhiling-guo
- Jiayue Lu
- Qi Chen
- Zhengguang Liu
- Chenchen Song
- tan-hongjun
- Haoran Zhang
- Jinyue Yan
author_notes:
- ''
- Corresponding author
- ''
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
- ''
- 通讯作者
date: '2023-11-15'
publication_types:
- article-journal
publication:
  name: Applied Energy, 355, 122282
summary: The comparison separates missed panels from false detections and tests whether the same boundary refinement transfers to a second dataset.
summary_zh: 通过区分漏检和误检，并换用独立数据集，检验边界细化能否跨区域保持效果。
tags:
- PV mapping
tags_zh:
- 光伏制图
hugoblox:
  ids:
    doi: 10.1016/j.apenergy.2023.122282
image:
  source_figure: 3
  caption: Original Fig. 3 (PDF p. 4). TransPV moves from scene-wide features to pointwise boundary refinement.
  caption_zh: 原文图 3（PDF 第 4 页）。TransPV 从全景特征走向逐点边界精修的过程。
  alt: TransPV moves from scene-wide features to pointwise boundary refinement.
  alt_zh: TransPV 从全景特征走向逐点边界精修的过程。
result_figure:
  file: result.jpg
  caption: 'Original Fig. 11 (PDF p. 12). BDPV is the transfer test: compare missed panels with false detections rather than judging the masks only by their overall colour.'
  caption_zh: 原文图 11（PDF 第 12 页）。BDPV 是跨数据集检验：对照漏掉的组件与误标的背景，而不是凭整片掩膜的颜色判断好坏。
body_zh: |-
  ## 先认出阵列，再描准边缘

  从空中看，阵列可能覆盖大半个屋顶，也可能只占少量像素。TransPV 用 Transformer 编码器理解周边环境，用 U 形结构找回细节；最后让 PointRend 专门重判边界上不确定的点，不把计算平均分给所有像素。

  ## 研究发现

  在海尔布隆影像上，预测轮廓与标注的交并比为 0.802；换到独立的 BDPV 数据集后为 0.745。两组结果应放在一起读：在熟悉的城市描得准，不等于换一种影像来源还能保持相同精度。

  ## 比较图该看哪里

  大型阵列对像素重合度的贡献更大。可以单独观察小型阵列：漏掉一排组件，与把旁边的深色屋面误涂成光伏，需要不同的修正。BDPV 对比图把两种错误带到了训练区域之外检验。
deep_dive:
  metric: '0.745'
  metric_label: IoU on the independent BDPV dataset
  metric_label_zh: 独立 BDPV 数据集的交并比
  evidence_title: From boundary refinement to transfer
  evidence_title_zh: 从边缘细化到跨地区测试
  primary_reading: In the architecture, the wide-context encoder answers whether a region belongs to an array; the point-refinement stage asks where that region ends. These stages address
    different errors, particularly on small installations.
  primary_reading_zh: 在结构图中，大范围上下文帮助判断某片区域是不是阵列，逐点细化则回答阵列在哪里结束。尤其对小型装置而言，两步针对的并不是同一种错误。
  result_reading: 'Read the external test alongside the Heilbronn result (0.802). A smaller overlap on BDPV need not mean all arrays fail: boundary errors can be proportionally larger
    on small objects. The overlays show where the numerical difference arises.'
  result_reading_zh: 把外部测试与海尔布隆的 0.802 对照。BDPV 的重合度较低，不等于所有阵列都识别失败；同样大小的边界偏移对小目标影响更大，叠加图可以定位这些差异。
  scope: These scores concern two-dimensional outlines. They do not measure module efficiency, orientation or annual output; those require information not contained in the segmentation
    target.
  scope_zh: 分数衡量的是二维轮廓，不能回答组件效率、朝向或年发电量；这些量不在分割标注之中。
---

## Recognising an array and tracing its edge are different jobs

From the air, an array may occupy most of a roof or only a handful of pixels. TransPV uses a transformer encoder for scene context and a U-shaped path to recover fine spatial detail. PointRend then revisits ambiguous boundary points rather than refining every pixel equally.

## What the study found

On Heilbronn imagery the predicted and annotated footprints reached an IoU of 0.802. On the separate BDPV dataset this fell to 0.745. The difference is useful: a clean outline on the training region does not by itself establish transfer to a new image source.

## Where to look in the comparison

A large array can dominate a pixel-overlap score. Inspect the smaller arrays separately: a missing row of panels and a patch of dark roofing incorrectly labelled as PV call for different corrections. The BDPV comparison tests both errors away from the original training region.
