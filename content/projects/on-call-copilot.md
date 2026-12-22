---
title: On-call Copilot
slug: on-call-copilot
summary: An AI incident copilot for Kubernetes that diagnoses alerts from quoted cluster evidence and proposes a fix that runs only after a human approves it. In progress.
tags: [Python, LangGraph, Kubernetes, Redis, Helm, Terraform, AWS, FastAPI]
repo: https://github.com/akashkuushwahaa/On-call-Copilot
featured: true
role: Solo build
period: Dec 2026 – present, in progress
order: 3
---

# On-call Copilot

An incident copilot that runs inside a Kubernetes cluster. When an alert fires,
it gathers evidence, asks an LLM for the root cause, checks the quotes in the
answer against that evidence, and proposes a fix in Discord. The fix runs only
after someone with the approver role clicks Approve.

**This project is still in progress.** Diagnosis and fix-with-approval work
today. The accuracy eval and a fine-tuned triage model come next.

## The problem

Small teams on Kubernetes rarely have a dedicated SRE. When something breaks at
3 a.m., someone has to dig through pod status, events, logs and rollout history,
then decide whether to roll back. An LLM can help, but it can cite log lines
that never existed, and it can change the cluster on its own. The design starts
from stopping both.

## How it works

```pipeline
alert | Alertmanager calls a FastAPI webhook, which queues the alert on a Redis stream | duplicates are dropped by fingerprint
triage | A LangGraph run starts for the incident, checkpointed in Redis
evidence | Pod status, events, container logs, rollout history and deployment readiness | read-only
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

**Cloud that turns itself off.** Terraform brings the stack up on one EC2
instance with no inbound ports. The instance terminates itself after a set number
of hours, so a forgotten demo cannot keep running.

## Results so far

| | Verified |
|---|---|
| Diagnosis on AWS, 21 Dec 2026 | 3 of 3 injected faults diagnosed with quotes found in the evidence |
| Approve in Discord, on k3d | `orders` rolled back and the alert cleared |
| Restart with an approval pending | The approval survived, and Reject then left the cluster unchanged |
| Second approval of the same incident | Refused |
| Test suite | 89 tests |

These are live checks, not an accuracy score. On the AWS run, only one of the
three category labels matched the injected fault.

## What comes next

The eval is next: a catalog of ten faults, a job that injects them, and a CI gate
that blocks regressions. It should put a number on the two weak spots I already
see, category labels that vary between runs and crash diagnoses that often come
back without quotes. After that, I plan to fine-tune a model of about 0.5B
parameters for triage and compare it with the larger prompted one.
