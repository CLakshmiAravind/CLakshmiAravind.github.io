---
title: "Why Hybrid Search (Dense + BM25 + RRF) Beats Pure Vector RAG"
description: "Lessons from building a Hybrid RAG service from scratch: why dense embeddings miss error codes and CLI flags, and how Reciprocal Rank Fusion fixes it."
pubDate: 2026-12-03
tags:
  - RAG
  - Qdrant
  - BM25
  - Python
draft: false
---

When building Retrieval-Augmented Generation (RAG) systems for engineering documentation, logs, or runbooks, **pure dense vector search has a blind spot**: exact tokens.

## The Exact-Match Problem

Dense embedding models like `all-MiniLM-L6-v2` excel at semantic similarity—matching *"the gateway is rate limiting requests"* to documentation about HTTP 429 throttling. However, when an engineer searches for:

- Specific error codes like `ERR_GW_429` or `ERR_OOM_137`
- Exact CLI flags like `--drain-timeout=45s`
- Service identifiers or environment variable names

Dense vectors often rank semantically adjacent paragraphs higher than the exact chunk containing the literal token.

## Combining Dense Vectors + BM25 with RRF

In [Hybrid RAG Assistant](https://github.com/CLakshmiAravind/hybrid_rag_assistant), we run two retrievers in parallel:

1. **Qdrant Dense Vector Search** for semantic intent.
2. **BM25 Lexical Search** for exact keyword and error-code precision.

Instead of tuning brittle weighted averages across incompatible score distributions (cosine similarity vs. unbounded BM25 scores), **Reciprocal Rank Fusion (RRF)** merges the two ranked lists using only their rank positions:

```python
def reciprocal_rank_fusion(ranked_lists: list[list[str]], k: int = 60) -> list[str]:
    scores: dict[str, float] = {}
    for results in ranked_lists:
        for rank, doc_id in enumerate(results, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return sorted(scores, key=scores.get, reverse=True)
```

## Measuring the Impact

On our 17-query evaluation dataset, pure vector search achieved **94.1% Hit@1 (0.9706 MRR)**, while **Hybrid RRF** reached **100.0% Hit@1 (1.0000 MRR)**—eliminating exact-token misses without sacrificing semantic recall.
