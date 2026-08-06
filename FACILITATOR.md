# Run notes

## Before you start (once, on the machine you'll present from)

```bash
git clone <this-repo> build-a-coding-agent
cd build-a-coding-agent/agent
npm install
node model.mjs        # MUST print: model says: "connection ok"
```

If `node model.mjs` fails, the machine isn't logged into the Pi/Codex
subscription — fix that first. It's the one hard prerequisite; everything
downstream depends only on this working.

Then open **`site/index.html`** in a browser to drive from.

## The one thing to get right

`agent/agent.mjs` and `agent/tools.mjs` are built from scratch following
`stations/`. `agent/model.mjs` is **given** and already works — don't rabbit-hole
into how it talks to the model. That's the black box on purpose. The work is the
loop, the tools, and the prompt.

## Timing (~75 min at full pace — see the 60-min path below)

The stations sum to ~63 min + 5 intro + 5 wrap ≈ **73–75 min**. Plan for 75, or
run the compressed path — don't pretend it's 60 or the final run gets cut.

| Time | Station | Notes |
|------|---------|-------|
| 0:00 | 0 — mental model | The loop. No code. |
| 0:05 | 1 — hello model | Fast. Proves the connection. |
| 0:10 | 2 — the loop | The REPL. |
| 0:15 | 3 — read_file | The core station. Use snippet C (the full merged file) if the REPL rewire stalls. |
| 0:25 | 4 — list + write | Two tools, same pattern. |
| 0:31 | 5 — edit_file | Strict find-and-replace. |
| 0:37 | 6 — run_bash | The approval gate. |
| 0:44 | 7 — system prompt | Edit the prompt file, compare before/after. |
| 0:52 | 8 — polish | Pick 1–2 from the menu. |
| 0:58 | 9 — run on a broken repo | Ends ~1:08. If tight, start this earlier. |

## The hard 60-minute path

If you only have an hour, protect Stations 3, 7, and 9 and compress the rest:
- **Merge Stations 4 + 5** into one "add three tools" pass (~8 min) — list_files,
  write_file, edit_file back to back.
- **Hard-timebox Station 7** to 5 minutes (one prompt rewrite + one before/after run).
- **Skip Station 8** entirely (it's polish).
- That lands the final run around 0:48 with room to breathe.

## Escape hatches

- **A station stalls?** The complete, working code is in `solution/`
  (`solution/agent.mjs`, `solution/tools.mjs`). Paste the relevant piece and move
  on.
- **Want to skip ahead?** `solution/agent.mjs` is a full agent. Run it against a
  problem to show where you're headed:

  ```bash
  cp -r problems/01-fix-the-bug /tmp/boss && cd /tmp/boss
  # use the ABSOLUTE path to where you cloned the repo (~ shown here):
  node ~/build-a-coding-agent/solution/agent.mjs
  # then type: "the tests are failing, fix them"
  ```

- **Model too slow / too eager?** `PI_THINKING=low node agent.mjs` for snappier
  turns while building; bump to `medium`/`high` for the final run.

## Verified working

The reference agent in `solution/` was run end-to-end against
`problems/01-fix-the-bug` and took it from 3/4 → 4/4 passing (explore → run
tests → edit → re-run). The model connection, the tool loop, and the broken-repo
run all work on this stack.

## Going further

- How does this compare to the real **Pi** harness? Same loop — Pi delegates the
  loop to its SDK and has a battle-tested tool set and prompt.
- Sub-agents, diff/undo, tool allowlisting, MCP, context compaction, streaming.
- Point the finished agent at this very repo and have it add a new tool.
