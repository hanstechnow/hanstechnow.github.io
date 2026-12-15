---
layout: note
lang: en
section: blog
title: "Why did the request take 120 milliseconds?"
summary: "Account for overlapping spans and the gaps between them."
project: alayavis
demo: trace
date: 2026-12-15 10:00:00 +0800
permalink: /en/blog/reading-a-trace/
---

This request and its timestamps are fictional. The request takes 120 milliseconds. Two operations inside it take 70 and 60 milliseconds. That adds up to 130. Where did the extra 10 milliseconds come from?

## Put the spans on one timeline

A trace records the operations involved in a request. Each span marks the start and end of one operation. Set the start of the parent request to zero and measure all times in milliseconds.

| Span | Start | End | Duration |
| --- | ---: | ---: | ---: |
| Parent request | 0 | 120 | 120 |
| Child A | 10 | 80 | 70 |
| Child B | 50 | 110 | 60 |

When B starts at 50 ms, A still has 30 ms to go. Adding their durations counts that stretch twice. Subtract the overlap and the time covered by at least one child comes to **70 + 60 − 30 = 100 ms**.

Now look at the edges. Neither child covers the first 10 ms or the last 10 ms. Add those 20 ms back and the total comes to 120 ms. The apparent 10 ms discrepancy hides two effects. We counted 30 ms twice and left 20 ms out.

## Count each interval once

For a longer list, sort the spans by start time and track the furthest endpoint seen so far. Each span contributes only the part that extends beyond that endpoint. This snippet assumes every child falls within the parent.

```python
spans = [(10, 80), (50, 110)]
covered = end = 0
for left, right in sorted(spans):
    covered += max(0, right - max(left, end))
    end = max(end, right)
print(covered, 120 - covered)  # 100 20
```

## What happened in the other 20 ms?

The gaps tell us when neither child was active. The parent could have been parsing input, waiting to run, or encoding the response. Adding timestamps around those steps would help distinguish them. The gaps alone tell us little about how much CPU time the request used.
