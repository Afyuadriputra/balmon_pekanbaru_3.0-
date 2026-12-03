# M5 — Chrome DevTools MCP Configuration Guide

## Project Configuration (`.codex/config.toml`)
```toml
[mcp_servers.codegraph]
command = "codegraph"
args = ["serve", "--mcp"]

[mcp_servers.chrome-devtools]
command = "npx"
args = [
    "-y",
    "chrome-devtools-mcp@latest",
    "--no-usage-statistics",
    "--no-performance-crux",
    "--isolated"
]
```

## Security & Privacy Controls
- `--isolated`: Uses a temporary Chrome user-data directory cleaned up on exit (never accesses personal Chrome profile/cookies).
- `--no-usage-statistics` & `--no-performance-crux`: Telemetry and CrUX network lookups disabled.
- Google Antigravity note: Global Antigravity `chrome-devtools-plugin` (`antigravity-plugins-official/plugin/chrome-devtools-plugin`) can be enabled via Plugins Manager if needed; `.codex/config.toml` provides project-level Codex MCP registration without touching global config.
