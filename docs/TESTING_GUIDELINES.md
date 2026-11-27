# Testing Guidelines

## Current state

- Vitest is declared as a dev dependency.
- `package.json` includes `"test": "vitest run"`.
- No `*.test.*` or `*.spec.*` files were found.
- No existing test setup/configuration file was found.

## Minimum verification for changes

Use the smallest relevant command:

- Type/build validation: `npm run build`
- Static lint validation: `npm run lint`
- Test validation, when tests exist: `npm run test`

For documentation-only changes, source and Markdown link verification is sufficient.

## Recommended future test coverage

- JWT validation.
- Registration step validation and session persistence.
- Route protection decision.
- Axios 401 refresh behavior.
- WebSocket event-to-Redux mapping.
- Chat state reducers.
- OAuth popup origin/message validation.
