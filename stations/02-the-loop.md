# Station 2 — The conversation loop (5 min)

**Goal:** turn the one-shot call into a REPL you can chat with. Still no tools.

## Why

The agent loop and a chat loop are the *same loop*. Build the chat version
first — it's the skeleton every tool hangs off of.

## Build

Wrap Station 1 in a read-eval-print loop. Keep the `messages` array alive
between turns so the model remembers the conversation.

```js
import { callModel } from './model.mjs'
import { createInterface } from 'node:readline/promises'

const rl = createInterface({ input: process.stdin, output: process.stdout })
const messages = [
  { role: 'system', content: 'You are a helpful coding assistant.' },
]

while (true) {
  const input = await rl.question('\nyou › ')
  if (input === 'exit') break

  messages.push({ role: 'user', content: input })
  const reply = await callModel(messages, [])
  messages.push({ role: 'assistant', content: reply.text })

  console.log(`\nagent › ${reply.text}`)
}
rl.close()
```

## Done when

You can hold a back-and-forth. Ask it something, then ask a follow-up that only
makes sense if it remembered the first — e.g. "my name is Sam" then "what's my
name?"

## Stretch

- Add a `reset` command that clears `messages` back to just the system prompt.

➡️ Next: [`03-read-file.md`](03-read-file.md) — the first tool. This is the big one.
