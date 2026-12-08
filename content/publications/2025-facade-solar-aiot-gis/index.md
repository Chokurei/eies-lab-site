---
title: Advancing building facade solar potential assessment through AIoT, GIS, and meteorology synergy
authors:
- dong-kechuan
- Qing Yu
- zhiling-guo
- xu-jian
- tan-hongjun
- Haoran Zhang
- Jinyue Yan
author_notes:
- Equal contribution
- Equal contribution
- Corresponding author
- ''
- ''
- ''
- Corresponding author
author_notes_zh:
- 共同第一作者
- 共同第一作者
- 通讯作者
- ''
- ''
- ''
- 通讯作者
date: '2025-01-27'
publication_types:
- article-journal
publication:
  name: Advances in Applied Energy, 17, 100212
hugoblox:
  ids:
    doi: 10.1016/j.adapen.2025.100212
featured: true
summary: Tests on buildings in four countries and a street in Japan show why the distinction matters.
summary_zh: 四个国家的建筑案例和日本一条街道的分析表明，把整面立面当作无遮挡平面，会同时忽略不可铺设的构件以及街道各处不同的日照条件。
tags:
- Solar energy
- BIPV
- GIS
- Deep learning
tags_zh:
- 太阳能
- 建筑一体化光伏
- 地理信息系统
- 深度学习
image:
  source_figure: 1
  caption: Original Fig. 1 (PDF p. 3). Facade imagery identifies walls and windows; 3D geometry and weather data determine how much sunlight reaches them.
  caption_zh: 原文图 1（PDF 第 3 页）。从影像中识别墙面和窗户，再结合三维建筑几何与气象数据，估算这些表面能接收多少阳光。
  alt: AIoT, GIS and meteorology inputs for solar assessments at facade, building and block scales.
  alt_zh: 从立面、单栋建筑到街区三个尺度，展示智能物联、地理信息与气象数据如何用于太阳能评估。
result_figure:
  file: result.jpg
  caption: Original Fig. 8 (PDF p. 10). Six buildings on a Tokyo street illustrate how shading varies through the day. Seasonal sunlight maps and monthly wall and window estimates show
    how the comparison changes over the year.
  caption_zh: 原文图 8（PDF 第 10 页）。东京同一条街上六栋建筑的逐时曲线展示遮挡的影响；季节日照图和墙面、窗户的逐月潜力对比，则把观察时段延长到全年。
body_zh: |-
  ## 一面墙不是一整块可铺组件的平面

  方法先从街景影像中识别不同立面构件，再结合三维几何、邻楼遮挡与当地气象。这样可以把“哪块面积可用”和“这块面积能接收多少辐射”分开计算。

  ## 研究发现

  四个国家的建筑案例和日本一条街道的分析表明，把整面立面当作无遮挡平面，会同时忽略不可铺设的构件以及街道各处不同的日照条件。
deep_dive:
  metric: '4'
  metric_label: Countries represented in building case studies
  metric_label_zh: 建筑案例覆盖的国家数
  evidence_title: From one wall to a Tokyo street
  evidence_title_zh: 从一面墙追踪到东京一条街
  primary_reading: Follow one patch of wall across the three inputs. Imagery says whether it is wall or window; neighbouring geometry determines when it is shaded; weather determines
    the light available at that time. None of those inputs can stand in for the other two.
  primary_reading_zh: 沿着一小块墙面追踪三路输入：影像判断它是墙还是窗；周围几何决定何时被遮挡；气象数据决定那一刻有多少光照。三类输入缺一不可。
  result_reading: Start with the six facades along the Tokyo street, then compare their daily curves. The seasonal maps explain why a difference visible at one hour does not simply scale
    to a year; the monthly bars separately account for wall and window potential.
  result_reading_zh: 先对照东京街道上的六个立面，再看各自的逐时曲线。季节图说明，某一小时的差距不能直接按比例外推全年；逐月柱图进一步区分了墙体和窗户的潜力。
  scope: This is a solar-resource assessment, not an installation permit. The paper notes that it does not distinguish building types such as culturally or historically significant buildings,
    where the facade may not be open to modification.
  scope_zh: 这是太阳能资源评估，不是安装许可。论文指出其未按建筑类型区分约束；有文化或历史价值的建筑，即使立面日照好，也未必允许改造。
---

## A wall is not one uniform solar surface

The workflow first identifies facade elements in street-level imagery, then relates them to 3D geometry, neighbouring shadows and local weather. This separates the question of available surface from the question of how much radiation that surface receives.

## What the study found

Tests on buildings in four countries and a street in Japan show why the distinction matters. Treating an entire facade as unobstructed skips both element-level exclusions and changes in sunlight along the street.
