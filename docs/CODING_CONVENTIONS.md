# Coding Conventions

## Source style

- TypeScript and TSX are used throughout `src/`.
- The `@/` alias is used for source imports.
- React function components are the established component pattern.
- Redux Toolkit `createSlice` is used for application state.
- Interfaces are placed in `src/types/` for shared domain types.

## Types

- Prefer explicit interfaces/types for shared payloads and API responses.
- Use `ApiResponse<T>` for Vartalap chat responses.
- Avoid adding `any`; the chat Axios interceptor currently contains existing `any` queue types, but new code should use safer types.
- Preserve generic API response shape: `{ success, message?, data?, error? }`.

## Imports

- Use named exports consistently with existing barrel files.
- Import route constants from `src/routes/routepaths/routePaths.ts`.
- Import Redux `RootState` and `AppDispatch` for typed store usage.

## State

- Use Redux Toolkit reducers for chat/auth state.
- Dispatch chat slice actions for WebSocket updates.
- Keep WebSocket event parsing in `useWebSocket` unless a shared parser is justified.

## UI

- Reuse components from `src/components/ui/` and `src/components/mycomponents/...`.
- Use Tailwind utility classes and existing CSS variables.
- Respect light/dark classes and theme providers.

## Error handling

- Surface user-facing errors through existing notification utilities or Sonner where appropriate.
- Preserve Axios interceptor behavior unless the change explicitly modifies auth semantics.
- Do not add secrets to source or documentation.
