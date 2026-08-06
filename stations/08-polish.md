# Station 8 — Polish (pick 1–2, ~6 min)

**Goal:** the agent works. These refinements make it nicer to use. They're
independent — pick one or two.

## Menu

### A. A safety rail: max steps
Right now the inner loop is `while (true)`. If the model gets stuck in a tool
loop, it runs forever (and burns the subscription). Cap it — and **`return`** the
message (don't `console.log` it) so the REPL prints it like any other answer:

```js
async function runTurn(messages) {
  for (let step = 0; step < 25; step++) {
    // ...the existing loop body (callModel, push, tool calls)...
  }
  return '⚠ hit step limit'
}
```

### B. Streaming text (discussion only — don't edit `model.mjs`)
Real agents stream tokens as they arrive (Pi's SDK exposes `streamSimple` for
this). `model.mjs` stays a black box here, so don't wire it up. Streaming
improves UX even though total time is identical; the swap lives in `model.mjs`'s
comments if you want to see it later.

### C. Pretty tool output
Make the `⚙ tool(...)` lines readable: dim them, show a ✓/✗, truncate long args.
Following along is easier when the tool log is legible.

```js
const dim = s => `\x1b[2m${s}\x1b[0m`
console.log(dim(`  ⚙ ${call.name} ${JSON.stringify(call.arguments).slice(0, 80)}`))
```

### D. A `grep` tool
Add search so the agent can find code without reading every file:

```js
{
  name: 'grep',
  description: 'Search files recursively for a regex. Returns matching lines with file:line.',
  parameters: {
    type: 'object',
    properties: { pattern: { type: 'string' }, dir: { type: 'string' } },
    required: ['pattern'],
  },
  run: async ({ pattern, dir = '.' }) => {
    const { execFile } = await import('node:child_process')
    const { promisify } = await import('node:util')
    try {
      const { stdout } = await promisify(execFile)('grep', ['-rn', pattern, dir])
      return stdout.slice(0, 3000) || '(no matches)'
    } catch { return '(no matches)' }
  },
},
```

### E. Cost / token awareness
The subscription hides the dollars, but the model still returns usage. Talk
about *why* context size matters: every tool result you feed back is re-sent on
every subsequent turn. This is why we truncate.

## Done when

The agent is a little nicer to use than it was 6 minutes ago.

Next: [`09-boss-fight.md`](09-boss-fight.md)
