# Important Execution Flows

## WebSocket connection

1. `VartalapPage` calls `useWebSocket`.
2. Hook waits for Redux `isAuthenticated` and `accessToken`.
3. It derives protocol and host.
4. It opens `/ws?token=<accessToken>`.
5. It parses newline-separated JSON event objects.
6. It dispatches chat slice reducers.
7. On close, it reconnects with exponential delay up to 10 seconds.

## Incoming chat message

```mermaid
sequenceDiagram
  participant WS
  participant Hook
  participant Redux
  participant UI
  participant Receipt
  WS-->>Hook: chat_message
  Hook->>Redux: addMessage
  Redux-->>UI: Update conversation/message
  alt Active conversation and not sender
    Hook->>Receipt: sendReceipt READ
  end
```

## 401 token refresh

1. Vartalap Axios receives 401.
2. Original request is marked `_retry`.
3. Refresh token is read.
4. Concurrent requests enter queue.
5. Refresh response updates both token keys.
6. Original request is retried.
7. Queue resolves or rejects.
8. Failure clears auth storage and redirects login.
