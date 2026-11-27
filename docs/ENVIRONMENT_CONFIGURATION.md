# Environment Configuration

## Verified variables

| Variable | Source | Default | Purpose |
|---|---|---|---|
| `PORT` | `vite.config.ts` | `5173` | Vite dev-server port |
| `VITE_USER_SERVICE_URL` | `src/api/axios/userServiceApiClient.ts` | `http://localhost:7070/users` | Legacy/user-service API base URL |
| `VITE_API_URL` | `src/api/vartalap/client.ts` | Empty string | Vartalap API origin; `/api/v1` is appended |

The `.env` file declares `PORT=3000` and `VITE_USER_SERVICE_URL="http://localhost:7070/users"`.

## Important inconsistency

`vite.config.ts` loads `PORT`, but the observed `.env` value is `3000` while Vite server WebSocket detection specifically expects port `5173`. Setting `PORT=3000` means the WebSocket hook will not enter its `localhost:8080` branch and will instead use `window.location.host`.

## Secrets

No secret variable names or credentials should be documented in this file. Do not expose actual environment values in commits or documentation.
