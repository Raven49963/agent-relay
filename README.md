<div align="center">
  <img src="assets/logo.svg" alt="" width="76">
  <h1>Agent Relay</h1>
  <p><strong>Hand off coding tasks when an AI agent runs low on quota.</strong></p>
  <p>Antigravity · OpenAI Codex CLI · Claude Code · OpenCode</p>

[![CI](https://github.com/Raven49963/agent-relay/actions/workflows/ci.yml/badge.svg)](https://github.com/Raven49963/agent-relay/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/Raven49963/agent-relay?color=2563eb)](https://github.com/Raven49963/agent-relay/releases/latest)
[![MIT](https://img.shields.io/badge/license-MIT-16805c)](LICENSE)

[**Download plugin**](https://github.com/Raven49963/agent-relay/releases/latest) · [Quick start](#quick-start) · [中文介绍](#中文介绍) · [操作手册](docs/USER_MANUAL.md)

</div>

Agent Relay is an **Antigravity plugin and standalone CLI** for multi-agent coding. Give a task a file scope and a test command. Preview which CLI can take the next turn, then review the handoff, changed files and test results in one MCP App dashboard.

**中文** · 在反重力（Antigravity）里查看各编程助手的可用额度。给任务指定文件范围和验收命令，先试算下一棒，再决定是否交给其他引擎接力。

![Agent Relay MCP dashboard showing Antigravity below its 5-hour floor, Codex with weekly quota only, and three dependent coding tasks](assets/dashboard.png)

*Example with simulated quotas. Gemini is below the 20% floor. The next task prefers Codex, which reports only a weekly window.*

## Quick start

You need **Node.js 20+**, Git and at least one signed-in coding CLI. The dashboard also needs Antigravity with MCP Apps support. The release ZIP includes the compiled dashboard.

1. Download the plugin ZIP from [Releases](https://github.com/Raven49963/agent-relay/releases/latest) and unzip it. Open a terminal in the folder containing “plugin.json”.
2. Run the following commands. After installation, reopen Antigravity and ask **“Open the Agent Relay dashboard”**.

~~~sh
agy plugin validate --strict .
agy plugin install .
~~~

### Try a dry run from source

The CLI also works without the dashboard. Use a clean, trusted Git worktree for the target project. Replace the example path and test command with your own.

~~~sh
git clone https://github.com/Raven49963/agent-relay.git
cd agent-relay
node bin/relay.mjs quotas
node bin/relay.mjs init /path/to/repo
node bin/relay.mjs add-task /path/to/repo --title "Test retry backoff" --paths "tests/**" --verify "npm test"
node bin/relay.mjs tick /path/to/repo --dry-run
~~~

The dry run checks routing without launching a coding turn. To run one task after inspecting its scope, use the same tick command with <code>--no-commit</code> in place of <code>--dry-run</code>.

## How routing works

| CLI report | How Agent Relay uses it |
| --- | --- |
| Five-hour and/or weekly windows | Checks every reported window. Defaults reserve 20% for a five-hour window (10% for review), and 5% for a weekly window. |
| Weekly only | Shows weekly remaining and skips the five-hour check. Plan names alone never decide eligibility. |
| Shared or credit-based pool | Can participate without an invented percentage. Usage may cost money. |
| Passive mode | Claude Code and OpenCode default to cooldown after a rate-limit error. |
| Missing or unrecognized active quota | Skips that engine until a usable reading is available. |

Choose earliest reset, highest remaining quota or fixed priority. Task preferences, model restrictions, cooldowns and optional cross-vendor reviews also affect selection. Each tick runs at most one turn. A rate-limited turn records a handoff for a later tick.

## What gets written

- **Project contract** · The project’s <code>.relay/</code> directory stores the spec, decision log, task dependencies, prompts and handoffs. The runner checks new file changes and runs the configured verification commands.
- **Local state** · The project registry and quota cache live under <code>~/.gemini/antigravity/agent-relay-data/</code>. The selected CLI may send code and prompts to its provider.
- **Execution** · Use trusted repositories only. Verification commands run on your machine. File checks happen after execution and provide no sandbox. By default, accepted work can stage the entire worktree and create a Git commit. Inspect logs and diffs before sharing. Scheduling is opt-in.

## 中文介绍

**Agent Relay 是一个支持多 AI 编程助手接力的 Antigravity 插件**，也可以单独使用命令行。比如 Gemini 的 5 小时额度只剩 12%，低于默认下限，另一个助手只返回了周额度。只要周剩余达到下限且任务允许，该助手就可以接手下一棒。

1. 在 [发布页](https://github.com/Raven49963/agent-relay/releases/latest) 下载插件 ZIP，解压后在包含 <code>plugin.json</code> 的目录执行 <code>agy plugin install .</code>，重新打开反重力。
2. 发送“打开 Agent Relay 看板”，接入独立 Git 工作区，新增任务并填写允许改动的路径和测试命令。
3. 点击 **试算路由**，核对引擎和额度。确认后再点 **执行下一棒**，在 **交接审计** 查看结果。

[阅读中文操作手册](docs/USER_MANUAL.md) · [报告问题](https://github.com/Raven49963/agent-relay/issues)

## Development

Run <code>npm ci</code>, <code>npm run build:ui</code> and <code>npm test</code>. The single-file dashboard is committed so a checkout works without a build. To stage a plugin separately, run <code>node scripts/sync-plugin.mjs /path/to/staging-directory</code>. Without a destination the script updates the local Antigravity plugin.

[MIT license](LICENSE) · Independent community project.
