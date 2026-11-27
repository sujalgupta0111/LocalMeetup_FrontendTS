# Development Guidelines

## Prerequisites

- Node.js and npm compatible with the dependency versions in `package.json`.
- Access to the user service at `VITE_USER_SERVICE_URL` or its fallback.
- Access to the chat service at `VITE_API_URL` for Vartalap API calls.
- A WebSocket service for realtime behavior.

## Local setup

1. Install dependencies with `npm install`.
2. Create or update `.env` using variable names documented in [Environment configuration](./ENVIRONMENT_CONFIGURATION.md).
3. Start dependencies if available.
4. Run `npm run dev`.

## Before changing code

1. Read [Project context](./PROJECT_CONTEXT.md).
2. Read architecture/API/component/state docs relevant to the change.
3. Inspect the actual implementation.
4. Identify both HTTP/WebSocket and Redux side effects.
5. Update documentation in the same task.

## Adding a page

- Add the page under `src/pages/`.
- Add or update a route under `src/routes/routepaths/`.
- Reuse `DashBoardLayout` for dashboard pages.
- Update [Routing](./FRONTEND/ROUTING.md) and page docs.

## Adding an API call

- Choose the existing user-service or Vartalap API module.
- Reuse `userServiceApiClient` or `api`.
- Preserve response type conventions.
- Document all endpoint details and update [API index](./API/API_INDEX.md).

## Adding a component

- Place feature UI under `src/components/mycomponents/...`.
- Place generic primitives under `src/components/ui/...`.
- Use existing aliases and component exports.
- Update components and hierarchy docs when the component is reusable or structurally important.

## Changing a business flow

- Trace the page/component, Redux action, API call, interceptor, and WebSocket event.
- Update [Business logic](./BUSINESS_LOGIC.md) and the relevant workflow document.
