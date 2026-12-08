---
title: General generative AI-based image augmentation method for robust rooftop PV segmentation
authors:
- tan-hongjun
- zhiling-guo
- lin-zhengyuan
- Yuntian Chen
- Dou Huang
- Wei Yuan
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
date: '2024-05-29'
publication_types:
- article-journal
publication:
  name: Applied Energy, 368, 123554
summary: In the small-sample experiments, generated scenes outperformed traditional augmentation.
summary_zh: 在少样本实验中，生成样本比传统增强更有效。
tags:
- Generative AI
tags_zh:
- 生成式人工智能
hugoblox:
  ids:
    doi: 10.1016/j.apenergy.2024.123554
image:
  source_figure: 5
  caption: Original Fig. 5 (PDF p. 5). How the generative augmentation pipeline creates additional training images.
  caption_zh: 原文图 5（PDF 第 5 页）。生成式增强流程如何为分割任务构造额外训练图像。
  alt: How the generative augmentation pipeline creates additional training images.
  alt_zh: 生成式增强流程如何为分割任务构造额外训练图像。
body_zh: |-
  ## 真实标注很少时，合成屋顶能帮多少忙？

  研究比较常规增强与文本引导的图像生成，分别改变真实样本数量和提示词。检验标准不是生成图单独看起来有多真，而是把它加入训练后，模型能否在真实屋顶上画准组件。

  ## 研究发现

  在少样本实验中，生成样本比传统增强更有效。实验中的人工提示词也优于受测的 ChatGPT 提示词，说明增加图片数量之外，怎样描述场景同样影响训练收益。
result_figure:
  file: result.jpg
  caption: Original Fig. 15 (PDF p. 12). Segmentation examples obtained with different prompts.
  caption_zh: 原文图 15（PDF 第 12 页）。不同提示词下的分割结果对照。
deep_dive:
  metric: 75.30%
  metric_label: IoU reported for hybrid real/generated training
  metric_label_zh: 真实与生成样本混合训练的交并比
  evidence_title: What changes when the prompt changes?
  evidence_title_zh: 提示词不同，分割结果怎样变化？
  primary_reading: Inpainting changes the visual context around the training examples. It can expose the segmenter to roofs it would otherwise never see, but it can also teach a spurious
    association if every prompt produces similar surroundings.
  primary_reading_zh: 局部重绘改变训练样本周围的视觉环境，让模型见到原始数据中没有的屋顶；反过来，如果提示词反复生成相似背景，模型也可能学到虚假的关联。
  result_reading: 'Read the prompt and its output together. A more elaborate description is not necessarily a more useful one: the comparison is about downstream mask quality, not how
    attractive the generated scene looks.'
  result_reading_zh: 把提示词和对应的输出一起读。描述更复杂不一定更有用：这里检验的是下游掩膜质量，而不是生成图像看起来是否漂亮。
  scope: The prompt comparison tests particular prompts and training mixtures. It is not a general ranking of human and machine-written text. Real held-out imagery remains the relevant
    test set.
  scope_zh: 比较针对特定提示词和训练配比，不是对人工写作与机器写作能力的普遍排名。判断增强是否有用，最终仍要看独立真实影像。
---

## Can synthetic roofs help when labels are scarce?

The experiments compare conventional augmentation with text-guided generation, varying the amount of real data and the prompts used to create new scenes. The test is whether generated examples help segment real panels, not whether a synthetic image looks convincing on its own.

## What the study found

In the small-sample experiments, generated scenes outperformed traditional augmentation. Manually written prompts also performed better than the tested ChatGPT prompts, so the choice of description mattered alongside the number of images.
