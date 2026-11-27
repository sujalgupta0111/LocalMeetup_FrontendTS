# External Integrations

## User/authentication service

- Base: `VITE_USER_SERVICE_URL`, default `http://localhost:7070/users`.
- Used by registration, legacy login helper, password OTP, OAuth exchange, and `userServiceApiClient`.
- Some login/chat modules bypass this client and use `VITE_API_URL`.

## Vartalap/chat service

- Base: `VITE_API_URL || ''`, with `/api/v1` appended.
- Used for chat, contacts, conversations, messages, notifications, uploads, and users.
- Credentials are sent with `withCredentials: true`.

## WebSocket service

- URL: derived protocol plus host.
- Development heuristic: port `5173` uses `localhost:8080`.
- Query parameter: `token=<accessToken>`.
- Event data: newline-separated JSON strings are parsed individually.

## OAuth providers

Provider types: Google, GitHub, Facebook, Discord. Provider-specific backend authorization and callback handling are external to this frontend and `NOT VERIFIED IN SOURCE CODE`.
