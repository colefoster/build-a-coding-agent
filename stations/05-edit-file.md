# Station 5 — `edit_file`: surgical changes (6 min)

**Goal:** let the agent change *part* of a file without rewriting the whole
thing.

## Why

Real coding agents almost never rewrite whole files — they do targeted
find-and-replace. It's cheaper, safer, and it's how Claude Code / Cursor / the
Pi harness all actually edit. We're building the real pattern in ~12 lines.

## Build — add to `tools.mjs`

```js
import { readFile, writeFile } from 'node:fs/promises'

{
  name: 'edit_file',
  description:
    'Replace an exact string in a file with a new string. ' +
    'The old string must appear EXACTLY ONCE. Prefer this over write_file for edits.',
  parameters: {
    type: 'object',
    properties: {
      path: { type: 'string' },
      old: { type: 'string', description: 'Exact text to find (must be unique)' },
      new: { type: 'string', description: 'Text to replace it with' },
    },
    required: ['path', 'old', 'new'],
  },
  run: async ({ path, old, new: replacement }) => {
    const before = await readFile(path, 'utf8')
    const count = before.split(old).length - 1
    if (count === 0) throw new Error(`"${old}" not found in ${path}`)
    if (count > 1) throw new Error(`"${old}" appears ${count}× in ${path} — make it unique`)
    await writeFile(path, before.replace(old, replacement), 'utf8')
    return `Edited ${path}`
  },
},
```

## Done when

- Create a file with `write_file`.
- Ask the agent to change one line in it → it uses `edit_file`, not `write_file`.
- The "must be unique" guard fires if you ask it to change something ambiguous —
  and the agent *recovers* because the error goes back to it.

## Talking point

Notice we made the tool **strict** (unique-match-or-error) rather than
permissive. Strict tools that fail loudly make the *model* smarter, because it
sees the failure and adjusts. Sloppy tools that silently do the wrong thing make
the agent worse. **Tool design is prompt design.**

➡️ Next: [`06-run-bash.md`](06-run-bash.md) — the powerful, scary one.
