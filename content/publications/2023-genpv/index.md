---
title: Accurate and generalizable photovoltaic panel segmentation using deep learning for imbalanced datasets
authors:
- zhiling-guo
- Zhan Zhuang
- tan-hongjun
- Zhengguang Liu
- Peiran Li
- lin-zhengyuan
- Wen-Long Shang
- Haoran Zhang
- Jinyue Yan
author_notes:
- ''
- ''
- ''
- ''
- ''
- ''
- Corresponding author
- ''
- ''
author_notes_zh:
- ''
- ''
- ''
- ''
- ''
- ''
- 通讯作者
- ''
- ''
date: '2023-10-16'
publication_types:
- article-journal
publication:
  name: Renewable Energy, 219, 119471
summary: Tests in Heilbronn show why panel size matters when comparing segmentation methods.
summary_zh: 海尔布隆的对比实验说明，仅看整幅图有多少像素被判对会掩盖漏检。
tags:
- PV mapping
tags_zh:
- 光伏制图
hugoblox:
  ids:
    doi: 10.1016/j.renene.2023.119471
image:
  source_figure: 9
  caption: 'Original Fig. 9 (PDF p. 11). Validation imagery and model outputs: compare the outlines of small and large installations.'
  caption_zh: 原文图 9（PDF 第 11 页）。验证影像与输出对照：可以分别检查小型阵列和大型阵列的边界。
  alt: 'Validation imagery and model outputs: compare the outlines of small and large installations.'
  alt_zh: 验证影像与输出对照：可以分别检查小型阵列和大型阵列的边界。
body_zh: |-
  ## 不能让小片屋顶光伏淹没在背景里

  GenPV 区分了三种不平衡：影像分辨率不同、阵列有大有小，以及背景像素远多于组件。模型融合多尺度特征，通过联合任务学习不同尺寸的组件，并把训练重点放到难区分的像素上。

  ## 研究发现

  海尔布隆的对比实验说明，仅看整幅图有多少像素被判对会掩盖漏检。对城市光伏清查而言，一小片阵列是否被完整找出，比大片背景被正确排除更重要。
result_figure:
  file: result.jpg
  caption: 'Original Fig. 11 (PDF p. 13). Failure cases: red marks missed PV and blue marks false detections.'
  caption_zh: 原文图 11（PDF 第 13 页）。失败样本：红色表示漏掉的光伏，蓝色表示误认成光伏的背景。
deep_dive:
  metric: 145 m²
  metric_label: Local median used to split arrays by size
  metric_label_zh: 研究区划分大小阵列的面积中位数
  evidence_title: Where small arrays disappear
  evidence_title_zh: 小阵列消失在哪里？
  primary_reading: Read the validation panels by scale. If a small array occupies only a few pixels, removing one row of predicted pixels can erase a large part of the installation;
    the same error on a large array barely changes its total area.
  primary_reading_zh: 比较验证图时要区分阵列尺度。小阵列可能只有几行像素，少判一行就会损失相当一部分面积；同样的边界误差放到大型阵列上，总面积可能几乎不变。
  result_reading: The missed small arrays and the false detections on other roof objects require different remedies. Increasing sensitivity may recover the first group while worsening
    the second, which is why the paper shows both colours rather than just a single score.
  result_reading_zh: 小阵列被漏掉，与其他屋面物体被误认，是方向相反的错误。简单提高检测灵敏度可能找回前者，却增加后者，所以要把两种颜色分开看。
  scope: The 145 m² split is the median in this study area, not a physical definition of a small PV installation. A new region with a different mix of roofs needs its own size-stratified
    check.
  scope_zh: 145 平方米是当地样本的中位数，并非“小型光伏”的物理定义。换到屋面构成不同的城市，应按当地阵列尺寸重新检查漏检率。
---

## Small rooftop arrays should not disappear in the background

GenPV addresses three different imbalances: image resolution, array size and the scarcity of panel pixels. It combines features across scales, trains related tasks together and gives difficult examples more weight rather than treating every background pixel as equally informative.

## What the study found

Tests in Heilbronn show why panel size matters when comparing segmentation methods. Against a large expanse of empty roof, a method can predict most pixels correctly while still missing the installation of interest.
