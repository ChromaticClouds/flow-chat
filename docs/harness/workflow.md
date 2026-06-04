# Harness Workflow

This project uses a lightweight harness so AI-assisted changes move through repeatable guardrails instead of ad-hoc edits.

## Goals

- Protect auth, refresh-token, socket, and chat persistence behavior.
- Make verification commands explicit.
- Keep frontend and backend checks separated but easy to run.
- Require risk notes before changes to protected areas.

## Standard Flow

1. Explore
   - Read the relevant files, tests, stories, and git status.
   - Do not modify files during exploration.

2. Plan
   - List affected files.
   - Call out protected areas.
   - Describe the verification strategy.

3. Implement
   - Keep edits small and scoped.
   - Prefer existing project patterns.
   - Update tests or Storybook stories when behavior changes.

4. Verify
   - Frontend work: run `pnpm run check` from `flow-client/flow-api`.
   - Backend work: run `./gradlew test` from `flow-server/flow-api` on macOS/Linux or `.\gradlew.bat test` on Windows.
   - UI work: run or build Storybook when the change affects reusable UI states.

5. Review
   - Fill in the PR template.
   - Note any skipped checks with the reason.
   - Include screenshots or Storybook references for UI changes.

## Branch Naming

Use task-oriented branch names in `type/short-kebab-topic` format:

- `harness/bootstrap`
- `feat/chat-message-state`
- `fix/auth-refresh-loop`
- `docs/harness-workflow`
- `test/chat-rendering`
- `refactor/socket-contract-types`

Allowed branch types:

- `feat`
- `fix`
- `docs`
- `test`
- `refactor`
- `chore`
- `harness`

Keep branch names lowercase, use hyphens between words, and avoid vague names like `update`, `work`, or `fixes`.

## Commit Messages

Use Conventional Commits:

- `feat(scope): add user-facing capability`
- `fix(scope): correct broken behavior`
- `chore(scope): update tooling, config, or process`
- `docs(scope): update documentation only`
- `test(scope): add or update tests`
- `refactor(scope): restructure without behavior changes`

Recommended scopes:

- `client`
- `server`
- `auth`
- `chat`
- `socket`
- `harness`
- `storybook`

Examples:

- `chore(harness): add development workflow guardrails`
- `test(chat): cover message rendering states`
- `fix(auth): prevent duplicate refresh requests`

## First Bootstrap Scope

The initial harness bootstrap owns only process and verification files:

- `AGENTS.md`
- `.github/PULL_REQUEST_TEMPLATE.md`
- `.github/ISSUE_TEMPLATE/*`
- `.github/workflows/ci.yml`
- `docs/harness/*`
- frontend package scripts needed to run checks

Application behavior should not change in the bootstrap.
