# Protected Areas

Protected areas are parts of Flow that can create broad regressions from small edits. Changes here need explicit scope, compatibility notes, and targeted verification.

## Client Auth

- `flow-client/flow-api/src/services/refresh-token.ts`
- `flow-client/flow-api/src/services/refresh-access-token-single-flight.ts`
- `flow-client/flow-api/src/services/api.ts`
- `flow-client/flow-api/src/services/after-response.ts`
- `flow-client/flow-api/src/app/guards/`
- `flow-client/flow-api/src/app/loaders/`
- `flow-client/flow-api/src/features/auth/`

Risks:

- Token refresh loops
- Duplicate refresh requests
- Broken private routes
- Leaked token or cookie data

## Client Socket Contract

- `flow-client/flow-api/src/socket/types/`
- `flow-client/flow-api/src/socket/api/`
- `flow-client/flow-api/src/socket/hooks/`
- `flow-client/flow-api/src/app/providers/web-socket-provider.tsx`

Risks:

- Client and server destination mismatch
- Duplicate messages after reconnect
- Missed user-queue or topic subscriptions
- Incompatible payload shape

## Client Chat UI

- `flow-client/flow-api/src/features/chat/`

Risks:

- Message ownership layout regressions
- Broken infinite scroll or prepend preservation
- Message send failure state disappearing
- Long text or code content overflowing

## Server Security And Auth

- `flow-server/flow-api/src/main/kotlin/hype/flowapi/security/`
- `flow-server/flow-api/src/main/kotlin/hype/flowapi/features/auth/`
- `flow-server/flow-api/src/main/kotlin/hype/flowapi/features/user/`

Risks:

- JWT validation changes
- Refresh-token persistence changes
- WebSocket auth bypasses
- Role or user-status regressions

## Server Chat Persistence

- `flow-server/flow-api/src/main/kotlin/hype/flowapi/features/chat/entity/`
- `flow-server/flow-api/src/main/kotlin/hype/flowapi/features/chat/dto/`
- `flow-server/flow-api/src/main/kotlin/hype/flowapi/features/chat/repository/`
- `flow-server/flow-api/src/main/kotlin/hype/flowapi/features/chat/mapper/`
- `flow-server/flow-api/src/main/kotlin/hype/flowapi/features/chat/controller/`

Risks:

- Persisted message shape changes
- Pagination or ordering regressions
- Socket and REST response mismatch
- User summary leakage

## Server Configuration

- `flow-server/flow-api/src/main/resources/application.yml`
- CI and deployment environment variables

Risks:

- Missing MongoDB or Redis env values
- Invalid JWT secret length
- CORS changes that break the client or loosen access too far

## Future Rich Text Editor

If a Slate, markdown, or code-block editor is added later, protect:

- Editor node shape
- Selection/path/range transforms
- Markdown shortcut conversion
- Code-block language metadata
- Renderer parity between editor preview and persisted messages
