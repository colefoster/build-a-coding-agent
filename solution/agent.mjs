// Reference agent — the finished result of stations 1–8.
// FACILITATOR ONLY / escape hatch. Run from inside the repo you want it to work
// on:  node /path/to/solution/agent.mjs
//
// Env knobs: PI_MODEL, PI_PROVIDER, PI_THINKING, and AGENT_TASK (run one task
// non-interactively, then exit — handy for demos/tests).

import { callModel } from '../agent/model.mjs'
import { tools, byName } from './tools.mjs'
import { readFile } from 'node:fs/promises'
import { createInterface } from 'node:readline/promises'

const systemPrompt = await readFile(new URL('../system-prompt.md', import.meta.url), 'utf8')
const messages = [{ role: 'system', content: systemPrompt }]
const dim = s => `\x1b[2m${s}\x1b[0m`

async function runTurn() {
  for (let step = 0; step < 25; step++) {
    const reply = await callModel(messages, tools)
    messages.push({ role: 'assistant', content: reply.text, tool_calls: reply.toolCalls })

    if (reply.toolCalls.length === 0) return reply.text

    for (const call of reply.toolCalls) {
      console.log(dim(`  ⚙ ${call.name} ${JSON.stringify(call.arguments).slice(0, 80)}`))
      let result
      try {
        result = await byName[call.name].run(call.arguments)
      } catch (err) {
        result = `ERROR: ${err.message}`
      }
      messages.push({ role: 'tool', tool_call_id: call.id, content: String(result) })
    }
  }
  return '⚠ hit step limit'
}

// Non-interactive mode: AGENT_TASK="..." node agent.mjs
if (process.env.AGENT_TASK) {
  messages.push({ role: 'user', content: process.env.AGENT_TASK })
  console.log(`\nagent › ${await runTurn()}`)
  process.exit(0)
}

// Interactive REPL
const rl = createInterface({ input: process.stdin, output: process.stdout })
console.log('coding agent ready. type a task, or "exit".')
while (true) {
  const input = await rl.question('\nyou › ')
  if (input.trim() === 'exit') break
  messages.push({ role: 'user', content: input })
  console.log(`\nagent › ${await runTurn()}`)
}
rl.close()
