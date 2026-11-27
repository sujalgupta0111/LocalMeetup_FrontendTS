# Project Structure

## Top-level layout

| Path | Purpose |
|---|---|
| `src/` | Application source |
| `public/` | Static public assets |
| `project_details/` | Existing project/theme notes and OAuth document |
| `docs/` | AI-agent documentation |
| `package.json` | Dependencies and scripts |
| `vite.config.ts` | Vite, alias, and dev-server configuration |
| `tsconfig*.json` | TypeScript compiler configuration |
| `eslint.config.js` | ESLint configuration |

## Source layout

| Path | Purpose |
|---|---|
| `src/api/auth/` | Legacy user-service authentication helpers |
| `src/api/oauth/` | OAuth popup and code exchange |
| `src/api/axios/` | Axios instance and shared 401 interceptor |
| `src/api/vartalap/` | Chat HTTP API modules and client |
| `src/components/icons/` | Brand and theme icons |
| `src/components/mycomponents/auth/` | Authentication UI |
| `src/components/mycomponents/common/` | Header, sidebar, footer, and navigation |
| `src/components/mycomponents/vartalap/` | Chat UI and modals |
| `src/components/ui/` | Shared shadcn-style UI primitives |
| `src/constants/` | Notification and page constants |
| `src/hooks/` | Reusable hooks, including WebSocket |
| `src/layouts/` | Dashboard layout |
| `src/pages/` | Route page components |
| `src/providers/` | Redux, query, theme, and toast providers |
| `src/routes/` | Route definitions and protection wrapper |
| `src/store/` | Redux store and slices |
| `src/types/` | Auth and Vartalap interfaces |
| `src/utils/` | Formatting, location, and notification utilities |
| `src/validations/` | Registration, email, password, and JWT validation |

## Alias convention

The `@` alias maps to `src/`. Prefer this alias for cross-directory imports, matching existing source style.
