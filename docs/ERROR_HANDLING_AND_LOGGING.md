# Error Handling and Logging

## Axios

### User-service client

- Request interceptor attaches `token` from `localStorage`.
- Response interceptor removes `token` and redirects `/login` on 401.

### Vartalap client

- Request interceptor attaches `chatsphere_access_token`.
- On 401, it attempts refresh using `chatsphere_refresh_token`.
- Refresh requests use a direct Axios call.
- Concurrent 401 requests wait in a queue.
- Refresh failure clears access, refresh, and user values and redirects to `/login`.

## Legacy fetch login

`loginUser.ts` parses JSON, falls back to `{}`, throws `data.message || "Login failed"` on non-OK responses, and rejects missing tokens.

## Registration

The registration page maps API errors to notifications. Actual UI behavior should be verified in `src/pages/RegistrationPage.tsx` because response shape handling is flow-specific.

## OAuth

OAuth validates popup origin, source window, message fields, provider, and JWT on code exchange. Errors are converted to `Error` objects for the UI.

## WebSocket

- Invalid JSON is logged as `[WS] Failed to parse message`.
- Connection errors are logged.
- Socket close schedules exponential reconnect from 1 second to 10 seconds.

## Logging

No centralized logging service or structured logger was found. Console usage is limited and may include debug, log, and error calls. Centralized backend logging is `NOT VERIFIED IN SOURCE CODE`.
