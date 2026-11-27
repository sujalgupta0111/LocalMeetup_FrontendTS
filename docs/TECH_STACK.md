# Technology Stack

## Direct dependencies

Versions below are from `package.json`.

| Package | Version | Verified use |
|---|---:|---|
| React / React DOM | 19.3.1 | Application rendering |
| React Router DOM | 7.18.2 | Browser routing |
| Redux Toolkit | 2.12.0 | Store and slices |
| React Redux | 9.3.0 | Store hooks/provider |
| TanStack React Query | 5.102.6 | Provider only |
| Axios | 1.19.0 | HTTP clients/interceptors |
| React Hook Form | 7.91.0 | Dependency installed; inspect usage before assuming forms use it |
| Zod | 4.6.7 | Dependency installed; inspect usage before assuming validation uses it |
| Tailwind CSS | 4.3.3 | Styling |
| `@tailwindcss/vite` | 4.3.3 | Vite integration |
| shadcn | 1.0.0 | Project tooling/dependency |
| `@base-ui/react` | 1.7.0 | UI primitives |
| Lucide React | 1.28.0 | Icons |
| Sonner | 2.0.8 | Toast UI |
| date-fns | 4.4.0 | Date utilities |
| Shiki | 4.5.0 | Code highlighting |

## Development dependencies

- Vite 8.3.4
- TypeScript 6.0.3
- ESLint 9.39.5
- Vitest 5.0.5
- React Compiler Babel plugin 1.0.0
- `@vitejs/plugin-react` 6.1.2

## Build configuration

- ES modules (`"type": "module"`).
- Path alias `@` maps to `src/`.
- Vite dev server defaults to port `5173`, with `PORT` environment override.
- Host mode is enabled (`host: true`) in Vite.
- React and Tailwind Vite plugins are enabled.

## External services

- User service: `VITE_USER_SERVICE_URL`, fallback `http://localhost:7070/users`.
- Vartalap service: `VITE_API_URL`, fallback empty string, with `/api/v1`.
- WebSocket: derived from `window.location`; port `5173` maps to `localhost:8080`, otherwise host uses `window.location.host`.

No database or backend dependencies are declared in this repository.
