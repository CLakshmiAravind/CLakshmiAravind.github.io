---
title: "QLoRA Fine-Tuned JSON API Extractor (Qwen2.5-3B)"
summary: "Fine-tuning Qwen2.5-3B-Instruct using 4-bit QLoRA + Unsloth on a T4 GPU to convert messy natural-language DevOps requests into strict, Pydantic-validated JSON API payloads with GGUF export for local Ollama."
order: 3
featured: true
techStack:
  - QLoRA / Unsloth
  - Qwen2.5-3B-Instruct
  - Pydantic
  - GGUF / Ollama
  - FastAPI
  - Google Colab T4
metrics:
  - "4-bit QLoRA (r=16, lora_alpha=16)"
  - "240 Train / 32 Val / 48 Test Split"
  - "GGUF q4_k_m Local Export"
githubUrl: "https://github.com/CLakshmiAravind/qlora_finetune_json_api"
---

## Overview

Fine-tuning a compact **3B open-weight LLM** (`Qwen2.5-3B-Instruct`) using **4-bit QLoRA + Unsloth** on Google Colab (15 GB T4 VRAM) to convert messy natural-language DevOps requests into **strict, Pydantic-validated JSON API payloads** across 4 automation actions: `scale_service`, `restart_pod`, `create_incident`, and `toggle_feature_flag`.

## Engineering Workflow

1. **Local Dataset Generation & Validation:** Generates and validates `train.jsonl` (240 examples), `val.jsonl` (32), and `test.jsonl` (48) against strict Pydantic discriminated union schemas (`src/schemas.py`).
2. **4-Bit QLoRA Training on T4 GPU:** Evaluates the base `Qwen2.5-3B-Instruct` model, fine-tunes with LoRA (`r=16`, `lora_alpha=16`, 3 epochs), and exports both the LoRA adapter and `q4_k_m` GGUF weights.
3. **Evaluation & Local Serving:** Compares JSON Parse %, Schema Valid %, Action Match %, Exact Match %, and latency against a prompted large-model baseline (`gemini-2.5-flash`), and serves locally via FastAPI, CLI, or Ollama.
