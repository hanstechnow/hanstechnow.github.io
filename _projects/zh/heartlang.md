---
layout: project
lang: zh
section: projects
key: heartlang
permalink: /projects/heartlang/
title: HeartLang
subtitle: 心电信号自监督预训练研究
summary: KDD 2024 AIDSH Workshop 共同作者。把每次心跳当成一个“词”、把连续心律当成“句子”，在未标注的心电数据上做自监督预训练。
role: 共同作者 · KDD 2024 AIDSH Workshop
---

## 核心想法

以前处理心电图（ECG）经常直接按固定时间窗切分，很容易一刀把一个完整的心跳切成了两半。HeartLang 换了个更贴近生理结构的切法：直接以单次“心拍”作为基本单元，就像自然语言里的词一样，而一段连续的心律就是句子。这样模型既能看清单次波形的细节，也能学到前后心跳之间的节律关系。

## 方法简述

具体做法是先通过 QRS 波群定位每个心拍，学习一套离散的心电“词表”；然后在序列里随机遮住一部分心拍，让模型结合上下文去猜被遮住的部分（类似掩码语言模型）。团队在 PTB-XL 数据集上完成了预训练和下游任务评估。

## 我的参与

我参与了 2024 年 KDD AIDSH Workshop 版本的合作研究，上方附有该版本的论文链接与完整作者列表。
