---
layout: project
lang: en
section: projects
key: microdoc
permalink: /en/projects/microdoc/
title: MicroDoc
subtitle: Multimodal EEG & facial expression analysis tool
summary: Undergraduate national innovation project (rated Outstanding; National First Prize). Synchronized continuous EEG streams with facial video keyframes, trained a spatiotemporal Transformer, and built a PySide6 desktop tool.
role: EEG modeling, multimodal alignment & desktop app
---

## Background

MicroDoc was my national undergraduate innovation project at South China Normal University, focused on assisted assessment for disorders of consciousness. Recording brain activity and facial responses together hits a basic engineering hurdle first: EEG devices output continuous waveforms, while cameras capture discrete frames. Before any joint modeling makes sense, both streams need to live on the same timeline.

## What I built

- **EEG preprocessing & modeling**: Handled signal preprocessing and spatiotemporal feature extraction, and built a Transformer with spatiotemporal attention.
- **Video-to-EEG synchronization**: Used MTCNN for face detection and alignment, extracted keyframes, and synced them with the EEG timeline.
- **Desktop client**: Built a PySide6 desktop application so researchers could inspect signal features and classification outputs side by side.

## Results & recognition

The model reached **93.73% emotion classification accuracy on the public SEED dataset** (note: this benchmarks EEG emotion recognition and does not establish clinical diagnostic accuracy).

The project received Guangdong provincial student innovation funding, completed the national undergraduate innovation program with an *Outstanding* rating, and won National First Prize at the 2023 College Student Digital Media Technology and Creativity Competition.

[SCNU project listing (page 6, in Chinese)](https://statics.scnu.edu.cn/pics/xtw/2024/0601/1717236668837402.pdf#page=6)
