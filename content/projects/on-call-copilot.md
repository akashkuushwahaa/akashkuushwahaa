---
title: On-call Copilot
slug: on-call-copilot
summary: An AI incident copilot for Kubernetes that diagnoses alerts from quoted cluster evidence and proposes a fix that runs only after a human approves it.
tags: [Python, LangGraph, Kubernetes, QLoRA, Ollama, Redis, Helm, Terraform, AWS, FastAPI]
repo: https://github.com/akashkuushwahaa/On-call-Copilot
featured: true
role: Solo build
period: Dec 2026
order: 3
---

# On-call Copilot

An incident copilot that runs inside a Kubernetes cluster. When an alert fires,
it gathers evidence, asks an LLM for the root cause, checks the quotes in the
answer against that evidence, and proposes a fix in Discord. The fix runs only
after someone with the approver role clicks Approve.

Over 30 live fault injections on a demo app, it named the right category every
time and the right action 25 times. A small fine-tuned model does the first
triage step inside the cluster.

## The problem

Small teams on Kubernetes rarely have a dedicated SRE. When something breaks at
3 a.m., someone has to dig through pod status, events, logs and rollout history,
then decide whether to roll back. An LLM can help, but it can cite log lines
that never existed, and it can change the cluster on its own. The design starts
from stopping both.

## How it works

```pipeline
alert | Alertmanager calls a FastAPI webhook, which queues the alert on a Redis stream | bearer token required, duplicates dropped by fingerprint
triage | A fine-tuned Qwen3-0.6B on in-cluster Ollama suggests a category | Gemini takes over if it fails or answers "unknown"
evidence | Pod status, events, container logs, rollout history and deployment readiness | read-only, known secret formats redacted
diagnose | Gemini names a root cause, quotes the evidence and proposes one action
verify | Code checks the quotes, the action and its target | anything that fails becomes "no action"
approve | The graph pauses while Discord shows Approve and Reject | expires after 30 minutes
execute | Roll back, restart a pod or scale up, within the allowed namespaces
recheck | Waits for the alert to clear, then replies with the outcome
```

The webhook, the worker and the Discord bot are one Python service, so there is
one image to ship and debug.

## Decisions that mattered

**Check the model in code.** A quote is kept only if it appears in the evidence
that was fetched. The action must be legal for the diagnosed category, and the
target must come from the evidence. The evidence sits inside a random tag for
each run, so log content cannot close the fence and pose as instructions.

**Enforce approval in three places.** In the graph, the only way to the execute
step is an approved pause. In CI, a test fails if any module but one calls a
Kubernetes write API. In the cluster, RBAC limits writes to patching deployments
and deleting pods in allow-listed namespaces.

**Approvals are durable and single use.** Checkpoints live in Redis on a
persistent volume, so a pending approval survives a restart. The Discord bot, the
operator CLI and the expiry sweep must each win one atomic claim before the graph
resumes.

**Never roll back to the bad version.** One fault can raise two alerts, and so
two incidents. Approving the second after the cooldown would have restored the
broken release. The copilot now records the revision it rolled back from and
refuses to return to it.

**A small model for the small job.** Triage is a short classification on every
alert, so I fine-tuned Qwen3-0.6B with QLoRA on alerts harvested from fault
injections. It runs on CPU in the cluster. It also learned to answer "unknown",
which hands anything unfamiliar to Gemini.

**Cloud that turns itself off.** Terraform brings the stack up on one EC2
instance with no inbound ports. The instance terminates itself after a set number
of hours, so a forgotten demo cannot keep running.

## Results

The live eval injects ten kinds of fault, three times each, into a demo app on
k3d and scores what the copilot does.

| | Live eval, 24 Dec 2026 (30 runs) |
|---|---|
| Right category | 30 of 30 |
| Right action | 25 of 30 |
| Executed fixes that cleared the alert | 19 of 19 |
| Median time from alert to diagnosis | 14.8 s |

The triage step on its own, on 30 held-out demo alerts:

| Model | Correct | Median latency |
|---|---|---|
| Fine-tuned Qwen3-0.6B, laptop CPU | 30 of 30 | 0.71 s |
| Gemini Flash-Lite | 23 of 30 | 2.21 s |
| Qwen3-0.6B before fine-tuning, laptop CPU | 15 of 30 | 8.52 s |

On 51 alerts from outside the demo, the fine-tuned model answered "unknown" to
50 and passed them to Gemini.

Separate live checks, with a person clicking the buttons in Discord on k3d:
Approve rolled `orders` back and the alert cleared, and a pending approval
survived a restart.

A replay of the recorded incidents runs in CI and fails if accuracy drops below
set thresholds. The full numbers, misses included, are in the
[eval report](https://github.com/akashkuushwahaa/On-call-Copilot/blob/main/eval/REPORT.md),
and the model is on
[Hugging Face](https://huggingface.co/akashkuushwahaa/oncall-triage-qwen3-0.6b-GGUF).

## What the numbers don't show

- It is my own demo app and its alerts are templated. The scores show it handles
  faults it knows, not that it generalises.
- The run before this one scored 93% on category and 80% on action. I then added
  category definitions to the prompt, so this is a new run, not a held-out test.
- A script approved the fixes during the eval.
- All five action misses ended in "no action" where a fix was expected. Three
  were connection exhaustion, which it diagnoses but never offers to fix.
- On AWS only the diagnosis loop has run, on 21 December. It has not been rerun
  there with the fine-tuned model.
