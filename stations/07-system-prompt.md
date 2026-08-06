# Station 7 — The system prompt: the agent's brain (8 min)

**This is where the mob spends its words, not its code.** The tools give the
agent *hands*; the system prompt gives it *judgment*. Small wording changes
here change behaviour more than any code you've written today.

## Build — load the prompt from a file

Stop hard-coding the system string. Read it from `../system-prompt.md` so we can
edit the agent's brain without touching JS:

```js
import { readFile } from 'node:fs/promises'
const systemPrompt = await readFile(new URL('../system-prompt.md', import.meta.url), 'utf8')

const messages = [{ role: 'system', content: systemPrompt }]
```

Now open [`../system-prompt.md`](../system-prompt.md) on the shared screen and
edit it *live*. No restart needed for prompt experiments beyond re-running.

## What a good coding-agent prompt covers

Work through these as a group — add a line for each, then test:

1. **Identity & goal** — "You are a coding agent operating in a real
   repository. Complete the user's task by using tools."
2. **The workflow** — "Explore before you edit: read files and list the
   directory first. Make the smallest change that works."
3. **Tool discipline** — "Prefer `edit_file` over `write_file`. Never guess a
   file's contents — read it first."
4. **Verification** — "After changing code, run the tests with `run_bash` and
   keep going until they pass."
5. **When to stop** — "When the task is done and verified, stop and summarize
   what you changed in 1–2 sentences. Don't ask permission for obvious steps."
6. **Tone** — terse, no filler.

## The experiment (do this!)

Pick a task from `../problems/`. Run it **twice**:

- Once with a one-line prompt (`You are a helpful assistant.`).
- Once with your crafted prompt.

Watch how differently the *same model* behaves. That gap is the system prompt.
This is the single highest-leverage file in the whole project — which is exactly
why real harnesses (including Pi's) treat "the prompt file" as the main product.

## Talking points

- **Prompt = policy.** Code decides what's *possible*; the prompt decides what's
  *habitual*.
- **Show, don't scold.** "Read a file before editing it" beats "don't
  hallucinate file contents."
- **Every rule costs attention.** A 40-line focused prompt beats a 300-line
  kitchen sink.

➡️ Next: [`08-polish.md`](08-polish.md)
