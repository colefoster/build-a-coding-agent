// ─────────────────────────────────────────────────────────────────────────
//  agent.mjs — OUR coding agent. We build this together, station by station.
//
//  Right now it does almost nothing. Follow the cards in ../stations/ and
//  grow it. The section markers below map 1:1 to the stations.
//
//  Run it with:  node agent.mjs
// ─────────────────────────────────────────────────────────────────────────

import { callModel } from './model.mjs'
// STATION 3+: import your tools once tools.mjs exists
// import { tools, byName } from './tools.mjs'

// ── STATION 1: prove the connection ──────────────────────────────────────
// Delete this block once Station 2 is working.
const messages = [
  { role: 'system', content: 'You are a terse assistant.' },
  { role: 'user', content: 'In one sentence: what is a coding agent?' },
]

const reply = await callModel(messages, [])   // no tools yet
console.log(reply.text)

// ── STATION 2: the conversation loop ─────────────────────────────────────
// Replace Station 1 with a REPL. See stations/02-the-loop.md.

// ── STATION 3+: the tool loop ────────────────────────────────────────────
// Add an inner loop that runs tool calls and feeds results back.
// See stations/03-read-file.md — this is the heart of the agent.
