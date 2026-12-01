# Week 08 MCP demo

make_greeting is a read-only MCP tool that takes a name and returns a personalized greeting. For example, with name set to Bratislava, it returns Hello, Bratislava! Greetings from the Week 08 MCP server.

`server.mjs` uses Node.js built-ins to serve one MCP tool, `make_greeting`, over standard input and output. It requires Node.js and Codex CLI. No npm packages or API keys are needed.

Open PowerShell in this folder and register the server:

```powershell
codex mcp add week08-demo -- (Get-Command node.exe).Source (Resolve-Path .\server.mjs).Path
codex mcp get week08-demo
```

Start a new local Codex chat on the same machine and enter `/mcp` to check that the server appears. In the CLI, start a new session with `codex`. In Codex desktop, restart the app if the server doesn't appear in a new chat.
