---
title: Synthesizing images with aligned masks using text-to-image based generative AI for robust PV segmentation
authors:
- tan-hongjun
- zhiling-guo
- li-jiaze
- Yuntian Chen
- Qi Chen
- Junwei Liu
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
date: '2026-01-06'
publication_types:
- article-journal
publication:
  name: Renewable Energy, 260, 125217
summary: Experiments on Heilbronn, Jiaxing and BDAPPV report an average IoU improvement of 13.09%, reaching 20.55% on Jiaxing.
summary_zh: 在海尔布隆、嘉兴和 BDAPPV 三种场景中，交并比平均提高 13.09%，嘉兴达到 20.55%。
tags:
- Generative AI
tags_zh:
- 生成式人工智能
hugoblox:
  ids:
    doi: 10.1016/j.renene.2026.125217
image:
  source_figure: 6
  caption: Original Fig. 6 (PDF p. 7). Generated reference images and masks can be inspected side by side for alignment.
  caption_zh: 原文图 6（PDF 第 7 页）。逐对查看合成影像和掩膜，检查边界是否真正对齐。
  alt: Generated reference images and masks can be inspected side by side for alignment.
  alt_zh: 逐对查看合成影像和掩膜，检查边界是否真正对齐。
body_zh: |-
  ## 同时生成组件影像和对齐的标注

  合成影像还不能直接用来训练分割模型，每块组件都需要位置吻合的掩膜。SynthPV 在多种背景上同时生成图像与标注，论文所述训练环节使用的真实数据不到 1%。

  ## 研究发现

  在海尔布隆、嘉兴和 BDAPPV 三种场景中，交并比平均提高 13.09%，嘉兴达到 20.55%。跨区域实验进一步检查：合成数据带来的帮助，是否不限于提供原始样本的地区。
result_figure:
  file: result.jpg
  caption: Original Fig. 9 (PDF p. 11). Segmentation after training on real-only, generated-only and mixed data.
  caption_zh: 原文图 9（PDF 第 11 页）。仅用真实、仅用生成及混合数据训练后的分割结果。
deep_dive:
  metric: '3'
  metric_label: 'Evaluation settings: Heilbronn, Jiaxing and BDAPPV'
  metric_label_zh: 评估场景：海尔布隆、嘉兴与 BDAPPV
  evidence_title: Are aligned synthetic masks useful on real roofs?
  evidence_title_zh: 对齐的合成掩膜在真实屋顶上有用吗？
  primary_reading: Check alignment at panel corners and between neighbouring arrays, not just whether a generated roof looks realistic. A visually plausible image with an offset mask
    would teach the segmenter an incorrect boundary.
  primary_reading_zh: 重点看组件拐角与相邻阵列之间的空隙，而不只是屋顶像不像真的。即使影像很逼真，只要掩膜错位，模型就会学到错误边界。
  result_reading: Read each scene across the three training conditions. Comparing generated-only with real-only tests substitution; comparing mixed with real-only tests augmentation.
    These are different uses of the same synthetic examples.
  result_reading_zh: 固定场景比较三种训练条件。生成数据单独训练与真实数据单独训练，检验的是替代能力；混合训练与纯真实训练，检验的则是增强作用，两者不能混为一谈。
  scope: Rare panel shapes and complex backgrounds may be underrepresented if the real seed set is small. The gains on these benchmarks therefore do not remove the need for labelled
    real examples in a new region.
  scope_zh: 真实种子样本很少时，罕见组件形状和复杂背景也可能在生成数据中不足。现有基准上的提升不能免除在新地区使用真实标注做验证。
---

## Generating a panel image and its outline together

A synthetic satellite image is not immediately useful for segmentation: every panel also needs a matching mask. SynthPV learns to generate aligned image–mask pairs against different backgrounds using less than 1% of the real-world data for the training step described in the paper.

## What the study found

Experiments on Heilbronn, Jiaxing and BDAPPV report an average IoU improvement of 13.09%, reaching 20.55% on Jiaxing. Cross-region tests examine whether the generated pairs help beyond the place from which the examples came.
