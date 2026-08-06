# Build a Coding Agent

Build a coding agent step by step, from a `while` loop, a handful of tools, and
a system prompt — powered by **Pi**, so it rides an existing ChatGPT/Codex
subscription with no per-token billing.

> A coding agent is a loop: it asks a model what to do, runs the tool the model
> asked for, hands back the result, and repeats until the model says it's done.

```
┌─────────────────────────────────────────────────────────┐
│  you type a task                                         │
│        │                                                 │
│        ▼                                                 │
│   ┌─────────┐   tools + messages   ┌───────────┐         │
│   │  LOOP   │ ───────────────────▶ │   MODEL   │         │
│   │         │ ◀─────────────────── │  (via Pi) │         │
│   └─────────┘   text or tool call  └───────────┘         │
│        │                                                 │
│   model wants a tool?  ── yes ──▶ run it, append result, │
│        │                          loop again             │
│        no                                                │
│        ▼                                                 │
│   print answer, wait for you                             │
└─────────────────────────────────────────────────────────┘
```

## Run it

```bash
cd agent
node agent.mjs            # starts the REPL once we've built it
```

The one thing you need working up front is the **model connection**
(`agent/model.mjs`) — it's provided and already rides the subscription. You
build everything else.

## Where to look

| Path | What it is |
|------|-----------|
| **`site/index.html`** | The guided walkthrough. Every step has the exact code with copy buttons. |
| **`stations/`** | The ordered build steps. One markdown card per step. |
| **`system-prompt.md`** | The agent's behaviour, loaded at Station 7. |
| **`agent/`** | The code you write. `model.mjs` is given; the rest is yours. |
| **`problems/`** | Test codebases to run the finished agent on. |
| **`FACILITATOR.md`** | Run notes and timing. |

## The plan (~75 min full, or a 60-min compressed path)

1. **Intro** (5m) — the loop, above.
2. **Stations 1–8** (~53m) — build the REPL, then tools, then the prompt.
3. **Run on a broken repo** (10m) — point it at a `problems/` repo.
4. **Wrap** (5m) — what to add next.

Only have 60 minutes? See the **hard 60-minute path** in
[`FACILITATOR.md`](FACILITATOR.md) — merge Stations 4+5, timebox 7, skip 8, and
protect the final run.

Start at [`stations/00-intro.md`](stations/00-intro.md).
