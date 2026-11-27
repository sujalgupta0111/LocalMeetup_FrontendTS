# Pages and Layouts

## Pages

| Page | Source | Purpose |
|---|---|---|
| `LoginPage` | `src/pages/LoginPage.tsx` | Login card and theme toggle |
| `RegistrationPage` | `src/pages/RegistrationPage.tsx` | Three-step account registration |
| `ForgotPasswordPage` | `src/pages/ForgotPasswordPage.tsx` | Forgot-password entry |
| `HomePage` | `src/pages/HomePage.tsx` | Dashboard home |
| `VartalapPage` | `src/pages/VartalapPage.tsx` | Chat workspace |

## Dashboard layout

`src/layouts/DashBoardLayout.tsx` contains:

- Fixed-height flex shell
- `Header`
- Collapsible `Sidebar`
- Scrollable `<main>` route outlet
- `Footer`

State `sidebarExpanded` is local to the layout and is shared with `Header` and `Sidebar`.

## Registration flow

The registration page has three steps:

1. Account information
2. Password
3. Address/details

It stores `registrationStep` and `formDetails` in `sessionStorage`. Forgot-password flow pre-populates email and starts at step 2.
