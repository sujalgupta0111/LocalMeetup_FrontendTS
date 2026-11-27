# Frontend Architecture

## Provider stack

`src/main.tsx` mounts providers in this order:

1. `ThemeProvider`
2. `QueryProvider`
3. `ReduxProvider`
4. `ToasterProvider`
5. `App`

`App.tsx` adds `BrowserRouter`, and `AppRoutes` resolves route objects.

## Module boundaries

- Pages compose route-level UI.
- Layouts own dashboard chrome.
- Feature components implement auth/chat UI.
- Shared UI primitives implement reusable visual behavior.
- API modules own HTTP calls and response unwrapping.
- Redux slices own normalized client state.
- Hooks own browser/WebSocket behavior.
- Validation utilities own form and JWT checks.

## State and services

- Redux Toolkit is the primary business-state store.
- TanStack Query provider exists but no application API calls were found using Query hooks.
- Axios is used for both HTTP client families.
- Browser `WebSocket` is used for realtime state.
