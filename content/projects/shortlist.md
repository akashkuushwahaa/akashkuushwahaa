---
title: Shortlist
slug: shortlist
summary: A self-hosted AI job search agent with hybrid search, local-model fit scores checked in code, company research, and no paid APIs.
tags: [TypeScript, Next.js, PostgreSQL, pgvector, Ollama, pg-boss, Playwright, MCP]
repo: https://github.com/akashkuushwahaa/Self-Hosted-AI-Job-Search-Agent
live: https://shortlist-five-virid.vercel.app
featured: true
role: Solo build
order: 2
---

# Shortlist

A job search agent that runs on your own machine. It pulls live jobs from 45
companies' public career boards, ranks them against your profile, scores fit
with a local model, researches companies with a headless browser and tracks
applications. The live demo runs on recorded data and needs no sign-up.

## The problem

Job boards rank by recency or paid placement, not by fit, and AI job tools
usually lean on paid APIs or free tiers that run out. I wanted a search that
ranks by fit, explains its scores, and keeps working at no cost.

## How it works

```pipeline
ingest | Public boards on Greenhouse, Lever, Ashby, SmartRecruiters, Workable and Recruitee, validated with Zod into one job shape | none needs an API key
embed | `nomic-embed-text` runs locally; only new or changed jobs are re-embedded
search | Postgres full-text and pgvector results are merged by reciprocal rank fusion
score | `qwen2.5:7b` returns structured JSON; code decides seniority and location, then caps the score
research | Headless Chromium reads a company's own site and the model writes a brief | only sites on a curated list
track | A drag-and-drop board with notes and follow-up dates
```

A pg-boss worker repeats ingest, embed and score every day, and streams progress
to the browser over Postgres `LISTEN/NOTIFY` and server-sent events.

## Decisions that mattered

**The model extracts, code decides.** The 7B model pulls facts out of a posting
more reliably than it judges them. So it returns the required years and quotes
the location rule, and code makes the call. A quoted rule counts only if the
posting really has a rule sentence naming that place.

**Claims are checked against their source.** A company brief keeps a product or
technology name only if the crawled pages contain it. On PostHog's site the
model listed 8 technologies, and none appeared on the pages it read. Tailored
resume points work the same way: each needs a quote that is really in the
resume.

**One database for everything.** Relational data, full-text search, vectors, the
job queue and pub/sub all live in Postgres. For a self-hosted app, that is one
thing to run and back up.

**Hybrid search with a cutoff.** Vector search always returns something, however
far away. A measured distance cutoff lets a nonsense query return nothing
instead of the 100 nearest jobs.

**A demo that does not expire.** Demo mode swaps the database server for PGlite,
Postgres compiled to WASM, loaded from a committed snapshot with recorded model
output. It deploys on Vercel's free plan with no database, model or API key.

## Results

| | Before | After |
|---|---|---|
| Results for a nonsense query | 100 | **0** |
| Profile embedding per page load | ~85 ms | **~1–2 ms** |
| A crashed worker's job stays blocked | up to 3 h | **~80 s** |

CI runs lint, typecheck, tests, migrations and a production build, then serves
the demo and loads every public page in headless Chromium.

## What I would change

The check on tailored applications catches invented skills and tools, not softer
inflation such as "significant contributions". I would add a second model pass
that has to cite evidence for each sentence. The match eval is also small, and
its labels need human review before I would quote its numbers.
