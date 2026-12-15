---
layout: project
lang: en
section: projects
key: tradescore
permalink: /en/projects/tradescore/
title: TradeScore
subtitle: Local-first trade review, quant research & multi-agent analysis platform
summary: Evolved from a multi-broker FIFO ledger into a local-first trading review and quant research system—combining CITIC/IBKR reconciliation, an 8.3M-bar local market research store with vectorized pattern search, a multi-agent & bounded ReAct workflow runtime, isolated PP-OCRv5 filing parsing, and Feishu/GitHub Actions automation.
role: Solo architecture, development & ongoing iteration
---

## From a reconciliation script to a full system

TradeScore started as a small tool to solve a concrete personal headache: trading across both CITIC Securities and Interactive Brokers (IBKR) meant dealing with mismatched statement formats, partial lot fills, fees, dividends, and currency conversion that constantly broke spreadsheets.

Once the real fill ledger and market history lived cleanly in local SQLite, the system naturally grew into an end-to-end workflow covering **reconciliation → quantitative research → pre-market planning → post-hoc verification**.

One architectural rule runs through every layer: **compute deterministically first, reason with LLMs second**. Accounting, market caches, factor math, and risk guardrails stay in deterministic Python; LLMs and agents operate strictly inside whitelisted tools and verifiable evidence boundaries—never fabricating numbers.

## 1. Multi-broker reconciliation & quantitative diagnostics

- **Ingestion & exact accounting**: Parses CITIC Securities Excel statements (including reverse-calculating missing fees from settlement cash flows and cross-format deduplication) and pulls IBKR fills via the two-step Flex Web Service API. Automatically tracks cash events (dividends, dividend-tax adjustments, convertible-bond coupons, IPO settlements) and computes FIFO realized P&L, diluted cost basis, and per-symbol ledgers.
- **Structured performance & behavior analytics**: Codifies classic trading review metrics—Van Tharp R-multiples and 30/50-trade rolling expectancy, Sweeney MAE/MFE entry/exit timing scores (with forward-adjusted rebased A-share series), CAPM α/β regression against CSI 300 / S&P 500, 1,000-run Bootstrap drawdown simulation and quarter-Kelly sizing, portfolio heat, HHI sector concentration, and behavioral bias checks (disposition effect, revenge trading, overtrading).
- **Archaeology backfill mode**: Ranks older untagged trades by absolute P&L and surfaces objective market cues (breakout/volume spikes, post-exit drift, holding-period K-line charts) with confidence-scored tag suggestions to help complete trade journals honestly.

## 2. Local market research layer & quantitative tools

- **Two-tier market storage**: Keeps a shared multi-source online daily bar cache (AkShare / Sina / Eastmoney / Tencent / YFinance fallback) alongside a **physically isolated local research DB (`SQLite WAL`)** that directly reads binary `.day` files from TDX/CITIC desktop clients. Verified against 7,952 A-share stocks, ETFs, and indices (**8.33M+ daily bars**), with SHA-256 incremental re-imports skipping unchanged files in ~7.8 seconds.
- **Quant research modules**: Built A-share market breadth tracking, 7 classic academic factors plus a hot-discovered restricted OHLCV expression factor library (with market-wide cross-sectional reference scores), an **exact 4-term P&L decomposition** (market, stock-relative, execution/horizon residual, fees), and **NumPy-vectorized full-market similar-pattern retrieval** across 5,500+ stocks (~3.62M candidate windows) with strict look-ahead date isolation.

## 3. Multi-agent pipeline & bounded ReAct workflows

- **Multi-agent stock analysis**: Deterministic code first computes technical, personal trade-history, and risk snapshots. Three specialist agents (Technical, Position Coach grounded in my own historical fills/plans, and Risk) output structured JSON views, followed by an explicit disagreement summary and weighted synthesis by a Decision Agent—enforced by a **hard code-level risk veto** (`high` risk or `veto_buy` forces `buy → hold`). Every run is archived and auto-verified against real market moves 5 and 20 trading days later to calibrate future runs.
- **Bounded ReAct & review runtime**: A custom workflow runtime (`queued / running / done / failed / interrupted / cancelled`) powers market fact-checking, trade-history Q&A, day-plan verification/revision, blogger note auditing, and restricted paper-factor drafting. Enforces strict tool whitelists, step/time/revision caps, mandatory evidence-ID citations, cooperative cancellation, and checkpoint resume (reusing read-only observations without replaying writes).

## 4. Filing OCR, corporate-action tracking & automation

- **Isolated financial-report OCR (`PP-OCRv5`)**: Queries and downloads official CNINFO annual/quarterly PDFs and runs `PP-OCRv5` + `PP-StructureV3` inside an **isolated subprocess Python runtime** so OCR packages never pollute the analytics environment. Preserves page PNGs, table coordinates, and manual verification versions before computing margins, cash-flow quality, and leverage ratios.
- **Regulatory workflow tracking & multi-channel delivery**: Tracks CNINFO announcements along convertible-bond, M&A, and earnings timelines; integrates a **Feishu bot** (Webhook daily digests + Stream long-connection two-way commands without a public IP) and **GitHub Actions** workflows that generate scheduled pre-market reports and next-day plans delivered over email.

## Engineering discipline & testing

Organized cleanly across `importers/`, `core/`, `analytics/`, `ai/`, and `routes/`, backed by isolated offline `pytest` suites using temporary SQLite DBs, mock LLMs, and synthetic binary fixtures (including 201 tests covering the agent/workflow/plan regression suite and 151 tests covering P&L decomposition and similar-pattern retrieval). Every module explicitly surfaces sample thresholds and data boundaries rather than claiming black-box prediction.
