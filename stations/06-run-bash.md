# Station 6 — `run_bash` + an approval gate (7 min)

**Goal:** give the agent a shell — but make it ask before it runs anything.

## Why

`run_bash` is what turns a chatbot into a coding agent: it can run tests, install
deps, grep, git, build. It can also run destructive commands, so we add a
**human approval gate** — the same "allow this command?" prompt real agents have.

## Build — a tool that pauses for approval

```js
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { createInterface } from 'node:readline/promises'
const exec = promisify(execFile)

async function confirm(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout })
  const answer = await rl.question(question)
  rl.close()
  return answer.trim().toLowerCase() === 'y'
}

{
  name: 'run_bash',
  description: 'Run a shell command in the current directory and return stdout+stderr.',
  parameters: {
    type: 'object',
    properties: { command: { type: 'string' } },
    required: ['command'],
  },
  run: async ({ command }) => {
    if (!(await confirm(`\n  ⚠  run: ${command}\n  allow? [y/N] `))) {
      return 'DENIED by user.'   // fed back to the model — it'll adapt
    }
    try {
      const { stdout, stderr } = await exec('bash', ['-c', command], { timeout: 30_000 })
      return (stdout + stderr).slice(0, 4000) || '(no output)'
    } catch (err) {
      return `exit ${err.code}: ${(err.stdout || '') + (err.stderr || err.message)}`.slice(0, 4000)
    }
  },
},
```

## Done when

- Ask: **"run the tests"** (in a folder that has some) → you get a `[y/N]`
  prompt → press `y` → the agent sees the output and comments on it.
- Press `n` once and watch the model gracefully change course.

## Notes

- **Denial is information.** Returning "DENIED" as a normal result instead of
  throwing lets the model read it and pick another approach.
- **Output is truncated** to 4000 chars. A `npm install` can dump 50k lines and
  blow the context window. Real harnesses truncate tool output.
- **Auto-approve is a stretch.** Real agents let you allowlist safe commands —
  skip the prompt if the command starts with `ls`, `cat`, `node --test`,
  `git status`, and so on.

Next: [`07-system-prompt.md`](07-system-prompt.md)
