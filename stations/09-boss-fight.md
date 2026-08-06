# Station 9 — Boss fight: unleash it on a real repo (10 min)

**Goal:** point your homemade agent at a broken codebase it has never seen and
watch it fix itself to green.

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

## What to watch for (narrate it as a group)

- Does it **explore** first (`list_files`, `read_file`) or charge in blind?
- Does it **run the tests** to see the failure before editing?
- When a tool errors, does it **recover**?
- Does it **stop** when green, or keep fiddling?

Every one of those behaviours traces back to a line in your system prompt. If it
does something dumb, don't fix the code — **fix the prompt** and re-run. That's
the whole game.

## The problems

| Folder | Task | Skill it tests |
|--------|------|----------------|
| `01-fix-the-bug` | One failing test, one bug | read → reason → edit → verify |
| `02-add-a-feature` | Implement a stubbed function | build from a spec + tests |
| `03-make-tests-green` | Several failures across files | multi-file navigation |
| `04-greenfield` | Empty dir + a spec | create files from nothing |

## Win condition

`node --test` prints all green — and your agent, which did not exist an hour
ago, is what got it there.

## Wrap-up prompt for the room (5 min)

- What was the **smallest** change that made the biggest behaviour difference?
  (Almost always the prompt.)
- What would you add next: sub-agents? a diff viewer? undo? memory? MCP tools?
- How is this different from — and the same as — Claude Code / Cursor / Pi?
  (Answer: same loop. They just have more, better tools and a very tuned prompt.)
