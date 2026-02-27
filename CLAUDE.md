# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## About This Repository

This is a hands-on workshop repository for learning Claude Code features. It is used as a training environment; files created during labs are typically small, standalone JavaScript or Python scripts.

## Running Tests

There is no `package.json` or external test framework. Tests use Node's built-in `assert` module with a custom runner:

```bash
node user.test.js
```

To run a specific file:
```bash
node <filename>.test.js
```

## Code Style

- **Language**: JavaScript (CommonJS modules — `require`/`module.exports`)
- **Formatter**: Prettier (configured via hooks — runs automatically on `Write`)
- **Linter**: ESLint

## Custom Slash Commands

These commands are defined in `extra/commands/` and available in the session:

| Command | Description |
|---------|-------------|
| `/commit [message]` | Stage changes, run tests, and create a conventional commit |
| `/test [unit\|integration\|e2e]` | Generate tests by type |
| `/document <file>` | Generate documentation |
| `/refactor <file>` | Refactor code |
| `/deploy [env]` | Deploy changes |
| `/pr` | Create a pull request |

## Custom Agents

A `test-runner` agent is defined in `extra/agents/test-runner.md`. It autonomously runs test suites, diagnoses failures, and applies fixes across JavaScript, Python, Go, and other languages.

## Skills

Skills are defined in `extra/skills/`:

- **`api-tester`** — Test REST API endpoints, validate responses, generate OpenAPI docs
- **`code-quality`** — Code quality analysis
- **`database-helper`** — Database-related assistance

## Hooks

Configured in `extra/hooks.json`:
- **Pre `Edit`**: Logs `Editing file: $FILE_PATH`
- **Post `Write`**: Runs `prettier --write $FILE_PATH` automatically

## Extra Configuration Files

These files in `extra/` are reference examples used in lab exercises, not active configuration:

- `hooks.json` — Example hooks configuration
- `mcp.json` — Example MCP server configuration (GitHub)
- `settings.local.json` — Example allowed/denied tool permissions
- `team-config.json` — Example team settings
- `.claude.json` — Example Claude project settings
