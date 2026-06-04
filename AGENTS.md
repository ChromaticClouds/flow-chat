# AGENTS.md

## Project Overview

Flow is a chat application split into two projects:

- `flow-client/flow-api`: Vite, React 19, TypeScript, Tailwind CSS, TanStack Query/Form, Zustand, STOMP/SockJS, Storybook, Vitest.
- `flow-server/flow-api`: Kotlin, Spring Boot 4, Java 21, Spring Security, WebSocket/STOMP, MongoDB, Redis, JWT auth.

The highest-risk domains are authentication, refresh tokens, socket contracts, chat message persistence, and environment-driven server configuration.

## Commands

Run frontend commands from `flow-client/flow-api`:

- Install: `pnpm install`
- Dev: `pnpm dev`
- Lint: `pnpm run lint`
- Typecheck: `pnpm run typecheck`
- Test: `pnpm run test`
- Build: `pnpm run build`
- Full frontend check: `pnpm run check`
- Storybook: `pnpm run storybook`
- Build Storybook: `pnpm run build-storybook`

Run backend commands from `flow-server/flow-api`:

- Test: `./gradlew test` on macOS/Linux, `.\gradlew.bat test` on Windows
- Build: `./gradlew build` on macOS/Linux, `.\gradlew.bat build` on Windows

## Workflow Rules

1. Explore before editing. Read the relevant code, existing tests, and current git status.
2. Keep changes scoped to the requested feature or fix.
3. Do not perform unrelated refactors or formatting churn.
4. Preserve user changes already present in the worktree.
5. Add or update tests/stories when behavior changes.
6. Before handing off frontend work, run `pnpm run check` when feasible.
7. Before handing off backend work, run the relevant Gradle test task when feasible.
8. Report any verification command that could not be run and why.

## Git Rules

Use Conventional Commits for commit messages:

- `feat(scope): add user-facing capability`
- `fix(scope): correct broken behavior`
- `chore(scope): update tooling, config, or process`
- `docs(scope): update documentation only`
- `test(scope): add or update tests`
- `refactor(scope): restructure without behavior changes`

Prefer these scopes when they fit:

- `client`
- `server`
- `auth`
- `chat`
- `socket`
- `harness`
- `storybook`

Branch names should use `type/short-kebab-topic`:

- `harness/bootstrap`
- `feat/chat-message-state`
- `fix/auth-refresh-loop`
- `docs/harness-workflow`
- `test/chat-rendering`
- `refactor/socket-contract-types`

Keep branch names lowercase, use hyphens between words, and avoid vague names like `update`, `work`, or `fixes`.

## Protected Areas

Do not change these areas unless the task explicitly asks for it:

- `flow-client/flow-api/src/services/refresh-token.ts`
- `flow-client/flow-api/src/services/refresh-access-token-single-flight.ts`
- `flow-client/flow-api/src/services/api.ts`
- `flow-client/flow-api/src/app/guards/`
- `flow-client/flow-api/src/app/loaders/`
- `flow-client/flow-api/src/socket/types/`
- `flow-client/flow-api/src/socket/api/socket-destination.ts`
- `flow-server/flow-api/src/main/kotlin/hype/flowapi/security/`
- `flow-server/flow-api/src/main/kotlin/hype/flowapi/features/auth/`
- `flow-server/flow-api/src/main/kotlin/hype/flowapi/features/chat/entity/`
- `flow-server/flow-api/src/main/kotlin/hype/flowapi/features/chat/dto/`
- `flow-server/flow-api/src/main/resources/application.yml`

If a rich text editor or markdown transform layer is added later, treat editor node shape, selection behavior, and code-block parsing as protected.

## Socket Rules

- Do not rename socket destinations, routes, payload fields, or topic naming conventions without migration notes.
- Avoid duplicate message insertion during reconnect or optimistic updates.
- Message sending should represent pending, success, and failure states clearly.
- Client and server socket contracts must be updated together.

## Auth Rules

- Do not log access tokens, refresh tokens, JWT secrets, cookies, or password hashes.
- Do not read or print `.env` files unless the user explicitly asks.
- Preserve refresh-token single-flight behavior.
- Treat changes to route guards, auth loaders, and security filters as high risk.

## Data Rules

- Chat messages must remain scoped to the correct user/session/channel concept used by the feature.
- Persisted DTO/entity shape changes require compatibility notes and tests.
- Database or cache write tools should be limited to local/test environments.

## Review Checklist

Every PR should answer:

- What user behavior changed?
- What files changed?
- What tests or stories were added or updated?
- Does this affect auth, refresh tokens, or route protection?
- Does this affect socket event compatibility?
- Does this affect persisted chat message shape?
- Does this require environment variable, MongoDB, or Redis changes?
