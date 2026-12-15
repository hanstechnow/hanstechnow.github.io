---
layout: project
lang: en
section: projects
key: tradescore
permalink: /en/projects/tradescore/
title: TradeScore
subtitle: Multi-broker trade reconciliation & review tool
summary: Built for my own trading across CITIC Securities and IBKR. Imports and deduplicates both statement formats, matches buy/sell lots with FIFO, and generates reconciliation tables and performance charts.
role: Solo design and development
---

## Why I built it

Using both CITIC Securities and Interactive Brokers (IBKR) made reviewing my own trades messy: the two brokers export completely different statement formats, a single sell often closes multiple earlier buys, and mixing fees, dividends, and unrealized swings makes manual spreadsheets error-prone.

I wanted a local tool built around one rule: every fill and fee has to reconcile to the cent before looking at high-level strategy stats.

## Core implementation

- **Statement ingestion & deduplication**: Wrote importers for CITIC Securities statements and IBKR Flex reports that normalize fills, fees, and cash/dividend events into one schema and filter out duplicates on re-import.
- **FIFO lot matching**: Matches sells against the oldest open lots (FIFO) to cleanly separate realized P&L from the cost basis of remaining holdings.
- **Storage & visualization**: Uses SQLite for trade records and cached market prices, Pandas for metric calculations, FastAPI for the backend API, and ECharts for equity, drawdown, and benchmark views.

## Keeping reconciliation separate from strategy stats

The interface splits **trade-by-trade reconciliation** from **strategy review**. The first view verifies every symbol's fills, fees, and dividends; the second summarizes win rate, average gain/loss ratio, maximum drawdown, and benchmark comparison—so any unusual number can be traced right back to the raw fills.
