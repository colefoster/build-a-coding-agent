# Build a Coding Agent — from scratch, in an hour

A growth-session mob project. We build our own coding agent from nothing but
a `while` loop, a handful of tools, and a system prompt — powered by **Pi**
(so we ride an existing ChatGPT/Codex subscription, no per-token billing).

> **The whole idea in one sentence:** a coding agent is a loop that asks a
> model what to do, runs the tool the model asked for, hands back the result,
> and repeats until the model says it's done.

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

The only thing you need working up front is the **model connection**
(`agent/model.mjs`) — that's provided and already rides the subscription. We
build everything else together.

## Where to look

| Path | What it is |
|------|-----------|
| **`site/index.html`** | The guided walkthrough — open this on the shared screen and drive from the top. Every step has the exact code with copy buttons. |
| **`stations/`** | The ordered build steps. One markdown card per step. |
| **`system-prompt.md`** | The agent's brain. We iterate on this live. |
| **`agent/`** | The code we write. `model.mjs` is given; the rest is us. |
| **`problems/`** | Test codebases to unleash the finished agent on. |
| **`FACILITATOR.md`** | Cole's run-of-show + timing. |

## The plan (~75 min full, or a 60-min compressed path)

1. **Intro** (5m) — the loop, above.
2. **Stations 1–8** (~53m) — build the REPL, then tools, then the prompt.
3. **Boss fight** (10m) — point it at a `problems/` repo and watch it work.
4. **Wrap** (5m) — what would we add next?

Only have 60 minutes? See the **hard 60-minute path** in
[`FACILITATOR.md`](FACILITATOR.md) — merge Stations 4+5, timebox 7, skip 8, and
protect the boss fight.

Start at [`stations/00-intro.md`](stations/00-intro.md).
