---
layout: project
lang: en
section: projects
key: alayavis
permalink: /en/projects/alayavis/
title: AlayaVis
subtitle: Live inference trace monitor
summary: Led a three-person intern team at Taihao Information to build a real-time monitoring dashboard that turns scattered module logs into a single request topology and latency timeline.
role: Full-stack intern · Lead of a three-person team
---

## Why we built it

During my internship at Taihao Information, each Alaya inference module logged its own state independently. Whenever a request slowed down or failed, digging through individual logs made it hard to answer two basic debugging questions: which modules did this request actually hit, and which step caused the bottleneck?

AlayaVis was built to turn those live events into a readable call graph and latency timeline.

## What I built

- **Team coordination & API alignment**: Split tasks across a three-person team and aligned event schemas with the upstream SDK and sibling service teams.
- **Live event pipeline**: After the SDK posted events to FastAPI, I built the Redis Pub/Sub subscriber and WebSocket server to push trace (full request) and span (individual step timing) updates to the browser in real time.
- **Dashboard & plugin API**: Built the service topology and timing views with Vue 3, TypeScript, and ECharts so engineers could tell serial waits from parallel execution, plus added a plugin metadata endpoint for the frontend.

## Switching from mock data to live traffic

Early development ran against mocked events, and end-to-end traces initially failed to show up once we tried connecting real producers. I wrote event-replay and integration scripts to trace the pipeline hop by hop, tracked down and fixed a Redis routing issue, and cut the dashboard over to live traffic.

## Interactive demo

Because the internship platform uses internal data, I cannot publish live screenshots. Below is a standalone synthetic-data demo built for this site to illustrate how a trace timeline exposes a tool timeout and retry:
