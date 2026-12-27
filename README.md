# build-a-coding-agent

Minimal harness. Right now: a chat loop with no tools.

Needs Node 22.19+ and a ChatGPT Plus or Pro subscription.

```
cd agent
npm install
npx pi          # first time only: type /login, pick ChatGPT Plus/Pro (Codex), then quit
npm run check   # smoke-test the model connection
npm start       # chat loop, /exit to quit
```

- `agent/model.mjs` — the only file that talks to the model. `callModel(messages, tools)`.
- `agent/agent.mjs` — the loop. Everything else gets built here.

## Objectives

One per sitting, in order.

- [ ] Make `tools.mjs` — export an empty `tools` array and a `byName` lookup; pass `tools` into `callModel`
- [ ] Add the tool loop — if `reply.toolCalls` is non-empty, run each, push `{ role: 'tool', tool_call_id, content }`, call the model again
- [ ] Add a `read_file` tool
- [ ] Print each tool call as it runs, so the loop isn't a black box
- [ ] Add a `list_files` tool
- [ ] Add a `write_file` tool
- [ ] Add a `grep` tool
- [ ] Add an `edit_file` tool — exact string replace, error if the string isn't found or isn't unique
- [ ] Add a `bash` tool
- [ ] Ask for approval before `write_file`, `edit_file`, and `bash`
- [ ] Confine every path to the cwd — reject `..` and absolute escapes
- [ ] Truncate tool results over ~2000 lines before they go back to the model
- [ ] Write a real system prompt — who it is, the cwd, when to use which tool
- [ ] Add `/clear` to reset the conversation
- [ ] Retry the model call on transient errors instead of crashing
