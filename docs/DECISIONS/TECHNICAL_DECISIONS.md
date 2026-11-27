# Technical Decisions

## TypeScript

- Strictness and module settings are in `tsconfig.app.json` and `tsconfig.node.json`.
- Shared types are placed in `src/types/`.

## HTTP

- Axios is used for Vartalap and user-service operations.
- `fetch` remains in the legacy login helper.
- API response shapes are unwrapped by typed module functions.

## UI

- Tailwind utilities and CSS variables are used throughout.
- Shared UI primitives are based on shadcn/Base UI patterns.

## State

- Redux Toolkit slices are used for chat and application state.
- React Query provider exists but feature calls are not currently wired through Query hooks.

## Realtime

- Native WebSocket events update Redux rather than a dedicated realtime store library.
