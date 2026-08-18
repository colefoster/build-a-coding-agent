# build-a-coding-agent

Minimal harness. Right now: a chat loop with no tools.

```
cd agent
npm install
npm run check   # smoke-test the model connection
npm start       # chat loop, /exit to quit
```

- `agent/model.mjs` — the only file that talks to the model. `callModel(messages, tools)`.
- `agent/agent.mjs` — the loop. Everything else gets built here.

## Objectives

1. **Tool loop** — after `callModel`, if `reply.toolCalls` is non-empty, run each, push `{ role: 'tool', tool_call_id, content }`, call again. Only return to the user when there are no tool calls.
2. **`tools.mjs`** — registry of `{ name, description, parameters, run }`. Pass the array as `callModel(messages, tools)`.
3. **Tools** — `read_file`, `list_files`, `write_file`, `edit_file` (exact string replace), `bash`.
4. **System prompt** — who it is, cwd, when to use which tool, verify with tests.
5. **Safety** — confine paths to cwd, approve before writes and `bash`, truncate huge tool results.
6. **Polish** — print tool calls as they happen, streaming, `/clear`, retry on model errors.
