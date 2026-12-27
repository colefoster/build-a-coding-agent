// Talks to the model via Pi's ModelRuntime (rides the local ChatGPT/Codex
// subscription — no API key).
//
//   const reply = await callModel(messages, tools)
//     reply.text       -> string (may be '')
//     reply.toolCalls  -> [{ id, name, arguments }] (may be [])
//
// messages: [{ role, content, tool_calls?, tool_call_id? }]
//   system | user | assistant ({ content, tool_calls }) | tool ({ tool_call_id, content })
// tools:    [{ name, description, parameters /* JSON schema */ }]

import { ModelRuntime } from '@earendil-works/pi-coding-agent'
import { contentText } from '@earendil-works/pi-ai'

const PROVIDER = process.env.PI_PROVIDER || 'openai-codex'
const MODEL_ID = process.env.PI_MODEL || 'gpt-5.6-sol'
const THINKING = process.env.PI_THINKING || 'medium'

let _runtime
let _model

async function ensureModel() {
  if (_model) return _model
  _runtime = await ModelRuntime.create()
  _model = _runtime.getModel(PROVIDER, MODEL_ID)
  if (!_model) {
    const have = (await _runtime.getAvailable()).map(m => `${m.provider}/${m.id}`)
    throw new Error(
      `\nModel "${PROVIDER}/${MODEL_ID}" not available on this machine.\n` +
      `Is Pi logged into the subscription here?\n` +
      (have.length ? `Available models:\n  ${have.join('\n  ')}\n` : `No models available — log in first.\n`) +
      `You can also override with PI_PROVIDER / PI_MODEL env vars.\n`,
    )
  }
  return _model
}

// Codex models need to see their own reasoning signatures again on the next
// turn, but this file exposes a simplified message shape. So: cache each real
// assistant turn and swap it back in when that turn is replayed.
const rawAssistants = [] // { key, raw }
const toolNameById = new Map()
const now = () => Date.now()
const keyOf = (toolCalls, text) =>
  toolCalls && toolCalls.length
    ? 'tc:' + toolCalls.map(c => c.id).sort().join(',')
    : 'tx:' + (text || '')

function toSdkContext(messages, tools) {
  let systemPrompt
  const out = []
  for (const m of messages) {
    if (m.role === 'system') {
      systemPrompt = systemPrompt ? `${systemPrompt}\n\n${m.content}` : m.content
    } else if (m.role === 'user') {
      out.push({ role: 'user', content: m.content, timestamp: now() })
    } else if (m.role === 'assistant') {
      const hit = rawAssistants.find(r => r.key === keyOf(m.tool_calls, m.content))
      if (hit) { out.push(hit.raw); continue }
      // fallback reconstruction (rare — only for hand-authored messages)
      const content = []
      if (m.content) content.push({ type: 'text', text: m.content })
      for (const c of m.tool_calls || []) {
        content.push({ type: 'toolCall', id: c.id, name: c.name, arguments: c.arguments })
      }
      out.push({
        role: 'assistant',
        content,
        provider: PROVIDER,
        model: MODEL_ID,
        stopReason: content.some(x => x.type === 'toolCall') ? 'toolUse' : 'endTurn',
        timestamp: now(),
      })
    } else if (m.role === 'tool') {
      out.push({
        role: 'toolResult',
        toolCallId: m.tool_call_id,
        toolName: toolNameById.get(m.tool_call_id) || 'tool',
        content: [{ type: 'text', text: String(m.content) }],
        isError: false,
        timestamp: now(),
      })
    }
  }
  const sdkTools = (tools || []).map(t => ({
    name: t.name,
    description: t.description,
    parameters: t.parameters,
  }))
  return { systemPrompt, messages: out, tools: sdkTools }
}

export async function callModel(messages, tools = []) {
  const model = await ensureModel()
  const context = toSdkContext(messages, tools)
  const assistant = await _runtime.completeSimple(model, context, { reasoning: THINKING })

  if (assistant.stopReason === 'error') {
    throw new Error(`Model call failed: ${assistant.errorMessage || 'no reason given'}\nNot logged in? Run "npx pi" here, then type /login.`)
  }

  const toolCalls = assistant.content
    .filter(c => c.type === 'toolCall')
    .map(c => ({ id: c.id, name: c.name, arguments: c.arguments }))
  const text = contentText(assistant.content)

  rawAssistants.push({ key: keyOf(toolCalls, text), raw: assistant })
  if (rawAssistants.length > 200) rawAssistants.shift()
  for (const c of toolCalls) toolNameById.set(c.id, c.name)

  return { text, toolCalls }
}

// `node model.mjs` — smoke-test the connection without the rest of the agent.
if (import.meta.url === `file://${process.argv[1]}`) {
  const reply = await callModel(
    [{ role: 'user', content: 'Reply with exactly: connection ok' }],
    [],
  )
  console.log('model says:', JSON.stringify(reply.text))
}
