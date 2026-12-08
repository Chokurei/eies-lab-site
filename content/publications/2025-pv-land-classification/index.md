---
title: PV potential analysis through deep learning and remote sensing-based urban land classification
authors:
- tan-hongjun
- zhiling-guo
- Yuntian Chen
- Haoran Zhang
- Chenchen Song
- Mingkun Jiang
- Jinyue Yan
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
date: '2025-03-01'
publication_types:
- article-journal
publication:
  name: Applied Energy, 387, 125616
summary: In Heilbronn, the estimated potential of ground-mounted PV reached 5,333.85 GWh/year.
summary_zh: 在海尔布隆，地面光伏的估算潜力为每年 5,333.85 GWh；在基督城，潜力最大的则是屋顶光伏，每年 3,290.08 GWh。
tags:
- Land use
tags_zh:
- 土地利用
hugoblox:
  ids:
    doi: 10.1016/j.apenergy.2025.125616
image:
  source_figure: 5
  caption: Original Fig. 5 (PDF p. 8). Total and per-unit potential reveal different aspects of each land-use category.
  caption_zh: 原文图 5（PDF 第 8 页）。同时看总量与单位面积潜力，区分“面积大”和“单位产出高”。
  alt: Total and per-unit potential reveal different aspects of each land-use category.
  alt_zh: 同时看总量与单位面积潜力，区分“面积大”和“单位产出高”。
body_zh: |-
  ## 同一套评估，为何在两座城市选出不同场地？

  研究先识别八种细分类别、三种粗分类别，再按用地类型分配可安装面积，并结合 2023 年辐照条件估算发电潜力。光照相同的两块地，在这个模型里不一定具有相同的可安装面积。

  ## 研究发现

  在海尔布隆，地面光伏的估算潜力为每年 5,333.85 GWh；在基督城，潜力最大的则是屋顶光伏，每年 3,290.08 GWh。城市用地构成的差别会改变部署优先级。
result_figure:
  file: result.jpg
  caption: Original Fig. 7 (PDF p. 10). Potential under different assumptions about the installable share of each land class.
  caption_zh: 原文图 7（PDF 第 10 页）。不同用地类别可安装比例假设下的光伏潜力。
deep_dive:
  metric: '8'
  metric_label: Fine-grained land-use classes
  metric_label_zh: 细分类用地类别数
  evidence_title: Total land versus installable area
  evidence_title_zh: 从用地面积到可安装面积
  primary_reading: In Fig. 5, total potential rewards a land class for occupying a large area; potential per unit area asks how productive that area is. These measures may favour different
    categories even within one city.
  primary_reading_zh: 图 5 的总潜力会受用地面积影响，而单位面积潜力问的是每一块地能贡献多少。即使在同一座城市，两种排名也可能不同。
  result_reading: Changing an installable-area fraction is not the same as changing the sunlight. The sensitivity comparison shows how uncertainty in what can actually be used propagates
    into the city estimate even when the irradiance input is fixed.
  result_reading_zh: 改变可安装面积比例，并不等于改变日照。即便辐照输入不变，“多少地真正可用”的不确定性也会传到全市潜力估计中。
  scope: The comparison uses the two cities' land composition and the radiation conditions used in the study. It is not a claim that ground-mounted PV always outperforms rooftops in
    Germany, or the reverse in New Zealand.
  scope_zh: 结果对应两座城市的用地构成与研究采用的辐照条件，不代表德国地面光伏一律优于屋顶，也不代表新西兰的情况必然相反。
---

## Where ground-mounted solar wins, and where roofs win

A land-use classifier separates eight fine-grained categories and three broad classes before assigning installation area. The study then combines each category's area with 2023 irradiance; it does not assume that every sunny parcel can host the same installation.

## What the study found

In Heilbronn, the estimated potential of ground-mounted PV reached 5,333.85 GWh/year. In Christchurch, rooftops were the most productive option at 3,290.08 GWh/year. Land composition changes the ranking of deployment options.
