# Project Context

## Project identity

- **Project name:** Hitter (package name); the application is presented as LocalMeetUp/Vartalap.
- **Purpose:** A React frontend for authentication and real-time chat/contact functionality.
- **Business domain:** Social chat and local community features.
- **Verified status:** Active source implementation for login, registration, password recovery, OAuth, dashboard pages, chat, contacts, notifications, and WebSocket events.
- **Backend status:** This repository contains no backend implementation. It depends on external HTTP and WebSocket services.

## Technology overview

| Area | Technology |
|---|---|
| UI framework | React 19.3.1 |
| Language | TypeScript 6.0.3 |
| Build | Vite 8.3.4 |
| Styling | Tailwind CSS 4.3.3, CSS variables in `src/index.css` |
| Routing | React Router DOM 7.18.2 |
| Client state | Redux Toolkit 2.12.0, React Redux 9.3.0 |
| Server/query state | TanStack React Query 5.102.6 (provider present; API modules do not currently use hooks) |
| HTTP | Axios 1.19.0 and `fetch` |
| Forms | React Hook Form 7.91.0, Zod 4.6.7 |
| Realtime | Browser `WebSocket` |
| UI primitives | Radix/Base UI packages, shadcn-style components, Lucide React |
| Tests | Vitest 5.0.5 configured by package script; no test files were found |

## Architecture overview

```mermaid
flowchart LR
  Browser --> App
  App --> Router
  App --> Providers
  Providers --> Redux
  Providers --> Theme
  Providers --> ReactQuery
  Router --> Pages
  Pages --> Components
  Components --> AuthApi
  Components --> VartalapApi
  AuthApi --> UserService[User service]
  VartalapApi --> ChatService[Chat API service]
  ChatService --> WebSocket[Chat WebSocket service]
```

The app has two HTTP client patterns:

1. `userServiceApiClient` targets the user service for registration, login helpers, password OTP, and OAuth exchange.
2. `api` targets the chat service at `<VITE_API_URL>/api/v1` for conversations, messages, contacts, users, uploads, and notifications.

The Axios chat client stores access/refresh tokens in `localStorage`, adds bearer authentication, and refreshes access tokens on 401 responses. The legacy user-service client adds the `token` value and redirects to login on 401.

## Documentation navigation

| Documentation | Purpose | Read when |
|---|---|---|
| [Project overview](./PROJECT_OVERVIEW.md) | Project scope and feature summary | Starting work |
| [Architecture](./ARCHITECTURE.md) | System structure and module boundaries | Designing changes |
| [Tech stack](./TECH_STACK.md) | Verified dependencies and versions | Dependency or tooling work |
| [Project structure](./PROJECT_STRUCTURE.md) | Source tree map | Locating code |
| [Development guidelines](./DEVELOPMENT_GUIDELINES.md) | Setup and change workflow | Preparing a change |
| [Coding conventions](./CODING_CONVENTIONS.md) | TypeScript and React conventions | Writing code |
| [Business logic](./BUSINESS_LOGIC.md) | Implemented domain behavior | Changing feature behavior |
| [Data flow](./DATA_FLOW.md) | Request/state/realtime flow | Tracing behavior |
| [Authentication](./AUTHENTICATION_AND_AUTHORIZATION.md) | Login, JWT, OAuth, password recovery | Auth changes |
| [Environment](./ENVIRONMENT_CONFIGURATION.md) | Environment variable names and defaults | Environment setup |
| [Build and run](./BUILD_AND_RUN.md) | Install, run, build, lint | Running locally |
| [Testing](./TESTING_GUIDELINES.md) | Test setup and coverage gaps | Adding or running tests |
| [Error handling](./ERROR_HANDLING_AND_LOGGING.md) | Errors and logging behavior | Debugging or changing failures |
| [External integrations](./EXTERNAL_INTEGRATIONS.md) | HTTP, OAuth, WebSocket integrations | Integrating services |
| [API overview](./API/API_OVERVIEW.md) | API architecture and shared lifecycle | Working with APIs |
| [API index](./API/API_INDEX.md) | Endpoint inventory | Finding an endpoint |
| [API authentication](./API/API_AUTHENTICATION.md) | Shared API auth behavior | Auth-bearing API work |
| [API error codes](./API/API_ERROR_CODES.md) | Observed error handling | Handling failures |
| [Authentication endpoints](./API/ENDPOINTS/AUTHENTICATION.md) | Auth endpoints and legacy auth helpers | Auth APIs |
| [Chat endpoints](./API/ENDPOINTS/VARTALAP.md) | Vartalap/chat endpoints | Chat APIs |
| [Frontend architecture](./FRONTEND/FRONTEND_ARCHITECTURE.md) | Frontend module structure | UI architecture |
| [Routing](./FRONTEND/ROUTING.md) | Route table and protection state | Routing work |
| [Components](./FRONTEND/COMPONENTS.md) | Reusable component inventory | UI changes |
| [Component hierarchy](./FRONTEND/COMPONENT_HIERARCHY.md) | Actual component relationships | Navigating UI structure |
| [Pages and layouts](./FRONTEND/PAGES_AND_LAYOUTS.md) | Page/layout behavior | Page changes |
| [State management](./FRONTEND/STATE_MANAGEMENT.md) | Redux and provider state | State changes |
| [Theme and styling](./FRONTEND/THEME_AND_STYLING.md) | Theme and styling conventions | Visual changes |
| [API integration](./FRONTEND/API_INTEGRATION.md) | Frontend HTTP clients | API UI work |
| [Forms and validation](./FRONTEND/FORMS_AND_VALIDATION.md) | Form and validation behavior | Form changes |
| [User flows](./WORKFLOWS/USER_FLOWS.md) | User-facing flows | Feature UX work |
| [Auth flow](./WORKFLOWS/AUTH_FLOW.md) | Authentication execution flow | Auth UX work |
| [Important execution flows](./WORKFLOWS/IMPORTANT_EXECUTION_FLOWS.md) | Chat/realtime flows | Cross-module work |
| [Architecture decisions](./DECISIONS/ARCHITECTURE_DECISIONS.md) | Verified design choices | Architectural changes |
| [Technical decisions](./DECISIONS/TECHNICAL_DECISIONS.md) | Implementation conventions | Technical changes |
| [Documentation coverage](./DOCUMENTATION_COVERAGE.md) | Verification and gaps | Auditing docs |
| [Documentation changelog](./CHANGELOG/DOCUMENTATION_CHANGELOG.md) | Documentation history | Reviewing doc changes |

## Important source locations

| Feature/module | Source location | Documentation |
|---|---|---|
| Application entry | `src/main.tsx`, `src/App.tsx` | [Frontend architecture](./FRONTEND/FRONTEND_ARCHITECTURE.md) |
| Routes | `src/routes/` | [Routing](./FRONTEND/ROUTING.md) |
| Pages | `src/pages/` | [Pages and layouts](./FRONTEND/PAGES_AND_LAYOUTS.md) |
| Dashboard layout | `src/layouts/DashBoardLayout.tsx` | [Pages and layouts](./FRONTEND/PAGES_AND_LAYOUTS.md) |
| Redux store | `src/store/` | [State management](./FRONTEND/STATE_MANAGEMENT.md) |
| User-service HTTP client | `src/api/axios/` | [API integration](./FRONTEND/API_INTEGRATION.md) |
| Chat HTTP client | `src/api/vartalap/client.ts` | [API integration](./FRONTEND/API_INTEGRATION.md) |
| Authentication APIs | `src/api/auth/`, `src/api/oauth/` | [Authentication endpoints](./API/ENDPOINTS/AUTHENTICATION.md) |
| Chat APIs | `src/api/vartalap/` | [Chat endpoints](./API/ENDPOINTS/VARTALAP.md) |
| WebSocket | `src/hooks/useWebSckets.ts` | [Important execution flows](./WORKFLOWS/IMPORTANT_EXECUTION_FLOWS.md) |
| Chat components | `src/components/mycomponents/vartalap/` | [Components](./FRONTEND/COMPONENTS.md) |
| Auth components | `src/components/mycomponents/auth/` | [Components](./FRONTEND/COMPONENTS.md) |
| Shared UI primitives | `src/components/ui/` | [Theme and styling](./FRONTEND/THEME_AND_STYLING.md) |
| Validation | `src/validations/` | [Forms and validation](./FRONTEND/FORMS_AND_VALIDATION.md) |

# Rules for All AI Coding Agents

## Rule 1: Read Documentation First

Before code changes: read this file, read task-relevant documentation, inspect actual source code, understand dependencies and side effects, and identify documentation that must change.

## Rule 2: Documentation Must Always Stay Updated

Update affected docs in the same task. Update API docs for API changes, routing docs for routes, component docs for components, environment docs for variables, state docs for Redux changes, workflow docs for behavior changes, and the docs changelog.

## Rule 3: Maintain PROJECT_CONTEXT.md

When the documentation structure changes, update the navigation table and source-location table and ensure every link resolves.

## Rule 4: Do Not Break Existing Architecture

Follow existing patterns, reuse utilities/components, avoid unnecessary dependencies, preserve API contracts unless explicitly changed, and avoid unrelated refactoring.

## Rule 5: Verify Before Documenting

Never present assumptions as facts. Mark unknown implementation as `NOT VERIFIED IN SOURCE CODE` and ask when the required source cannot establish it.

## Rule 6: Final Response After Every Task

Report code changes, files changed, affected APIs/components/behavior, documentation updates, verification performed, and unresolved issues.

## Rule 7: Documentation Consistency

When code and documentation disagree, inspect the implementation, determine current behavior, update documentation, and do not trust stale docs.
