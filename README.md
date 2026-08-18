# build-a-coding-agent

Minimal harness for building a coding agent from scratch.

```
cd agent
npm install
npm run check   # smoke-test the model connection
npm start       # chat loop
```

- `agent/model.mjs` — the only file that talks to the model. `callModel(messages, tools)`.
- `agent/agent.mjs` — the loop. Everything else gets built here.

`/exit` to quit.
