import { createInterface } from 'node:readline/promises'
import { stdin, stdout } from 'node:process'
import { callModel } from './model.mjs'

const rl = createInterface({ input: stdin, output: stdout })
const messages = [{ role: 'system', content: 'You are a terse assistant.' }]

stdout.write('> ')
for await (const line of rl) {
  const input = line.trim()
  if (input === '/exit' || input === '/quit') break
  if (!input) { stdout.write('> '); continue }

  messages.push({ role: 'user', content: input })
  const reply = await callModel(messages)
  messages.push({ role: 'assistant', content: reply.text })
  console.log(reply.text + '\n')

  stdout.write('> ')
}

rl.close()
