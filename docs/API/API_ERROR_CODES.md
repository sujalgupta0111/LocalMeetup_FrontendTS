# API Error Codes

## Verified behavior

| Status or condition | Frontend behavior |
|---|---|
| User-service 401 | Remove `token`; redirect `/login` |
| Vartalap 401 | Attempt refresh once; retry original request; redirect `/login` if refresh fails |
| Login non-OK | Throw a backend `message` or fallback `Login failed` |
| Missing login token | Throw `Login response did not contain a token` |
| Invalid OAuth response | Throw invalid-authentication-server response |
| Invalid OAuth popup message | Ignore unexpected message |
| Popup closed | Reject sign-in as cancelled |
| OAuth timeout | Reject after 5 minutes |
| WebSocket parse failure | Log and ignore malformed event |

## Response fields

Vartalap clients use `ApiResponse<T>.error` and `message` only where specific code unwraps them. Most modules merely return `data` or reject Axios errors. A centralized error-code mapping is `NOT VERIFIED IN SOURCE CODE`.
