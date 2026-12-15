---
layout: note
lang: en
section: blog
title: "Why record a tool timeout if the request succeeded?"
summary: "Separate the outcome of an agent run from a failed tool attempt and account for 920 ms of extra latency."
project: alayavis
demo: agent
date: 2026-12-15 11:00:00 +0800
permalink: /en/blog/agent-retries/
---

Switch between the two synthetic traces above. Both requests return an answer, but the retry costs the user another 920 milliseconds. A dashboard showing only request success would miss that delay.

## Find the operation blocking the answer

The model chooses two tools. Search and lookup run concurrently, and the model waits for both results. In the normal run, search finishes at 670 ms and lookup at 740 ms. Making search 100 ms faster would have no effect on response time.

In the second run, search starts at 370 ms and times out after 800 ms. The agent waits 120 ms and retries. The new attempt takes 370 ms and finishes at 1660 ms. Lookup still finishes at 740 ms.

| Milestone | Normal | Tool retry |
| --- | ---: | ---: |
| Both results available | 740 ms | 1660 ms |
| Answer generation begins | 770 ms | 1690 ms |
| Request completes | 1280 ms | 2200 ms |

The extra latency is **1660 − 740 = 920 ms**. Adding the timeout, backoff and retry durations would also count the 370 ms we would have spent waiting for lookup anyway.

## Record the request and its attempts separately

I would use a root span for the request and a child span for each model call and each tool attempt. The first search attempt times out. The next succeeds. Both carry the same tool name and logical call ID, with different attempt numbers. In the diagram, `tool.retry` is the second attempt at `tool.search`.

This preserves the timeout even though the user received a response. A recovered child error need not mark the entire request as failed. See [OpenTelemetry’s guidance on recording errors](https://opentelemetry.io/docs/specs/semconv/general/recording-errors/).

## Three questions for a dashboard

- **Completion rate.** What fraction of requests returned an answer?
- **Tool timeouts.** What fraction of individual tool attempts timed out?
- **Retry latency.** How does end-to-end latency differ for runs with and without retries, grouped by task, model and tool selection?

The exact difference is known in this controlled example. In production, requests that require retries may also be more complex. Whether the answer was correct requires a separate quality evaluation.
