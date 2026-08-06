# Station 0 — The mental model (5 min, no code)

## A coding agent is a loop

The model just outputs text. What gives it hands is the **harness**: the loop
around the model.

```
messages = [ system prompt ]

loop:
    reply = model(messages, tools)      # what should we do?
    messages.append(reply)

    if reply asks to use a tool:
        result = run that tool           # give it hands
        messages.append(result)
        continue                         # let the model see the result
    else:
        show reply.text to the user      # it's talking to us
        wait for the next human message
```

## The three things you own

Everything interesting lives in three places, and you build all three:

1. **Tools** — the verbs. `read_file`, `write_file`, `edit_file`, `run_bash`,
   `list_files`. Each is ~10 lines of plain JS.
2. **The loop** — detect tool calls, run them, feed results back.
3. **The system prompt** — who the agent is and how it should behave.

## The one thing you don't own

Talking to the model. That's `agent/model.mjs`, provided for you. It rides a
ChatGPT/Codex subscription through **Pi**, so there's no API key and no
per-token bill. Its contract:

```js
import { callModel } from './model.mjs'

const reply = await callModel(messages, tools)
// reply.text        -> string the model said (may be empty)
// reply.toolCalls   -> [{ id, name, arguments }]  (may be empty)
```

That's the only black box. Everything else is yours.

Next: [`01-hello-model.md`](01-hello-model.md)
