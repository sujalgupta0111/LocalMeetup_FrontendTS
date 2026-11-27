# Authentication Flow

```mermaid
sequenceDiagram
  participant User
  participant Page
  participant Api
  participant Service
  participant Storage
  participant Redux
  User->>Page: Submit credentials
  Page->>Api: login(payload)
  Api->>Service: POST auth/login
  Service-->>Api: Auth response
  Api-->>Page: Token/user data
  Page->>Storage: Store token
  Page->>Redux: Dispatch auth success
  Redux-->>Page: isAuthenticated true
```

## Protected route flow

```mermaid
sequenceDiagram
  participant Browser
  participant ProtectedRoute
  participant JWT
  participant Router
  Browser->>ProtectedRoute: Navigate protected route
  ProtectedRoute->>JWT: validateStoredJwt
  alt Valid
    ProtectedRoute->>Router: Render Outlet
  else Invalid
    ProtectedRoute->>Router: Navigate /login
  end
```

The dashboard route currently does not wrap this guard, so the sequence applies only if `ProtectedRoute` is enabled or reused.
