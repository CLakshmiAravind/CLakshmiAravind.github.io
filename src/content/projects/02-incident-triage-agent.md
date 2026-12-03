---
title: "Autonomous Log & Incident Triage Agent"
summary: "Pure-Python stateful AI agent that investigates production alerts across service logs, deployment history, and engineering runbooks, then pauses for Human-in-the-Loop (HITL) approval before executing remediations."
order: 2
featured: true
techStack:
  - Python
  - Stateful FSM
  - SQLite Checkpointer
  - FastAPI
  - SSE Streaming
  - Pytest
metrics:
  - "Human-in-the-Loop (HITL) Gated Execution"
  - "SQLite Persistent State Checkpointing"
  - "Deterministic Offline Unit Tests"
githubUrl: "https://github.com/CLakshmiAravind/incident_triage_agent"
---

## Overview

A **pure-Python stateful AI agent** (zero framework magic) built to investigate production alerts across service logs, deployment history, and engineering runbooks. Before taking any mutating action—such as creating an incident ticket or executing a remediation—the agent **pauses for Human-in-the-Loop (HITL) approval**.

## State Machine Architecture

The agent runs as an explicit finite-state machine (FSM) persisted to SQLite:

1. **`INVESTIGATING`:** Runs read-only diagnostic tools (service logs, recent deploys, runbooks) with a `max_steps` guardrail.
2. **`AWAITING_APPROVAL`:** Intercepts gated/mutating tool calls and pauses execution, persisting full state to SQLite.
3. **`EXECUTING` / `COMPLETED`:** Resumes on human approval to execute the ticket or remediation, or returns to `INVESTIGATING` if rejected with human feedback.
4. **`REJECTED` / `FAILED`:** Handles explicit cancellations and bounded failure states cleanly.

## Key Engineering Highlights

- **Real-time Observability:** FastAPI + Server-Sent Events (SSE) streams live tool calls, reasoning steps, and HITL approval prompts to the web UI.
- **Resilience & Guardrails:** Includes exponential backoff for LLM calls, `max_steps` loop protection, and deterministic offline `pytest` suites requiring no API key.
