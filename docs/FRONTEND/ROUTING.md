# Routing

## Route table

| Path | Page/layout | Protection | Status |
|---|---|---|---|
| `/` | `LoginPage` | Public | Verified |
| `/login` | `LoginPage` | Public | Verified |
| `/register` | `RegistrationPage` | Public | Verified |
| `/forgot-password` | `ForgotPasswordPage` | Public | Verified |
| `/oauth/callback` | `OAuthCallback` | Public redirect | Verified |
| `/dashboard` | `DashBoardLayout` + `HomePage` | Route guard commented out | Verified |
| `/dashboard/home` | `DashBoardLayout` + `HomePage` | Route guard commented out | Verified |
| `/dashboard/vartalap` | `DashBoardLayout` + `VartalapPage` | Route guard commented out | Verified |
| `/dashboard/viber` | Coming-soon page | Route guard commented out | Verified |
| `/dashboard/shop` | Coming-soon page | Route guard commented out | Verified |
| `/dashboard/posts` | Coming-soon page | Route guard commented out | Verified |
| `/dashboard/settings` | Coming-soon page | Route guard commented out | Verified |
| `/dashboard/profile` | Redirect `/dashboard` | Route guard commented out | Verified |
| `/dashboard2` | Redirect `/dashboard` | Public route | Verified |

## Protection implementation

`src/routes/protected/ProtectedRoute.tsx` validates JWT with `validateStoredJwt()`, clears invalid stored JWT, and redirects to `/login`.

It is currently not rendered in `dashboardRoutes.tsx`; the route is intentionally noted as commented source.

## Wildcard behavior

`src/routes/AppRoutes.tsx` redirects unknown paths to `/login`.
