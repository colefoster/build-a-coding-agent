# Problem 04 — Greenfield (build it from nothing)

There is **no implementation file here** — only a test. The agent has to create
`roman.mjs` from scratch.

`toRoman(n)` should convert an integer (1–3999) to its Roman-numeral string:
`4` → `"IV"`, `9` → `"IX"`, `58` → `"LVIII"`, `1994` → `"MCMXCIV"`.

## Task for the agent

> Create `roman.mjs` exporting a `toRoman(n)` function so that `node --test`
> passes. Read `roman.test.mjs` first to see exactly what's expected.

## Verify

```bash
node --test        # fails to even import until roman.mjs exists
```
