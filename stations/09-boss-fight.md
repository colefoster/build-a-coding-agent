# Station 9 — Run on a broken repo (10 min)

**Goal:** point your agent at a broken codebase it has never seen and have it fix
the failing test to green.

## Setup

The `../problems/` folder has self-contained mini-repos, each with a failing
test that defines "done". Copy one somewhere the agent can freely edit:

```bash
cp -r ../problems/01-fix-the-bug /tmp/boss && cd /tmp/boss
node --test        # see it FAIL first — this is the target
```

Now run your agent **from inside that folder** so its tools operate there:

```bash
node /path/to/agent/agent.mjs
```

Give it the task from the problem's `README.md`, e.g.:

> "The tests in this folder are failing. Read them, find the bug, fix the code,
> and run `node --test` until everything passes."

## What to watch for

- Does it **explore** first (`list_files`, `read_file`) or charge in blind?
- Does it **run the tests** to see the failure before editing?
- When a tool errors, does it **recover**?
- Does it **stop** when green, or keep fiddling?

Each of those behaviours traces back to a line in your system prompt. If it does
something wrong, change the prompt rather than the code, then re-run.

## The problems

| Folder | Task | Skill it tests |
|--------|------|----------------|
| `01-fix-the-bug` | One failing test, one bug | read → reason → edit → verify |
| `02-add-a-feature` | Implement a stubbed function | build from a spec + tests |
| `03-make-tests-green` | Several failures across files | multi-file navigation |
| `04-greenfield` | Empty dir + a spec | create files from nothing |

## Win condition

`node --test` prints all green.

## Wrap-up questions

- What was the smallest change that made the biggest behaviour difference?
  (Usually the prompt.)
- What would you add next: sub-agents, a diff viewer, undo, memory, MCP tools?
- How is this different from — and the same as — Claude Code, Cursor, or Pi?
  (Same loop. They have more, better tools and a tuned prompt.)
