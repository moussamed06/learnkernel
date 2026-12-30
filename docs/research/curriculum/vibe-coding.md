# Claude Code: everything to learn

The full list for the [Claude Code page](../fields/vibe-coding.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: first session

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| What this is | Learn | An agent, not a chat window | vibe coding; coding agents; the agentic loop; common use cases |
| Setting up | Learn | Any of these works | Claude CLI; desktop app; editor extensions; community tools; subscription or API usage, and the difference; Claude pricing |
| Starting it | Learn | From the terminal | `claude`; `claude "query"`; `claude -p` (one answer, then exit); `claude -c` (continue); `claude -r` (resume); `claude --add-dir` |
| Keys | Learn | Escape is the one to remember | Ctrl+C; Ctrl+R; Esc; Esc + Esc; Shift+Tab; shortcuts and prefixes: `/`, `!`, `@`, `\` |
| Everyday commands | Learn | Type `/` to see them all | `/help`; `/usage`; `/cost`; `/clear`; `/exit`; `/export`; `/status`; `/doctor`; `/init` |

## Ring 2: work in a loop you trust

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Plan first | Learn | Cheaper than undoing | plan mode; `/plan`; the Claude workflow; permission modes; `/permissions` |
| Sessions | Learn | Go back without fear | manage sessions; resume; rewind; `/rewind` |
| Context | Learn | A full window makes worse answers | context; `/context`; `/compact`; `/clear`; `/memory`; careful with extensions; subagents and hooks to keep it small |
| CLAUDE.md | Learn | What Claude should know every time | how to structure it; locations |
| Models | Learn | Match the model to the job | when to use Opus, Sonnet or Haiku; `/model`; model configuration; Opusplan; thinking modes and effort; `/config` |

## Ring 1: teach it

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Skills | Learn | Instructions it loads when needed | creating skills; skill best practices |
| Subagents | Later | A helper with its own context | creating subagents; `/agents` |
| Hooks | Later | Your script, every time, no forgetting | hook events and matchers; hook types; inputs and outputs; `/hooks`; SessionStart; SessionEnd; PreToolUse; PostToolUse; UserPromptSubmit; Stop |
| MCP | Later | Connect other tools | tools; connecting tools with MCP; `/mcp` |
| Plugins | Later | Skills, hooks and MCP in one package | using plugins; code intelligence |

## Ring 0: scale it

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Make it yours | Later | Comfort, not necessity | status line; output styles; usage best practices |
| Automate | Later | Claude inside scripts | headless mode; prompt caching |
| Many at once | Later | Only when one is reliable | git worktrees; agent teams; scaling Claude |
| Security | Learn | It runs commands on your machine | security best practices |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Tests as the check | Learn | Give Claude a way to know it is wrong | tests; screenshots; a command to run | [code.claude.com](https://code.claude.com/docs/en/best-practices) | 2 |
| Reading the diff | Learn | You approve it, so you own it | diffs; `/code-review`; small commits | [code.claude.com](https://code.claude.com/docs/en/code-review-local) | 2 |
| Sandboxing | Learn | A wall around what it can touch | sandboxed Bash; dev containers | [code.claude.com](https://code.claude.com/docs/en/sandboxing) | 1 |
| Auto mode | Later | Fewer prompts, with a checker. Learn the others first | auto mode; permission rules | [code.claude.com](https://code.claude.com/docs/en/permission-modes) | 0 |
| Beyond the terminal | Later | Work that runs while you are away | cloud sessions; mobile; scheduled tasks; `/goal`; `/loop` | [code.claude.com](https://code.claude.com/docs/en/goal) | 0 |
| GitHub Actions | Later | Claude inside your pipeline | pull request help; issues to pull requests | [code.claude.com](https://code.claude.com/docs/en/github-actions) | 0 |
| AGENTS.md | Learn | The same idea as CLAUDE.md, shared by other tools | AGENTS.md; memory files | [code.claude.com](https://code.claude.com/docs/en/memory) | 1 |
| Plugin trust | Learn | A plugin can run code on your machine | who made it; what it can do | [code.claude.com](https://code.claude.com/docs/en/plugins/security) | 1 |

## Changed since the roadmap

- `/cost` is now another name for `/usage` ([docs](https://code.claude.com/docs/en/commands)).
- `/agents` now only prints a reminder. You ask Claude to create a subagent, or edit its file ([docs](https://code.claude.com/docs/en/commands)).
- Agent teams are experimental and off by default ([docs](https://code.claude.com/docs/en/agent-teams)).
- `opusplan` uses Opus to plan and Sonnet to write ([docs](https://code.claude.com/docs/en/model-config)).

## Where the topics come from

Topic names were checked against the [roadmap.sh claude-code roadmap](https://roadmap.sh/claude-code), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
