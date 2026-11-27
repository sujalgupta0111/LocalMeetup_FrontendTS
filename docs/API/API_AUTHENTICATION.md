# API Authentication

## Vartalap API

`src/api/vartalap/client.ts` reads `chatsphere_access_token` and sets:

```text
Authorization: Bearer <access-token>
```

The request is sent with credentials.

On 401:

1. Read `chatsphere_refresh_token`.
2. Exclude login and refresh URLs.
3. Call `/auth/refresh`.
4. Store returned access/refresh tokens.
5. Retry the original request once.
6. Queue concurrent 401s until refresh completes.
7. Clear auth storage and redirect to `/login` on failure.

## User service

`src/api/axios/axiosConfig.ts` reads `token` and sets the bearer header. On 401 it removes `token` and assigns the login route.

## OAuth

OAuth authorization is an external popup flow. The frontend validates the popup origin and then exchanges a code at `/auth/oauth/exchange`.

## Not verified

Backend token claims, role authorization, cookie/session auth details, refresh-token rotation, and refresh status codes are `NOT VERIFIED IN SOURCE CODE`.
