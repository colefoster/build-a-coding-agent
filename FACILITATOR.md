# Facilitator guide (Cole) — run-of-show

## Before the session (5 min, do this once on the shared Mac Mini)

```bash
git clone <this-repo> build-a-coding-agent
cd build-a-coding-agent/agent
npm install
node model.mjs        # MUST print: model says: "connection ok"
```

If `node model.mjs` fails, the machine isn't logged into the Pi/Codex
subscription — fix that first (it's the one hard prerequisite). Everything
downstream depends only on this working.

Then open **`site/index.html`** in a browser on the shared screen. That's the
board the room drives from.

## The one thing to get right

The mob builds `agent/agent.mjs` and `agent/tools.mjs` from scratch, following
`stations/`. `agent/model.mjs` is **given** and already works — do not let the
room rabbit-hole into how it talks to the model. That's the black box on
purpose. Their job is the loop, the tools, and the prompt.

## Timing (~75 min at full pace — see the 60-min path below)

Honest math: the stations sum to ~63 min + 5 intro + 5 wrap ≈ **73–75 min**. Don't
pretend it's 60 or you'll guillotine the boss fight (the payoff). Plan for 75, or
run the compressed path.

| Time | Station | Notes |
|------|---------|-------|
| 0:00 | 0 — mental model | Draw the loop on a whiteboard. No code. |
| 0:05 | 1 — hello model | Fast. Just proves the pipe. |
| 0:10 | 2 — the loop | The REPL. Everyone should chat with it. |
| 0:15 | 3 — read_file ⭐ | **Slow down here.** The tool-call pattern is the whole lesson. Use snippet C (the full merged file) if the REPL rewire stalls. |
| 0:25 | 4 — list + write | Speed round, split the room. |
| 0:31 | 5 — edit_file | "Tool design is prompt design." |
| 0:37 | 6 — run_bash | The approval gate. Safety talk. |
| 0:44 | 7 — system prompt | **Spend words here, not code.** Edit the brain live. |
| 0:52 | 8 — polish | Pick 1–2 from the menu. |
| 0:58 | 9 — boss fight ⭐ | Ends ~1:08. If you're tight, cut into this earlier — it's the payoff. |

Rotate the driver every station. Nobody types for more than ~7 minutes.

### The hard 60-minute path
If you only have an hour, protect Stations 3, 7, and 9 and compress the rest:
- **Merge Stations 4 + 5** into one "add three tools" pass (~8 min) — list_files,
  write_file, edit_file back to back.
- **Hard-timebox Station 7** to 5 minutes (one prompt rewrite + one before/after run).
- **Skip Station 8** entirely (it's polish).
- That lands the boss fight around 0:48 with room to breathe.

## Escape hatches

- **A station stalls?** The complete, working code is in `solution/`
  (`solution/agent.mjs`, `solution/tools.mjs`). Paste the relevant piece and
  move on — the learning is in the discussion, not in debugging typos.
- **Want to skip straight to the payoff?** `solution/agent.mjs` is a full agent.
  Run it against a problem to show where they're headed:

  ```bash
  cp -r problems/01-fix-the-bug /tmp/boss && cd /tmp/boss
  # use the ABSOLUTE path to where you cloned the repo (~ shown here):
  node ~/build-a-coding-agent/solution/agent.mjs
  # then type: "the tests are failing, fix them"
  ```

- **Model too slow / too eager?** `PI_THINKING=low node agent.mjs` for snappier
  turns during live building; bump to `medium`/`high` for the boss fight.

## Verified working

The reference agent in `solution/` was run end-to-end against
`problems/01-fix-the-bug` and took it from 3/4 → 4/4 passing (explore → run
tests → edit → re-run). The model connection, the tool loop, and the boss fight
all work on this stack.

## If the room wants to go further (bonus discussion)

- How does this compare to the real **Pi** harness? (Same loop — Pi just
  delegates the loop to its SDK and has a battle-tested tool set + prompt.)
- Sub-agents, diff/undo, tool allowlisting, MCP, context compaction, streaming.
- Point the finished agent at *this very repo* and have it add a new tool. 🤯
