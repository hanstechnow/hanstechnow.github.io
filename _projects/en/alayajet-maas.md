---
layout: project
lang: en
section: projects
key: alayajet-maas
permalink: /en/projects/alayajet-maas/
title: AlayaJet-MaaS
subtitle: Agent tools and request latency analysis
summary: At Taihao Information, I built web retrieval, OCR and document analysis tools for a model serving platform. When one page took 6.6 seconds to fetch, I timed each stage and traced 6.5 seconds to the wait for upstream response headers.
role: Intern at Taihao Information · Gateway and Python SDK development
---

## Following a search result to its source

A search snippet can help an agent choose a page while leaving out the code or caveats it needs to answer a question. I connected Web Search and Web Fetch in the Go gateway and Python SDK. Callers can select a result and retrieve its title and Markdown body using one key with both permissions.

To check that the gateway returned the full page, I selected the Python 3.13 documentation from four results. In the 49,196 characters returned, I found a `relative_to` code example and notes on symbolic links that the snippet had omitted.

The gateway checks permissions, applies rate limits and tracks usage and charges separately for each tool. I tested that a search-only key could not fetch a page and that cancelling at the selection step never triggered a fetch. The web retrieval work was merged into the main branch.

## Where did 6.6 seconds go?

I fetched three public documentation pages twice each in a local test against a live upstream service. I measured the wait for headers, body transfer and parsing separately.

{% include fetch-timings.html %}

The two slowest requests spent **97–98%** of their time waiting for upstream response headers. That narrowed the investigation to the time before the body arrived. Six observations could not distinguish upstream queueing, crawling or caching effects.

I added a preview, stage timings and cancellation to the test page. I also fixed a gateway error that classified a timeout while reading the body as a protocol error.

## Reading pages and extracting fields

Someone checking an invoice may need the original text. Someone entering it into a ledger may only need the date and amount. I implemented separate interfaces for those tasks.

- **OCR** uses PaddleOCR-VL-1.8 to read PNGs and PDFs. It preserves page order and blank pages so a reader can match each result to the original.
- **Document analysis** uses OvisOCR3 to return requested fields as structured data, answer questions about a document and extract tables.

I tested both models locally with invoices, contracts, tables and multi-page PDFs. I also checked how the service handled damaged files, blank pages and repeated requests. The document tools reached local integration testing, with review and deployment acceptance still pending at this stage.
