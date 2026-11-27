# Architecture

## System boundaries

```mermaid
flowchart TD
  Browser["Browser SPA"]
  Browser --> App["React 19 application"]
  App --> Redux["Redux Toolkit"]
  App --> Router["React Router"]
  App --> Providers["Theme, Query, Toaster providers"]
  App --> UserUI["Legacy user-service UI"]
  App --> ChatUI["Vartalap chat UI"]
  UserUI --> UserClient["Axios/fetch user client"]
  ChatUI --> ChatClient["Axios chat client"]
  ChatUI --> WS["Browser WebSocket"]
  UserClient --> UserService["External user/auth service"]
  ChatClient --> ChatService["External chat API service"]
  WS --> WSServer["External WebSocket server"]
```

## Frontend layers

- **Entry/providers:** `src/main.tsx`, `src/App.tsx`, `src/providers/`
- **Routing:** `src/routes/`
- **Pages/layout:** `src/pages/`, `src/layouts/`
- **Feature UI:** `src/components/mycomponents/`
- **Shared UI:** `src/components/ui/`
- **State:** `src/store/`
- **API:** `src/api/`
- **Realtime:** `src/hooks/useWebSckets.ts`
- **Types/validation:** `src/types/`, `src/validations/`

## Communication patterns

The application communicates with external services through:

1. Axios user-service client.
2. Direct `fetch` login helper.
3. Axios Vartalap client.
4. Native WebSocket.

There is no backend or database source in this repository.

## Request lifecycle

```mermaid
sequenceDiagram
  participant UI
  participant API as API module
  participant Client as Axios/fetch
  participant Service as External service
  UI->>API: Domain operation
  API->>Client: Typed HTTP call
  Client->>Service: Request with auth/interceptor
  Service-->>Client: Response
  Client-->>API: Axios/fetch response
  API-->>UI: Typed data or error
```
