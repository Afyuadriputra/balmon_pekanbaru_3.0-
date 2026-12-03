# M2–M5 — Installation Report

1. **Impeccable (`4.13.1`):** Installed via `npx --yes impeccable install -y --providers=codex --scope=project` into `.agents/skills/impeccable/`, engine `v0.1.35` (`C:\Users\M-SI\.impeccable\bin\0.1.35\impeccable.exe`), hooks at `.codex/hooks.json`.
2. **Awesome DESIGN.md (`MIT`):** Fetched 3 references (`ibm`, `deloitte`, `aljazeera`) into `docs/design-system/references/` + `docs/design-system/DESIGN_REFERENCE_INDEX.md` + root `DESIGN.md`.
3. **Vercel Web Design Guidelines (`1.1.0`):** Installed via `npx --yes skills add vercel-labs/agent-skills --skill web-design-guidelines -a codex -a antigravity -y --copy` into `.agents/skills/web-design-guidelines/`.
4. **Chrome DevTools MCP (`1.15.0`):** Registered in project `.codex/config.toml` under `[mcp_servers.chrome-devtools]` alongside existing `[mcp_servers.codegraph]`.
