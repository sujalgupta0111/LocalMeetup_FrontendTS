# Architecture Decisions

## Verified decisions

1. **React SPA:** The app uses Vite, React, and browser routing.
2. **Central Redux store:** Domain UI state is stored with Redux Toolkit slices.
3. **Axios API modules:** HTTP calls are separated by domain under `src/api/`.
4. **Two external service families:** Authentication/user operations and Vartalap/chat operations use separate clients.
5. **WebSocket in a React hook:** Realtime events are connected and parsed in `useWebSocket`.
6. **Provider composition:** Theme, query, Redux, toast, and router concerns are mounted at app startup.
7. **Route constants:** Centralized route paths are in `src/routes/routepaths/routePaths.ts`.

## Notable inconsistency

The code has both legacy and Vartalap authentication implementations and multiple token storage conventions. This appears to be an existing migration/integration state, not a single finalized auth architecture.
