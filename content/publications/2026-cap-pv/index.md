---
title: Enhancing PV segmentation generalization with multimodal CLIP guidance under limited labels
authors:
- deng-ruizhe
- zhiling-guo
- xu-xin
- Dongge Qin
- Qi Chen
- Yuntian Chen
- Jinyue Yan
author_notes:
- ''
- Corresponding author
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
- 通讯作者
- 通讯作者
date: '2026-12-11'
publication_types:
- article-journal
publication:
  name: Solar Energy, 323, 115462
summary: Trained with a single labelled PV sample, CAP-PV raised average IoU, accuracy and F1-score by 10.28%, 12.49% and 12.65% over the baseline.
summary_zh: 只用一个带标注的光伏样本训练时，CAP-PV 比基线模型的交并比、准确率和 F1 分数平均分别提高 10.28%、12.49% 和 12.65%。
tags:
- Limited labels
tags_zh:
- 少标注学习
hugoblox:
  ids:
    doi: 10.1016/j.solener.2026.115462
image:
  source_figure: 2
  caption: Original Fig. 2 (PDF p. 3). A frozen CLIP model supplies PV-related cues; the CAP module feeds them into an ordinary segmentation network trained with few labels.
  caption_zh: 原文图 2（PDF 第 3 页）。冻结的 CLIP 模型提供与光伏相关的线索，CAP 模块再把这些线索送入只用少量标注训练的常规分割网络。
  alt: Overview of CAP-PV, which adds CLIP-derived PV priors to a segmentation baseline.
  alt_zh: CAP-PV 框架总览：把 CLIP 提供的光伏先验加入分割基线模型。
result_figure:
  file: result.jpg
  caption: Original Fig. 9 (PDF p. 10). Segmentation by the baseline and CAP-PV with 1 and 25 labelled samples, on BDAPPV (France) and Heilbronn (Germany).
  caption_zh: 原文图 9（PDF 第 10 页）。基线模型与 CAP-PV 分别用 1 个和 25 个标注样本训练后的分割结果，数据来自法国 BDAPPV 与德国海尔布隆。
deep_dive:
  metric: 1 label
  metric_label: The smallest training budget tested, where the gain is largest
  metric_label_zh: 测试中最少的训练标注量，也是提升最明显的情形
  evidence_title: What a general vision-language model can and cannot see
  evidence_title_zh: 通用视觉语言模型能看到什么、看不到什么
  primary_reading: CLIP stays frozen and is never asked to draw the final mask. It contributes two things to the segmentation network — a coarse similarity map for the prompt “PV panel” and patch-level context — while the network still learns the precise boundaries from the few labels available.
  primary_reading_zh: CLIP 全程冻结，也不负责画出最终掩膜。它只向分割网络提供两样东西：针对“PV panel”提示词的粗略相似度图，以及图块级的上下文特征；精确边界仍由分割网络从少量标注中学习。
  result_reading: Compare each row across the four columns. In rows (a) and (b), CAP-PV trained on one sample already outperforms the baseline trained on 25. Where the baseline finds no panels at all with one sample, as in rows (b), (c) and (f), the CLIP cues give it a starting point.
  result_reading_zh: 沿每一行比较四列结果。在 (a)(b) 两行中，只用 1 个样本的 CAP-PV 已经优于用 25 个样本的基线模型；在 (b)(c)(f) 等基线模型用 1 个样本完全找不到组件的场景中，CLIP 线索为它提供了起点。
  scope: The tests use two sub-metre aerial datasets from France and Germany. The authors' explainability analysis shows that pretrained CLIP responds poorly to PV in 10 m imagery, and the gain over the baseline narrows as the training set grows to 50–200 samples.
  scope_zh: 检验使用的是法国和德国两套亚米级航空影像数据。作者的可解释性分析显示，预训练 CLIP 在 10 米分辨率影像中对光伏的响应很弱；当训练样本增加到 50–200 个时，相对基线的优势也随之缩小。
body_zh: |-
  ## 只有一两张标注图，能训练出光伏分割模型吗？

  像素级标注光伏面板费时费力，而组件的尺度、外观、影像分辨率和周边环境差异又很大。CAP-PV 不重新训练大模型，而是从预训练的 CLIP 中提取与光伏相关的线索，作为先验加入 SegFormer、U-Net 等现有分割网络。

  ## 研究发现

  在法国 BDAPPV 和德国海尔布隆两套公开数据上，训练标注从 1 个增加到 200 个，CAP-PV 都优于基线模型。只用 1 个样本时，交并比、准确率和 F1 分数平均分别提高 10.28%、12.49% 和 12.65%；在四种常见分割网络上，加入 CAP 模块后交并比平均提高 15.31%，F1 分数平均提高 20.13%。
---

## Can a PV segmenter learn from one or two labelled images?

Pixel-level labels for solar panels are slow to produce, and panels vary widely in scale, appearance, image resolution and surroundings. Instead of retraining a large model, CAP-PV extracts PV-related cues from pretrained CLIP and supplies them as priors to existing segmentation networks such as SegFormer and U-Net.

## What the study found

On the BDAPPV (France) and Heilbronn (Germany) datasets, CAP-PV outperformed the baseline at every training budget from 1 to 200 labelled samples. With a single sample, average IoU, accuracy and F1-score rose by 10.28%, 12.49% and 12.65%. Across four common segmentation networks, adding the CAP module raised IoU by 15.31% and F1-score by 20.13% on average.
