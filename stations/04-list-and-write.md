# Station 4 — `list_files` + `write_file` (6 min)

**Goal:** two more tools, same pattern as Station 3. Add both to `tools.mjs`.

## Why

`read_file` alone is a read-only agent. `list_files` lets it explore a repo it's
never seen; `write_file` lets it change things.

## Build — add both to the `tools` array

```js
import { readFile, writeFile, readdir } from 'node:fs/promises'

// ...inside the tools array, alongside read_file:

{
  name: 'list_files',
  description: 'List files and folders in a directory (default: current dir).',
  parameters: {
    type: 'object',
    properties: { dir: { type: 'string', description: 'Directory path' } },
  },
  run: async ({ dir = '.' }) => {
    const entries = await readdir(dir, { withFileTypes: true })
    return entries.map(e => (e.isDirectory() ? `${e.name}/` : e.name)).join('\n')
  },
},
{
  name: 'write_file',
  description: 'Write (or overwrite) a text file with the given content.',
  parameters: {
    type: 'object',
    properties: {
      path: { type: 'string' },
      content: { type: 'string' },
    },
    required: ['path', 'content'],
  },
  run: async ({ path, content }) => {
    await writeFile(path, content, 'utf8')
    return `Wrote ${content.length} chars to ${path}`
  },
},
```

## Done when

- **"What files are in this folder?"** → it calls `list_files`.
- **"Create hello.txt that says hi"** → it calls `write_file`, and the file
  actually appears on disk.

## Watch out

`write_file` overwrites the *whole* file. Fine for new files, risky for edits —
that's why Station 5 exists.

Next: [`05-edit-file.md`](05-edit-file.md)
