---
title: Job Application Assistant
slug: job-application-assistant
summary: One structured-output model call that compares a resume with a job post and drafts the cover letter, bullet rewrites and interview questions for you to review.
tags: [Python, OpenAI API, Pydantic, Streamlit, pdfplumber]
repo: https://github.com/akashkuushwahaa/job-application-assistant
role: Solo build
order: 4
---

# Job Application Assistant

A workspace that reads your resume and a job post, estimates how well they
match, and drafts a cover letter, bullet rewrites and interview questions. It
also tracks each application afterwards. It runs as a Streamlit app or from the
command line.

## The problem

Tailoring an application is useful, repetitive work, and it is easy to stop
doing it after the first few.

The obvious risk in automating it is worse than wasted time. A model that writes
a nice cover letter will happily claim you know Kubernetes.

## How it works

```pipeline
parse | Text is extracted from a PDF, DOCX or TXT resume; the job posting is pasted in | size, page and length limits apply
generate | One OpenAI call returns the fit analysis, cover letter, bullet suggestions and interview questions together
validate | The response must match a Pydantic schema, or the run fails with an error | checks structure, not truth
save | The drafts and job details go to SQLite, or Postgres when hosted | the resume text itself is not stored
review | You edit the drafts, export the letter and track the application's status
```

## Decisions that mattered

**One structured call.** The analysis and the drafts come back in a single typed
response, so there is one request to pay for and one schema to validate. The
trade-off is that no step can be checked or retried on its own.

**Grounding by instruction.** The prompt tells the model to use only facts from
the resume, to mark absent requirements as missing or partial, and to quote the
resume line behind each rewritten bullet. The schema makes that quote a required
field. No code compares it with the resume, so an invented claim can still get
through.

**Resume and job post are untrusted input.** Both are passed as data, and the
prompt tells the model never to follow instructions found inside them.

**Nothing is sent for you.** The tool ends at editable drafts, because the person
applying is accountable for what the application claims.

## Results

I have not measured its accuracy or the time it saves, so there are no numbers
here. The test suite covers parsing, storage, exports and the app itself with
mocked model responses. It does not judge the quality of the output.

## What I would change

First, check every quote against the resume text in code and reject the ones that
are not there. Then build a labeled set for the match score. After building one
for the Code Review Agent, I would not ship a scoring feature without it again.
