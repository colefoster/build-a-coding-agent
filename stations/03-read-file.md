# Station 3 — First tool: `read_file` (10 min) ⭐

**The most important station.** Once the model can call ONE tool, every other
tool is copy-paste. Slow down and make sure everyone sees the pattern.

## The pattern (say it out loud)

1. **Describe** the tool to the model (name + description + JSON schema of args).
2. Model replies with a **tool call** instead of text: "run `read_file` with
   `{path: 'x'}`".
3. **We** run the actual JS function.
4. We append the **result** as a `tool` message.
5. We call the model **again** so it can use what it learned.

Step 5 means the loop now has an **inner loop**: keep calling the model as long
as it keeps asking for tools.

## Build

### a) Define the tool (new file `agent/tools.mjs`)

```js
import { readFile } from 'node:fs/promises'

export const tools = [
  {
    name: 'read_file',
    description: 'Read a UTF-8 text file and return its contents.',
    parameters: {
      type: 'object',
      properties: { path: { type: 'string', description: 'File path to read' } },
      required: ['path'],
    },
    run: async ({ path }) => await readFile(path, 'utf8'),
  },
]

export const byName = Object.fromEntries(tools.map(t => [t.name, t]))
```

### b) Teach the loop to run tools

Replace the single `callModel` in `agent.mjs` with an **inner loop** that drains
tool calls before returning to the human:

```js
import { tools, byName } from './tools.mjs'

async function runTurn(messages) {
  while (true) {
    const reply = await callModel(messages, tools)
    messages.push({ role: 'assistant', content: reply.text, tool_calls: reply.toolCalls })

    if (reply.toolCalls.length === 0) {
      return reply.text                       // model is done, talk to human
    }

    for (const call of reply.toolCalls) {
      const tool = byName[call.name]
      let result
      try {
        result = await tool.run(call.arguments)
      } catch (err) {
        result = `ERROR: ${err.message}`      // feed errors back, don't crash
      }
      console.log(`  ⚙  ${call.name}(${JSON.stringify(call.arguments)})`)
      messages.push({ role: 'tool', tool_call_id: call.id, content: String(result) })
    }
  }
}
```

### c) Rewire the REPL

**Delete Station 2's `callModel` line and its `assistant` push** — `runTurn` does
both now — and call `runTurn` instead. If you paste instead of replace, you get a
double model call and `agent › undefined`. Here is the **complete `agent.mjs`**
after this step (safe to paste over the whole file):

```js
import { callModel } from './model.mjs'
import { createInterface } from 'node:readline/promises'
import { tools, byName } from './tools.mjs'

const rl = createInterface({ input: process.stdin, output: process.stdout })
const messages = [
  { role: 'system', content: 'You are a helpful coding agent. Use tools to complete tasks.' },
]

async function runTurn(messages) {
  while (true) {
    const reply = await callModel(messages, tools)
    messages.push({ role: 'assistant', content: reply.text, tool_calls: reply.toolCalls })

    if (reply.toolCalls.length === 0) return reply.text

    for (const call of reply.toolCalls) {
      const tool = byName[call.name]
      let result
      try {
        result = await tool.run(call.arguments)
      } catch (err) {
        result = `ERROR: ${err.message}`
      }
      console.log(`  ⚙ ${call.name}(${JSON.stringify(call.arguments)})`)
      messages.push({ role: 'tool', tool_call_id: call.id, content: String(result) })
    }
  }
}

while (true) {
  const input = await rl.question('\nyou › ')
  if (input === 'exit') break
  messages.push({ role: 'user', content: input })
  const answer = await runTurn(messages)
  console.log(`\nagent › ${answer}`)
}
rl.close()
```

## Done when

Ask: **"what's in README.md?"** — the agent calls `read_file`, then answers
using the contents. You'll see the `⚙ read_file(...)` line fly by.

## Stretch

- What happens if it asks to read a file that doesn't exist? (It should — the
  error goes back and it recovers. That's the point of the `try/catch`.)

➡️ Next: [`04-list-and-write.md`](04-list-and-write.md) — now it's just adding verbs.
