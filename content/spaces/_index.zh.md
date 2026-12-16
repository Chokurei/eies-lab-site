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
        lead: 我们自己设计并搭建的系统、平台与演示。
        items:
          - name: SUNPRINT
            kind: 平台
            stages: [1]
            tagline: 每一片屋顶、每一面立面、每一块田野、湖面与山地。
            description: 一套把阳光转化为可执行能源智能的空间智能全栈：从城市 2.5D 基底、实景三维，到可调参数的光伏 BIM、生成式街区规划，再到山地、农光与水面的大型光伏阵列。
            video: media/spaces/sunprint-loop.mp4
            poster: media/spaces/sunprint-poster.jpg
            metrics:
              - value: 100×
                label: 比光线追踪快，误差 2.85%
              - value: 31.3 万
                label: 栋香港建筑，已覆盖全球 277 城
              - value: +50%
                label: 最优街区方案的单位面积光伏产电
            layers: [城市尺度光伏, 实景三维与功率预测, 参数化光伏 BIM, 生成式街区, 山地、农光与水面]
          - name: IPT4U
            kind: 平台
            stages: [1]
            tagline: 一个平台，覆盖每一个议题。
            description: 一个三维平台，把城市里分散的数据与模型汇到一起，服务于极端天气下的城市韧性：韧性分析把一场灾害从数据、分析一路做到一键报告，城市数据中心把每一栋建筑放进三维地图，开放接口让你按统一标准接入自己的数据与模型。
            video: media/spaces/ipt4u-loop.mp4
            poster: media/spaces/ipt4u-poster.jpg
            metrics:
              - value: "247"
                label: 处关键设施已上图，其中 44 家医院
              - value: "6"
                label: 个城市图层，从地形到台风，统一到 1 公里网格
              - value: 一键
                label: 从选定的灾害事件直接生成可下载的报告
            layer_prefix: ""
            layers: [城市韧性, 城市数据中心, 开放接口]
          - name: RoboDC
            kind: 研究预览
            stages: [2]
            tagline: 让机器人寻找机房里的热点。
            description: 面向数据中心能源感知具身智能的物理仿真与学习平台。机器人能否找到固定传感器漏掉的热点，让机房安全地少用一点冷气？目前处于方案阶段，画面为概念渲染。
            video: media/spaces/robodc-loop.mp4
            poster: media/spaces/robodc-poster.jpg
            layer_prefix: ""
            layers: [可通行机房, 负载迁移, 选择下一站, 热成像扫描, 三高度进风复核, 制冷决策]
          - name: PolyU Digital Twin
            kind: 演示
            stages: [1]
            tagline: 照片级实景校园孪生，打开浏览器就能用。
            description: 在浏览器里直接运行的理大红磡校园数字孪生：香港地政总署照片级实景三维，叠加 OpenStreetMap 建筑与路网，由仿真的实时数据驱动——每栋楼的人数、能耗、温度与 CO₂，昼夜与天气、人车流动，以及精确到楼层的校园步行导航。
            video: media/spaces/polyu-twin-loop.mp4
            poster: media/spaces/polyu-twin-poster.jpg
            numbered: false
            layers: [照片级实景三维, 实时数据看板, 能耗热力图, 楼层级孪生, 校园步行导航, 谷歌街景]
          - name: Kowloon Light Field
            kind: 平台
            stages: [1]
            tagline: 逐时、逐 5 米看清城市里的阳光，服务建筑，也服务低空飞行。
            description: 九龙核心区的三维光场数字孪生：在 5 米体素网格上逐时解算全年的太阳直射、天空散射与建筑反射，从地面一直到离地 120 米。上层是低空工作台：无人机飞行演示、香港全区追光盈亏相图（追光是赚电还是倒贴电）、比较航线的净电量账本，以及就近可停靠回血的位置。
            video: media/spaces/kowloon-lightfield-loop.mp4
            poster: media/spaces/kowloon-lightfield-poster.jpg
            numbered: false
            layers: [全年三维方向光场, 直射、散射与反射, 街谷剖切, 无人机飞行演示, 追光盈亏相图, 就近停靠回血]
---
