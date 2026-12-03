---
title: "Hybrid RAG Assistant with Automated Evals"
summary: "Production-style Hybrid RAG service built from scratch in Python—combining Qdrant dense vector search, BM25 keyword search, Reciprocal Rank Fusion (RRF), Pydantic structured citations, and automated retrieval benchmarks."
order: 1
featured: true
techStack:
  - Python 3.12
  - FastAPI
  - Qdrant
  - BM25
  - Reciprocal Rank Fusion
  - Pydantic
metrics:
  - "100% Hit@1 (Hybrid RRF)"
  - "1.0000 MRR on 17 Eval Queries"
  - "Zero Black-Box RAG Frameworks"
githubUrl: "https://github.com/CLakshmiAravind/hybrid_rag_assistant"
---

## Overview

A production-style **Hybrid RAG (Retrieval-Augmented Generation)** service built from scratch in Python—without black-box orchestration frameworks. Chunking, BM25 tokenization, Qdrant indexing, and RRF rank merging are implemented directly so every retrieval decision is transparent, testable, and measurable.

## Key Engineering Highlights

- **Why Hybrid Search:** Dense embeddings (`all-MiniLM-L6-v2`) capture semantic intent, while BM25 preserves exact matches for error codes (`ERR_GW_429`, `ERR_OOM_137`) and CLI flags (`--drain-timeout=45s`).
- **Reciprocal Rank Fusion (RRF):** Merges ranked results from Qdrant and BM25 without fragile score normalization.
- **Structured Citations:** Enforces a Pydantic `AnswerResponse` (`answer`, `citations`, `is_grounded`) so responses cite exact `chunk_id`s and refuse to hallucinate when context is missing.
- **Async FastAPI Backend:** Uses `asyncio.to_thread` for CPU-bound embedding and PDF parsing so the event loop stays responsive.

## Automated Evaluation Results

Evaluated on `17` ground-truth queries across `7` chunks (`evals/dataset.json`):

| Mode | Hit@1 | Hit@3 | Hit@5 | MRR |
| :--- | :---: | :---: | :---: | :---: |
| `vector` | 94.1% | 100.0% | 100.0% | 0.9706 |
| `bm25` | 100.0% | 100.0% | 100.0% | 1.0000 |
| `hybrid` (RRF) | **100.0%** | **100.0%** | **100.0%** | **1.0000** |
