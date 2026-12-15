---
layout: note
lang: en
section: blog
title: "How do you match one sale to two purchases?"
summary: "Reconcile FIFO lots, fees and the remaining cost after a partial sale."
project: tradescore
demo: fifo
date: 2026-12-15 09:00:00 +0800
permalink: /en/blog/matching-lots/
---

All trades and amounts here are fictional. Prices and fees are in yuan. After two purchases, a sale of 150 units consumes half the second lot. How should the ledger split that lot’s purchase fee?

## Match quantities first

| Trade in order | Units | Unit price | Fee |
| --- | ---: | ---: | ---: |
| Buy lot 1 | 100 | 10.00 | 1.00 |
| Buy lot 2 | 100 | 12.00 | 1.00 |
| Sell | 150 | 13.00 | 1.50 |

First in, first out (FIFO) takes units from the oldest open lot. The first lot supplies 100 units, leaving 50 to match. The second lot supplies those 50 and stays in the queue with 50 units left.

Allocate each fee in proportion to the units matched. The cost of units sold includes the entire purchase fee on lot 1 and half the fee on lot 2. The remaining units retain 0.50. Split the sale fee the same way, assigning 1.00 to the first match and 0.50 to the second.

## Reconcile the two matches

| Source | Cost including buy fee | Net sale proceeds | Realized gain |
| --- | ---: | ---: | ---: |
| 100 units from lot 1 | 1,001.00 | 1,299.00 | 298.00 |
| 50 units from lot 2 | 600.50 | 649.50 | 49.00 |
| Total | 1,601.50 | 1,948.50 | 347.00 |

Check the proceeds against the original sale. Selling 150 units at 13 less a fee of 1.50 yields 1,948.50. Subtract the matched cost of 1,601.50 for a **realized gain of 347 yuan**.

## Test the open lot too

The remaining cost is 50 × 12 + 0.50 = **600.50 yuan**. Add that to the matched cost and you recover the full 2,202 yuan spent on the two purchases.

A useful test checks the remaining quantity, the unallocated fee, and the total cost separately. A routine that charges the entire second purchase fee upfront will still pass the quantity check. The fee check will catch it.
