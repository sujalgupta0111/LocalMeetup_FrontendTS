# Authentication Endpoints

## POST `/auth/register`

- **Clients:** `src/api/vartalap/auth.ts`, `src/api/auth/registerUser.ts`
- **Authentication:** Not required by frontend source.
- **Vartalap body:** `firstName`, `lastName`, `username`, `email`, `password`.
- **Legacy body:** `firstName`, `lastName`, `credentials`, `address`.
- **Response:** Vartalap returns `AuthResponse`; legacy returns backend response without typed unwrapping.
- **Frontend:** Registration page and Vartalap auth module.
- **Notes:** These are different request shapes to two possibly different service bases.

## POST `/auth/login`

- **Clients:** `src/api/vartalap/auth.ts`, `src/api/auth/loginUser.ts`
- **Body:** `{ identifier, password }`.
- **Success:** Vartalap `AuthResponse` contains `user`, `accessToken`, `refreshToken`. Legacy response may contain `token` or `data.token`.
- **Frontend storage:** Vartalap storage is `chatsphere_*`; legacy storage is `token` and `userdata`.

## POST `/auth/logout`

- **Body:** `{ refreshToken? }`.
- **Auth:** Vartalap bearer via interceptor.
- **Frontend:** Chat auth module.
- **Backend behavior:** `NOT VERIFIED IN SOURCE CODE`.

## Password recovery

| Method | Path | Body/query | Purpose |
|---|---|---|---|
| POST | `/auth/forgot-password` | `{ email }` | Send OTP |
| POST | `/auth/verify-otp` | `{ email, otp }` | Verify OTP |
| POST | `/auth/reset-password` | `{ email, otp, newPassword }` | Reset password |
| POST | `/auth/otpVerify/GENERATE/{email}` | Email path parameter | Generate legacy OTP |
| POST | `/auth/otpVerify/VERIFY/{email}?otp={otp}` | OTP query parameter | Verify legacy OTP |

## POST `/auth/oauth/exchange`

- **Body:** `{ code, provider }`.
- **Provider values:** `google`, `github`, `facebook`, `discord`.
- **Success:** JWT-bearing `OAuthAuthResponse`.
- **Validation:** Frontend validates token shape and JWT with `validateJwt`.
- **Storage:** Stores `token` in `localStorage`.

## POST `/auth/refresh`

- **Body:** `{ refreshToken }`.
- **Response:** `data.accessToken` and `data.refreshToken` are read by the chat Axios interceptor.
- **Flow:** Retry original 401 request and preserve queued requests.
- **Backend details:** `NOT VERIFIED IN SOURCE CODE`.
