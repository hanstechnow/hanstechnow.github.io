---
layout: project
lang: en
section: projects
key: heartlang
permalink: /en/projects/heartlang/
title: HeartLang
subtitle: Self-supervised pre-training for ECG signals
summary: Co-author at KDD 2024 AIDSH Workshop. Treats each heartbeat as a "word" and continuous rhythm as a "sentence" to pre-train ECG representations on unlabeled recordings.
role: Co-author · KDD 2024 AIDSH Workshop
---

## Core idea

Slicing an electrocardiogram (ECG) with fixed-length windows often cuts a single heartbeat in half. HeartLang uses individual heartbeats as the basic unit—like words in a sentence—so the model can learn both the morphology of each beat and the rhythm across consecutive beats.

## Method overview

The pipeline detects heartbeats via QRS complexes, learns a discrete ECG vocabulary, and masks parts of the sequence so the model learns to predict missing beats from surrounding context. Pre-training and downstream evaluations were conducted on PTB-XL.

## My involvement

I co-authored the KDD 2024 AIDSH Workshop paper linked above.
