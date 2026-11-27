# Authentication and Authorization

## Implemented flows

### Legacy login

`src/api/auth/loginUser.ts` sends `POST /auth/login` to `http://localhost:7070/users` by default or the equivalent `VITE_USER_SERVICE_URL`. It stores `token` and `userdata` in `localStorage`.

### Legacy registration

`src/api/auth/registerUser.ts` posts `RegistrationPayload` to `/auth/register` on the user-service client.

### OTP password recovery

- Generate: `POST /auth/otpVerify/GENERATE/{email}`
- Verify: `POST /auth/otpVerify/VERIFY/{email}?otp=<otp>`

### OAuth

The user-service origin opens:

`<origin><servicePath>/oauth2/authorization/<provider>`

Supported provider types: Google, GitHub, Facebook, Discord. The popup posts a validated `oauth:result` message to the opener. Success codes are exchanged through `POST /auth/oauth/exchange` with `{ code, provider }`.

## JWT

The project includes JWT parsing/validation utilities in `src/validations/jwt/` and `src/validations/jwtValidator.ts`.

The dashboard `ProtectedRoute` validates the stored JWT and redirects to `/login` when invalid. However, dashboard route configuration currently leaves `ProtectedRoute` commented out, so route protection is not actually applied.

## Vartalap auth API

`src/api/vartalap/auth.ts` exposes register, login, logout, forgot password, OTP verification, and reset password. The chat Axios client refreshes tokens on 401 using `chatsphere_refresh_token`.

## Authorization headers

- Vartalap API: `Authorization: Bearer <chatsphere_access_token>`
- User service: `Authorization: Bearer <token>`

## Logout

The Vartalap chat API posts refresh token data. The Redis/Redux logout behavior is in `src/store/slices/authSlice.ts`.

No route authorization roles or permission checks were verified in source.
