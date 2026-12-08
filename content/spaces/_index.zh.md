---
title: 实验室空间
type: landing
# 与 _index.md 结构一一对应。验证路径状态：active（进行中）| emerging（起步中）| planning（规划中）。
# built.items[].stages：所属验证路径阶段编号（1-4）；video / poster：assets/ 下的路径。
sections:
  - block: spaces
    id: spaces
    content:
      eyebrow: 实验室空间
      title: 从仿真走向真实场景
      pathway:
        items:
          - name: 数据与物理仿真
            image: spaces/stage-1.jpg
            status: active
            description: 基于能源数据以及太阳能资源、建筑、储能与网络的物理模型，是所有方法的起点。
          - name: 闭环数字实验
            image: spaces/stage-2.jpg
            status: active
            description: 智能体在仿真的能源系统中行动并从后果中学习，然后才接触真实硬件。
          - name: 硬件在环与器件级测试
            image: spaces/stage-3.jpg
            status: emerging
            description: 将真实的传感器、电池、逆变器和可控负荷接入仿真，让决策面对真实设备的行为。
          - name: 真实反馈与实地验证
            image: spaces/stage-4.jpg
            status: planning
            description: 部署到真实建筑与能源场地，以物理反馈闭合回路，检验可靠性。
      built:
        title: 实验室自研系统
        lead: 我们自己设计并搭建的系统、平台与演示，每一个都对应上方验证路径中的阶段。
        items:
          - name: SUNPRINT
            kind: 平台
            stages: [1]
            tagline: 每一片屋顶、每一面立面、每一块田野、湖面与山地。
            description: 一套把阳光转化为可执行能源智能的空间智能全栈：从城市 2.5D 基底、实景三维，到可调参数的光伏 BIM、生成式街区规划，再到山地、农光与水面的大型光伏阵列。
            video: media/spaces/sunprint-loop.mp4
            poster: media/spaces/sunprint-poster.jpg
            metrics:
              - value: 158×
                label: 比光线追踪快，误差 2.85%
              - value: 31.3 万
                label: 栋香港建筑，已覆盖全球 277 城
              - value: +50%
                label: 最优街区方案的单位面积光伏产电
            layers: [城市尺度光伏, 实景三维与功率预测, 参数化光伏 BIM, 生成式街区, 山地、农光与水面]
---
