# Station 1 — Hello, model (5 min)

**Goal:** prove the connection. One message in, one answer out.

## Why

If this works, auth, subscription, and Pi are all good, and the rest is building
on top. If it doesn't, fix it now.

## Build

In `agent/agent.mjs`:

```js
import { callModel } from './model.mjs'

const messages = [
  { role: 'system', content: 'You are a terse assistant.' },
  { role: 'user', content: 'In one sentence: what is a coding agent?' },
]

const reply = await callModel(messages, [])   // no tools yet
console.log(reply.text)
```

```bash
node agent.mjs
```

## Done when

A one-sentence answer prints.

## Stretch

- Change the system message to `'You only speak in haiku.'` and re-run.
- Log the whole `reply` object. What's in it besides `text`?

Next: [`02-the-loop.md`](02-the-loop.md)
