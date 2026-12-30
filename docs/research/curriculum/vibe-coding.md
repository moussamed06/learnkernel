# Claude Code: everything to learn

The full list for the [Claude Code page](../fields/vibe-coding.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: first session

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| What this is | Learn | An agent, not a chat window | [vibe coding](https://cloud.google.com/discover/what-is-vibe-coding); [coding agents](https://simonwillison.net/guides/agentic-engineering-patterns/how-coding-agents-work/); [the agentic loop](https://code.claude.com/docs/en/how-claude-code-works#the-agentic-loop); [common use cases](https://code.claude.com/docs/en/overview#what-you-can-do) |
| Setting up | Learn | Any of these works | [Claude CLI](https://code.claude.com/docs/en/quickstart); [desktop app](https://code.claude.com/docs/en/desktop-quickstart); [editor extensions](https://code.claude.com/docs/en/vs-code); [community tools](https://github.com/hesreallyhim/awesome-claude-code); [subscription or API usage, and the difference](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-or-max-plan); [Claude pricing](https://claude.com/pricing) |
| Starting it | Learn | From the terminal | [`claude`](https://code.claude.com/docs/en/quickstart); [`claude "query"`](https://code.claude.com/docs/en/cli-reference#cli-commands); [`claude -p` (one answer, then exit)](https://code.claude.com/docs/en/headless#basic-usage); [`claude -c` (continue)](https://code.claude.com/docs/en/sessions#resume-a-session); [`claude -r` (resume)](https://code.claude.com/docs/en/sessions#resume-a-session); [`claude --add-dir`](https://code.claude.com/docs/en/cli-reference#cli-flags) |
| Keys | Learn | Escape is the one to remember | [Ctrl+C](https://code.claude.com/docs/en/interactive-mode#general-controls); [Ctrl+R](https://code.claude.com/docs/en/interactive-mode#reverse-search-with-ctrl%2Br); [Esc](https://code.claude.com/docs/en/interactive-mode#general-controls); [Esc + Esc](https://code.claude.com/docs/en/checkpointing); [Shift+Tab](https://code.claude.com/docs/en/permission-modes#switch-permission-modes); [shortcuts and prefixes: `/`, `!`, `@`, `\`](https://code.claude.com/docs/en/interactive-mode#quick-commands) |
| Everyday commands | Learn | Type `/` to see them all | [`/help`](https://code.claude.com/docs/en/commands); [`/usage`](https://code.claude.com/docs/en/costs#using-the-%2Fusage-command); [`/cost`](https://code.claude.com/docs/en/commands#all-commands); [`/clear`](https://code.claude.com/docs/en/commands#all-commands); [`/exit`](https://code.claude.com/docs/en/commands#all-commands); [`/export`](https://code.claude.com/docs/en/sessions#export-and-locate-session-data); [`/status`](https://code.claude.com/docs/en/commands#all-commands); [`/doctor`](https://code.claude.com/docs/en/skills#check-your-setup-with-%2Fdoctor); [`/init`](https://code.claude.com/docs/en/memory#set-up-a-project-claude-md) |

## Ring 2: work in a loop you trust

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Plan first | Learn | Cheaper than undoing | [plan mode](https://code.claude.com/docs/en/permission-modes#analyze-before-you-edit-with-plan-mode); [`/plan`](https://code.claude.com/docs/en/permission-modes#analyze-before-you-edit-with-plan-mode); [the Claude workflow](https://www.cs.umd.edu/class/fall2026/cmsc389A/ClaudeCode.html); [permission modes](https://code.claude.com/docs/en/permission-modes#available-modes); [`/permissions`](https://code.claude.com/docs/en/permissions#manage-permissions) |
| Sessions | Learn | Go back without fear | [manage sessions](https://code.claude.com/docs/en/sessions); [resume](https://code.claude.com/docs/en/sessions#resume-a-session); [rewind](https://code.claude.com/docs/en/checkpointing); [`/rewind`](https://code.claude.com/docs/en/checkpointing#rewind-and-summarize) |
| Context | Learn | A full window makes worse answers | [context](https://code.claude.com/docs/en/context-window); [`/context`](https://code.claude.com/docs/en/context-window#check-your-own-session); [`/compact`](https://code.claude.com/docs/en/context-window#what-survives-compaction); [`/clear`](https://code.claude.com/docs/en/sessions#manage-context-within-a-session); [`/memory`](https://code.claude.com/docs/en/memory#view-and-edit-with-%2Fmemory); [careful with extensions](https://code.claude.com/docs/en/features-overview#understand-context-costs); [subagents and hooks to keep it small](https://code.claude.com/docs/en/costs#reduce-token-usage) |
| CLAUDE.md | Learn | What Claude should know every time | [how to structure it](https://code.claude.com/docs/en/memory#write-effective-instructions); [locations](https://code.claude.com/docs/en/memory#choose-where-to-put-claude-md-files) |
| Models | Learn | Match the model to the job | [when to use Opus, Sonnet or Haiku](https://code.claude.com/docs/en/costs#choose-the-right-model); [`/model`](https://code.claude.com/docs/en/model-config#setting-your-model); [model configuration](https://code.claude.com/docs/en/model-config); [Opusplan](https://code.claude.com/docs/en/model-config#opusplan-model-setting); [thinking modes and effort](https://code.claude.com/docs/en/model-config#effort-and-thinking); [`/config`](https://code.claude.com/docs/en/settings#use-the-%2Fconfig-menu) |

## Ring 1: teach it

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Skills | Learn | Instructions it loads when needed | [creating skills](https://code.claude.com/docs/en/skills#getting-started); [skill best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) |
| Subagents | Later | A helper with its own context | [creating subagents](https://code.claude.com/docs/en/sub-agents#quickstart-create-your-first-subagent); [`/agents`](https://code.claude.com/docs/en/sub-agents) |
| Hooks | Later | Your script, every time, no forgetting | [hook events and matchers](https://code.claude.com/docs/en/hooks#matcher-patterns); [hook types](https://code.claude.com/docs/en/hooks#hook-handler-fields); [inputs and outputs](https://code.claude.com/docs/en/hooks#hook-input-and-output); [`/hooks`](https://code.claude.com/docs/en/hooks#the-%2Fhooks-menu); [SessionStart](https://code.claude.com/docs/en/hooks#sessionstart); [SessionEnd](https://code.claude.com/docs/en/hooks#sessionend); [PreToolUse](https://code.claude.com/docs/en/hooks#pretooluse); [PostToolUse](https://code.claude.com/docs/en/hooks#posttooluse); [UserPromptSubmit](https://code.claude.com/docs/en/hooks#userpromptsubmit); [Stop](https://code.claude.com/docs/en/hooks#stop) |
| MCP | Later | Connect other tools | [tools](https://code.claude.com/docs/en/how-claude-code-works#tools); [connecting tools with MCP](https://code.claude.com/docs/en/mcp-quickstart); [`/mcp`](https://code.claude.com/docs/en/mcp#managing-your-servers) |
| Plugins | Later | Skills, hooks and MCP in one package | [using plugins](https://code.claude.com/docs/en/plugins/install); [code intelligence](https://code.claude.com/docs/en/plugins/code-intelligence) |

## Ring 0: scale it

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Make it yours | Later | Comfort, not necessity | [status line](https://code.claude.com/docs/en/statusline); [output styles](https://code.claude.com/docs/en/output-styles); [usage best practices](https://code.claude.com/docs/en/best-practices) |
| Automate | Later | Claude inside scripts | [non-interactive mode](https://code.claude.com/docs/en/headless); [prompt caching](https://code.claude.com/docs/en/prompt-caching) |
| Many at once | Later | Only when one is reliable | [git worktrees](https://code.claude.com/docs/en/worktrees); [agent teams](https://code.claude.com/docs/en/agent-teams); [scaling Claude](https://code.claude.com/docs/en/agents) |
| Security | Learn | It runs commands on your machine | [security best practices](https://code.claude.com/docs/en/security#security-best-practices) |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Tests as the check | Learn | Give Claude a way to know it is wrong | [tests](https://code.claude.com/docs/en/common-workflows#work-with-tests); [screenshots](https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run); [a command to run](https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run) | [code.claude.com](https://code.claude.com/docs/en/best-practices) | 2 |
| Reading the diff | Learn | You approve it, so you own it | [diffs](https://code.claude.com/docs/en/interactive-mode#review-changes-with-%2Fdiff); [`/code-review`](https://code.claude.com/docs/en/code-review-local); [small commits](https://google.github.io/eng-practices/review/developer/small-cls.html) | [code.claude.com](https://code.claude.com/docs/en/code-review-local) | 2 |
| Sandboxing | Learn | A wall around what it can touch | [sandboxed Bash](https://code.claude.com/docs/en/sandboxing); [dev containers](https://code.claude.com/docs/en/devcontainer) | [code.claude.com](https://code.claude.com/docs/en/sandboxing) | 1 |
| Auto mode | Learn | New versions start in it. Know what it lets through | [auto mode](https://code.claude.com/docs/en/permission-modes#eliminate-prompts-with-auto-mode); [permission rules](https://code.claude.com/docs/en/permissions#permission-rule-syntax) | [code.claude.com](https://code.claude.com/docs/en/permission-modes) | 2 |
| Beyond the terminal | Later | Work that runs while you are away | [cloud sessions](https://code.claude.com/docs/en/web-quickstart); [mobile](https://code.claude.com/docs/en/mobile); [scheduled tasks](https://code.claude.com/docs/en/scheduled-tasks#compare-scheduling-options); [`/goal`](https://code.claude.com/docs/en/goal); [`/loop`](https://code.claude.com/docs/en/scheduled-tasks#run-a-prompt-repeatedly-with-%2Floop) | [code.claude.com](https://code.claude.com/docs/en/goal) | 0 |
| GitHub Actions | Later | Claude inside your pipeline | [pull request help](https://code.claude.com/docs/en/github-actions); [issues to pull requests](https://code.claude.com/docs/en/github-actions#respond-to-%40claude-mentions) | [code.claude.com](https://code.claude.com/docs/en/github-actions) | 0 |
| AGENTS.md | Learn | The same idea as CLAUDE.md, shared by other tools | [AGENTS.md](https://code.claude.com/docs/en/memory#agents-md); [memory files](https://code.claude.com/docs/en/memory#claude-md-vs-auto-memory) | [code.claude.com](https://code.claude.com/docs/en/memory) | 1 |
| Plugin trust | Learn | A plugin can run code on your machine | [who made it](https://code.claude.com/docs/en/plugins/security#review-a-plugin-before-you-install); [what it can do](https://code.claude.com/docs/en/plugins/security#understand-what-a-plugin-can-do) | [code.claude.com](https://code.claude.com/docs/en/plugins/security) | 1 |
| Terminal first steps | Learn | Open a terminal and run your first command | opening a terminal; pasting a command; moving between folders | [code.claude.com](https://code.claude.com/docs/en/terminal-guide) | 3 |
| Asking clearly | Learn | Vague requests get the wrong thing built | a specific prompt; saying what done means; asking questions first | [code.claude.com](https://code.claude.com/docs/en/best-practices#write-a-specific-prompt) | 3 |
| Git basics | Learn | Rewind does not catch everything, Git does | commit; branch; undo; GitHub | [code.claude.com](https://code.claude.com/docs/en/checkpointing) | 2 |
| Fixing errors | Learn | Something will break, so learn to report it | paste the error; steps to repeat it; root cause | [code.claude.com](https://code.claude.com/docs/en/common-workflows#fix-bugs-efficiently) | 2 |
| Putting it online | Learn | Others can only use it once it is published | hosting; deploy; public address | [docs.github.com](https://docs.github.com/en/pages/quickstart) | 1 |
| Prompt injection | Learn | Text the agent reads can try to steer it | untrusted files and pages; checking commands before approval | [code.claude.com](https://code.claude.com/docs/en/security#protect-against-prompt-injection) | 1 |
| Secrets and logins | Learn | Leaked keys cost money and expose people | API keys; environment variables; keeping secrets out of Git | [cheatsheetseries.owasp.org](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) | 0 |
| Dynamic workflows | Later | Many agents run from one script, at higher cost | workflows; ultracode | [code.claude.com](https://code.claude.com/docs/en/workflows) | 0 |

## Changed since the roadmap

- Since version 2.1.283, Claude Code starts in auto mode in the terminal and in VS Code. It asks you less often. Press Shift+Tab to change the mode ([docs](https://code.claude.com/docs/en/permission-modes)).
- `/cost` is now another name for `/usage` ([docs](https://code.claude.com/docs/en/commands)).
- `/agents` now only prints a reminder. You ask Claude to create a subagent, or edit its file ([docs](https://code.claude.com/docs/en/commands)).
- Agent teams are experimental and off by default ([docs](https://code.claude.com/docs/en/agent-teams)).
- `opusplan` uses Opus to plan and Sonnet to write ([docs](https://code.claude.com/docs/en/model-config)).

## Where the topics come from

Topic names were checked against the [roadmap.sh claude-code roadmap](https://roadmap.sh/claude-code), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
