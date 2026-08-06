# Station 6 — `run_bash` + an approval gate (7 min)

**Goal:** give the agent a shell — but make it ask before it runs anything.

## Why

`run_bash` is the tool that turns a chatbot into a coding agent: it can run
tests, install deps, grep, git, build. It's also the tool that can `rm -rf` your
afternoon. So we add a **human approval gate** — the same "Allow this command?"
prompt every real agent has.

## Build — a tool that pauses for a human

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

## Talking points

- **Denial is information.** We return "DENIED" as a normal result instead of
  throwing — the model reads it and picks another approach.
- **We truncate output** to 4000 chars. Why? A `npm install` can dump 50k lines
  and blow the context window. Every real harness truncates tool output.
- **Auto-approve mode?** Real agents let you allowlist safe commands. That's a
  great stretch: skip the prompt if the command starts with `ls`, `cat`,
  `node --test`, `git status`…

➡️ Next: [`07-system-prompt.md`](07-system-prompt.md) — the agent's personality.
