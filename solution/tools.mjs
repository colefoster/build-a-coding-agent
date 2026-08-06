// Reference tool set — the finished result of stations 3–6 (+ grep from 8).
// FACILITATOR ONLY: don't show this until the mob has built their own, or use
// it as an escape hatch if a station stalls.

import { readFile, writeFile, readdir } from 'node:fs/promises'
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
  {
    name: 'list_files',
    description: 'List files and folders in a directory (default: current dir).',
    parameters: {
      type: 'object',
      properties: { dir: { type: 'string' } },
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
      properties: { path: { type: 'string' }, content: { type: 'string' } },
      required: ['path', 'content'],
    },
    run: async ({ path, content }) => {
      await writeFile(path, content, 'utf8')
      return `Wrote ${content.length} chars to ${path}`
    },
  },
  {
    name: 'edit_file',
    description:
      'Replace an exact string in a file with a new string. ' +
      'The old string must appear EXACTLY ONCE. Prefer this over write_file for edits.',
    parameters: {
      type: 'object',
      properties: {
        path: { type: 'string' },
        old: { type: 'string' },
        new: { type: 'string' },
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
        return 'DENIED by user.'
      }
      try {
        const { stdout, stderr } = await exec('bash', ['-c', command], { timeout: 30_000 })
        return (stdout + stderr).slice(0, 4000) || '(no output)'
      } catch (err) {
        return `exit ${err.code}: ${(err.stdout || '') + (err.stderr || err.message)}`.slice(0, 4000)
      }
    },
  },
]

export const byName = Object.fromEntries(tools.map(t => [t.name, t]))
