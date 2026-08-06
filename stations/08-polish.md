# Station 8 — Polish (pick 1–2, ~6 min)

**Goal:** the agent works. Now make it feel real. Pick whatever the room finds
most interesting — these are independent, grab-bag style.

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
this). We keep `model.mjs` a black box today, so **don't wire it up live** —
instead talk through *why* streaming matters for UX even though the total time is
identical, and where it'd plug in. (Facilitators: the swap lives in
`model.mjs`'s comments if someone really wants to see it after.)

### C. Pretty tool output
Make the `⚙ tool(...)` lines readable: dim them, show a ✓/✗, truncate long args.
A coding agent lives or dies on whether a human can *follow along*.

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

The agent is a little nicer to use than it was 6 minutes ago. That's it.

➡️ Next: [`09-boss-fight.md`](09-boss-fight.md) — let it loose.
