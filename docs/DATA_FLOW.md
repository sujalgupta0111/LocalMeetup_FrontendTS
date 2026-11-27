# Data Flow

## Application startup

```mermaid
sequenceDiagram
  participant Browser
  participant Main as main.tsx
  participant Providers
  participant Router
  Browser->>Main: Load module
  Main->>Providers: Mount Theme, Query, Redux, Toaster
  Providers->>Router: Mount App
  Router->>Browser: Resolve route
```

## HTTP flow

```mermaid
sequenceDiagram
  participant Component
  participant ApiModule
  participant Axios
  participant Service
  Component->>ApiModule: Call API function
  ApiModule->>Axios: Send request
  Axios->>Service: HTTP request
  Service-->>Axios: JSON response
  Axios-->>ApiModule: AxiosResponse
  ApiModule-->>Component: Typed data or void
```

## Chat state flow

```mermaid
sequenceDiagram
  participant Page
  participant Hook as useWebSocket
  participant Socket as WebSocket
  participant Redux
  participant Api as messagesApi
  Page->>Hook: Mount Vartalap
  Hook->>Socket: Connect with access token
  Socket-->>Hook: WSEvent
  Hook->>Redux: Dispatch chat slice action
  Redux-->>Page: Selector rerender
  Page->>Api: Send/read/delete API action
  Api-->>Redux: Caller dispatches relevant state action where implemented
```

## Two auth storage patterns

| Pattern | Storage | Used by |
|---|---|---|
| Legacy user service | `token`, `userdata` | `loginUser.ts` |
| Vartalap | `chatsphere_access_token`, `chatsphere_refresh_token`, `chatsphere_user` | `src/api/vartalap/client.ts` |
| Other auth helper | `token` | registration/OAuth and user-service Axios |

These storage patterns are inconsistent across code paths. AI agents must not assume one key is universal.
