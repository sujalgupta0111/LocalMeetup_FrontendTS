# API Overview

## API clients

### User service client

- Source: `src/api/axios/userServiceApiClient.ts`
- Base: `VITE_USER_SERVICE_URL || http://localhost:7070/users`
- Request header: `Authorization: Bearer <token>` if present
- 401 behavior: remove `token` and navigate `/login`

### Vartalap client

- Source: `src/api/vartalap/client.ts`
- Base: `<VITE_API_URL || ''>/api/v1`
- Content type: `application/json`
- Credentials: enabled
- Request header: `Authorization: Bearer <chatsphere_access_token>`
- 401 behavior: refresh and retry

### Legacy fetch login

`src/api/auth/loginUser.ts` uses the browser `fetch` API with a hard-coded fallback origin and is not routed through the Axios interceptors.

## Common response shape

Vartalap API modules unwrap `ApiResponse<T>`:

```text
{
  success: boolean,
  message?: string,
  data?: T,
  error?: string
}
```

Paginated responses use `PaginatedData<T>` with `items`, `total`, `page`, `limit`, and `totalPages`.

## Backend implementation

Backend controllers, services, repositories, and database behavior are `NOT VERIFIED IN SOURCE CODE`.
