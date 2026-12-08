---
title: 'PANEL: A photovoltaic-specific vision-language model for zero-shot and few-shot PV interpretation tasks in remote sensing'
authors:
- deng-ruizhe
- zhiling-guo
- Penglei Zhang
- li-jiaze
- xu-xin
- Qi Chen
- Yuntian Chen
- Jinyue Yan
author_notes:
- ''
- Corresponding author
- ''
- ''
- ''
- ''
- Corresponding author
- Corresponding author
author_notes_zh:
- ''
- 通讯作者
- ''
- ''
- ''
- ''
- 通讯作者
- 通讯作者
date: '2026-05-17'
publication_types:
- article-journal
publication:
  name: ISPRS Journal of Photogrammetry and Remote Sensing, 238, 337-355
summary: More than a million PV image–text pairs connect scene recognition with localisation and segmentation across seven benchmarks.
summary_zh: 以逾百万组光伏图文对学习场景与语言的对应关系，并在七个基准上检验识别、定位与分割等任务。
tags:
- Vision-language models
tags_zh:
- 视觉语言模型
hugoblox:
  ids:
    doi: 10.1016/j.isprsjprs.2026.05.012
image:
  source_figure: 3
  caption: Original Fig. 3 (PDF p. 5). Geographic distribution and statistics of the PV imagery used to train the model.
  caption_zh: 原文图 3（PDF 第 5 页）。训练光伏影像的地理覆盖与统计分布。
  alt: Geographic distribution and statistics of the PV imagery used to train the model.
  alt_zh: 训练光伏影像的地理覆盖与统计分布。
result_figure:
  file: result.jpg
  caption: Original Fig. 11 (PDF p. 15). The yellow callouts isolate difficult detections and boundaries. Compare the same scene across columns to see what the knowledge assistance module
    changes with few labels.
  caption_zh: 原文图 11（PDF 第 15 页）。黄色标记圈出难辨认的目标和边界。沿同一行比较不同列，可观察在标注稀少时，知识辅助模块具体改变了哪些判断。
body_zh: |-
  ## 让视觉语言模型学会辨认不同尺度的光伏

  航拍屋顶上的小片阵列，与卫星像素中的大型电站外观迥异。PANEL 用超过一百万组光伏图文对进行对齐，再把这种对应关系用于无需任务标注的识别，或为只有少量标注的下游模型提供线索。

  ## 研究发现

  评估覆盖七个基准和五类任务，包括分类、定位与分割。把这些任务分开检验，才能看出模型只是知道“图里有光伏”，还是也能指出组件具体在哪里。

  [查看公开模型与评测数据](https://huggingface.co/UEXdo)

  ## 从文本匹配走到组件边界

  模型即使正确判断影像中有光伏，也可能标出屋顶上错误的区域。定位和分割任务专门检验这段差距。少样本对比在同一场景上展示有无知识辅助模块的结果，可以直接检查增加这一路信息带来的变化。
deep_dive:
  metric: '7'
  metric_label: PV benchmarks spanning five interpretation tasks
  metric_label_zh: 覆盖五类解译任务的光伏基准数
  evidence_title: Recognising a scene versus locating its panels
  evidence_title_zh: 从识别场景到定位组件
  primary_reading: The training map matters because a rooftop array at sub-metre resolution and a utility plant at coarser resolution produce very different visual cues. Broad coverage
    is a way to expose the model to that variation, not by itself proof of transfer.
  primary_reading_zh: 训练分布图的重要性在于，亚米级屋顶组件和粗分辨率大型电站提供的视觉线索差异很大。覆盖广意味着训练时见过更多变化，但不能单凭覆盖图证明迁移有效。
  result_reading: 'Compare the same scene with and without the assistance module. Detecting the correct tile is easier than tracing individual panels: check whether the mask improves
    inside the callouts rather than relying on a correct scene label.'
  result_reading_zh: 固定同一场景，对照有无知识辅助模块。判断整张图含有光伏，比勾出每块组件更容易；要检查标记区域的掩膜是否改善，而不能只看场景标签是否正确。
  scope: The paper reports difficulty under cloud occlusion. A binary text description of PV presence need not distinguish a partly obscured installation from another bright or dark
    structure.
  scope_zh: 论文指出云层遮挡仍是难点。只用“有无光伏”的二元文本描述，不一定能把被遮住的阵列与其他明暗结构区分开来。
---

## A vision-language model that knows what solar looks like

A rooftop installation in an aerial photograph looks quite unlike a utility-scale plant in a satellite pixel. PANEL aligns more than a million PV-specific image–text pairs, then uses that alignment for zero-shot interpretation or as additional information for models trained with a few labels.

## What the study found

The evaluation spans seven benchmarks and five tasks, including classification, localisation and segmentation. Testing several tasks distinguishes a representation that recognises the presence of PV from one that can also locate individual panel regions.

[Models and benchmarks on Hugging Face](https://huggingface.co/UEXdo)

## From a text match to a panel boundary

A model can correctly classify a tile as containing PV while highlighting the wrong part of its roof. The localisation and segmentation comparisons test that gap explicitly. In the few-shot experiment, the same scene is shown with and without the knowledge assistance module so its contribution can be inspected directly.
