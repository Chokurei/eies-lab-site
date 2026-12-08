---
title: Label-efficient global centralized and distributed photovoltaic segmentation via hierarchical CLIP-calibrated active learning
authors:
- deng-ruizhe
- liu-yuhan
- zhiling-guo
- xu-xin
- Fenglin Zheng
- Qi Chen
- Yuntian Chen
- Jinyue Yan
author_notes:
- ''
- ''
- Corresponding author
- ''
- ''
- ''
- Corresponding author
- Corresponding author
author_notes_zh:
- ''
- ''
- 通讯作者
- ''
- ''
- ''
- 通讯作者
- 通讯作者
date: '2026-10-20'
publication_types:
- article-journal
publication:
  name: Applied Energy
summary: At a target IoU of at least 90%, the reported annotation-budget reductions were 39.1–78.8% for distributed PV and 15.1–34.8% for centralized PV.
summary_zh: 在交并比至少达到 90% 的条件下，分布式光伏所需标注预算减少 39.1%–78.8%，集中式减少 15.1%–34.8%。
tags:
- Active learning
tags_zh:
- 主动学习
hugoblox:
  ids:
    doi: 10.1016/j.apenergy.2026.129110
image:
  source_figure: 3
  caption: Original Fig. 3 (PDF p. 5). How scene coverage, uncertainty and redundancy determine the next annotation batch.
  caption_zh: 原文图 3（PDF 第 5 页）。场景覆盖、不确定性与冗余度如何共同决定下一批标注样本。
  alt: How scene coverage, uncertainty and redundancy determine the next annotation batch.
  alt_zh: 场景覆盖、不确定性与冗余度如何共同决定下一批标注样本。
body_zh: |-
  ## 下一张最值得标注的是哪幅卫星图？

  选样分三步：先在 CLIP 特征空间覆盖不同场景，再挑出模型犹豫的样本，最后删去特征重复的图像。研究分别在高分辨率分布式光伏和较粗分辨率集中式光伏上检验这套策略。

  ## 研究发现

  在交并比至少达到 90% 的条件下，分布式光伏所需标注预算减少 39.1%–78.8%，集中式减少 15.1%–34.8%。这是达到同一精度目标时节省的标注量，不是准确率提高了同样幅度。
result_figure:
  file: result.jpg
  caption: Original Fig. 11 (PDF p. 14). Annotation budgets at several target overlaps on distributed and centralized PV.
  caption_zh: 原文图 11（PDF 第 14 页）。分布式与集中式光伏在不同目标交并比下所需的标注预算。
deep_dive:
  metric: ≥90% IoU
  metric_label: Fixed target for the high-accuracy budget comparison
  metric_label_zh: 比较高精度标注预算时固定的目标
  evidence_title: Labels needed at the same accuracy
  evidence_title_zh: 固定精度，比较标注成本
  primary_reading: The three filters solve different problems. Diversity prevents a batch from containing only one sort of roof; uncertainty directs effort towards hard cases; redundancy
    removal avoids paying twice for near-identical imagery.
  primary_reading_zh: 三步筛选各有用途：多样性防止一批样本只有一种屋面；不确定性让标注集中到难例；去冗余则避免为近乎相同的影像付两次标注成本。
  result_reading: Choose one accuracy threshold first and then compare the annotation counts. Comparing methods at different thresholds would confuse an easier target with a more economical
    acquisition strategy.
  result_reading_zh: 先固定一个精度门槛，再比较标注数量。若不同方法采用不同门槛，就会把“目标更容易”误读成“选样策略更省钱”。
  scope: The budget reductions depend on the resolution, benchmark and segmentation backbone. Manual hours or monetary savings require additional assumptions about annotation speed and
    local rates.
  scope_zh: 预算降幅与分辨率、基准和分割模型有关；若要折算工时或费用，还要引入标注速度和当地人工价格的假设。
---

## Which satellite tile is worth labelling next?

The acquisition strategy first covers diverse scenes in CLIP feature space, then mines uncertain cases and removes redundant samples. It is tested separately on fine-resolution distributed PV and coarser imagery of utility-scale arrays.

## What the study found

At a target IoU of at least 90%, the reported annotation-budget reductions were 39.1–78.8% for distributed PV and 15.1–34.8% for centralized PV. These are savings at a fixed accuracy target, not an accuracy gain of the same size.
