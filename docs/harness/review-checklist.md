# Review Checklist

Use this checklist before merging changes.

## Behavior

- [ ] The user-visible behavior is described.
- [ ] Non-goals and intentionally unchanged behavior are clear.
- [ ] Loading, empty, error, and failure states are considered when relevant.

## Frontend

- [ ] `pnpm run lint` passed or the failure is documented.
- [ ] `pnpm run typecheck` passed or the failure is documented.
- [ ] `pnpm run test` passed or the failure is documented.
- [ ] `pnpm run build` passed or the failure is documented.
- [ ] Storybook stories were added or checked for UI state changes.

## Backend

- [ ] Gradle tests passed or the failure is documented.
- [ ] API response shape changes are documented.
- [ ] Validation and error responses are covered when relevant.

## Auth And Security

- [ ] Access-token and refresh-token behavior is unchanged or explicitly tested.
- [ ] Route guards and auth boot loading are unchanged or explicitly tested.
- [ ] No secrets, tokens, cookies, password hashes, or `.env` contents are logged.
- [ ] CORS, JWT, MongoDB, and Redis env requirements are documented if changed.

## Socket And Chat

- [ ] Socket destinations, event names, and topic conventions are unchanged or migrated.
- [ ] Client and server payload types remain compatible.
- [ ] Reconnect and duplicate-message behavior are considered.
- [ ] Persisted chat entity/DTO shape is unchanged or compatibility notes are included.

## Data And MCP

- [ ] Database writes are limited to local/test environments unless explicitly approved.
- [ ] Any MCP or DB tool has the smallest practical permission scope.
- [ ] Read-only tools do not expose secrets or private token material.
