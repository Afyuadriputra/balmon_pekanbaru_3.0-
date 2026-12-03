# M8 — Rollback Guide

To remove only the newly installed UI/UX Agent Toolkit without affecting existing skills or application code:
1. Remove `.agents/skills/impeccable/` and `.agents/skills/web-design-guidelines/`.
2. Remove `.codex/hooks.json` and the `[mcp_servers.chrome-devtools]` block from `.codex/config.toml` (keeping `[mcp_servers.codegraph]`).
3. Remove `DESIGN.md`, `docs/design-system/`, and `docs/agent-toolkit/`.
4. Remove the `<!-- UIUX_TOOLKIT_START --> ... <!-- UIUX_TOOLKIT_END -->` block from `AGENTS.md`.
