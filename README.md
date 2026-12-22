<h1 align="center">Akash Kushwaha</h1>

<p align="center">
  AI engineer · LLM apps, agents and evals in TypeScript and Python <br/>
  <sub>Ahmedabad, India · Open to work</sub>
</p>

<p align="center">
  <a href="https://akashkuushwahaa.vercel.app"><img src="https://img.shields.io/badge/Portfolio-akashkuushwahaa.vercel.app-0d1117?style=flat-square&logo=vercel&logoColor=white&labelColor=0d1117" alt="Portfolio"/></a>
  <a href="https://github.com/akashkuushwahaa?tab=followers"><img src="https://img.shields.io/github/followers/akashkuushwahaa?label=Followers&style=flat-square&color=0d1117&labelColor=0d1117" alt="Followers"/></a>
  <img src="https://komarev.com/ghpvc/?username=akashkuushwahaa&style=flat-square&color=blue&label=Profile+Views" alt="Profile views"/>
</p>

---

### About

I build LLM applications and AI agents in TypeScript and Python. The work I care about
sits where a product meets a model — getting one to produce something *correct
enough to put in front of a user, repeatedly* turns out to be an engineering
problem more than a prompting one: retrieval, evaluation, guardrails, and
knowing when to keep a human in the loop.

- Shipped full-stack dashboard features as an SDE intern at [CultureX](https://www.culturex.ai) — the Next.js API routes and the React interfaces on top
- Building agent tooling that is measured rather than asserted: labeled eval sets, precision/recall, A/B'd retrieval
- Finishing a B.Tech in Computer Science & Engineering (AI & ML), expected 2027
- Open to collaboration on AI-agent and developer-tooling projects

---

### Tech Stack

**Languages**
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Java](https://img.shields.io/badge/Java-007396?style=flat-square&logo=openjdk&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-4479A1?style=flat-square&logo=mysql&logoColor=white)

**Frontend**
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-2D3748?style=flat-square)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=flat-square&logo=zod&logoColor=white)

**Backend**
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)

**AI & LLM**
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=flat-square&logo=openai&logoColor=white)
![RAG](https://img.shields.io/badge/RAG-1a1a1a?style=flat-square)
![Chroma](https://img.shields.io/badge/Chroma-FF6B6B?style=flat-square)

**Data & Infra**
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=flat-square&logo=amazonwebservices&logoColor=white)

---

### Selected Work

Each of these has a full write-up on the
[portfolio](https://akashkuushwahaa.vercel.app/projects) — the problem, the
decisions that mattered, what the numbers did, and what I would change.

| Project | What it does | Measured |
| :--- | :--- | :--- |
| [Code Review Agent](https://github.com/akashkuushwahaa/code-review-agent) | Advisory PR reviewer built from narrow, measured lenses: security, correctness, dependencies, performance, infra. A verifier must quote the evidence or withdraw, fixes arrive as one-click suggestion blocks, and rejected findings are remembered per repository. Runs as a CLI, a pre-push hook, a GitHub Action or a GitHub App | Security precision **0.87 → 1.00** with the verifier; F1 0.82 → 0.914 from retrieval alone |
| [Shortlist](https://shortlist-five-virid.vercel.app) | Self-hosted AI job search agent ([source](https://github.com/akashkuushwahaa/Self-Hosted-AI-Job-Search-Agent)). Hybrid search over live career-board jobs, fit scores from a local LLM with rules enforced in code, headless-browser company research, application tracker, MCP server | Nonsense-query results **100 → 0** with a measured distance cutoff |
| [On-call Copilot](https://github.com/akashkuushwahaa/On-call-Copilot) *(in progress)* | AI incident copilot for Kubernetes. Diagnoses alerts from cluster evidence, checks every quote in code, and proposes a rollback, restart or scale-up that runs only after a human approves it in Discord. LangGraph, Redis, Helm, Terraform | AWS test run: **3 of 3** injected faults diagnosed with verified quotes; accuracy eval is next |
| [Subscription API](https://github.com/akashkuushwahaa/subscription-tracker) | Full subscription lifecycle over REST — JWT auth, role-scoped routes, edge rate limiting and bot detection, scheduled renewal reminders | — |
| [Job Application Assistant](https://github.com/akashkuushwahaa/job-application-assistant) | Four-stage LLM pipeline that matches a resume to a posting, names the gaps, drafts the letter, rewrites the resume — every claim bound to a parsed fact | **~25 min → under 1 min** per tailored application |

Also on GitHub: [research-copilot](https://github.com/akashkuushwahaa/research-copilot),
[local-task-agent](https://github.com/akashkuushwahaa/local-task-agent),
[threads](https://github.com/akashkuushwahaa/threads).

---

### Coding Activity

<!--START_SECTION:codetime-->
> ⏱️ **154 hrs 42 mins** of tracked coding · since 13 Jun 2026 · **191 days** in
<!--END_SECTION:codetime-->

<!-- <p align="center">
  <img width="70%" alt="Languages breakdown over the last 7 days" src="https://wakatime.com/share/@9a0415d5-b481-447c-acc2-f73a5fed495c/97205440-8516-461d-88bb-afe90e859d74.svg" />
</p>

<p align="center">
  <img width="70%" alt="Coding activity over the last 7 days" src="https://wakatime.com/share/@9a0415d5-b481-447c-acc2-f73a5fed495c/b547308f-f333-4acd-9a55-80414e35ebe8.svg" />
</p> -->


---

<!-- ### GitHub Stats

<p align="center">
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=akashkuushwahaa&show_icons=true&hide_border=true&bg_color=00000000&title_color=58a6ff&text_color=8b949e&icon_color=58a6ff&include_all_commits=true&count_private=true" alt="GitHub stats"/>
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=akashkuushwahaa&layout=compact&hide_border=true&bg_color=00000000&title_color=58a6ff&text_color=8b949e&langs_count=8" alt="Top languages"/>
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com?user=akashkuushwahaa&hide_border=true&background=00000000&stroke=30363d&ring=58a6ff&fire=58a6ff&currStreakLabel=58a6ff&sideLabels=8b949e&dates=8b949e&currStreakNum=c9d1d9&sideNums=c9d1d9" alt="GitHub streak"/>
</p>

--- -->

### Connect

<p align="center">
  <a href="https://akashkuushwahaa.vercel.app"><img src="https://img.shields.io/badge/Portfolio-0d1117?style=flat-square&logo=vercel&logoColor=white" alt="Portfolio"/></a>
  <a href="https://linkedin.com/in/akashkuushwahaa"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>
  <a href="mailto:akashkuushwahaa@gmail.com"><img src="https://img.shields.io/badge/Email-EA4335?style=flat-square&logo=gmail&logoColor=white" alt="Email"/></a>
  <a href="https://akashkuushwahaa.vercel.app/resume"><img src="https://img.shields.io/badge/Resume-0d1117?style=flat-square&logo=readdotcv&logoColor=white" alt="Resume"/></a>
</p>

<p align="center"><sub><i>Float like a Cadillac, sting like a Beemer.</i></sub></p>
