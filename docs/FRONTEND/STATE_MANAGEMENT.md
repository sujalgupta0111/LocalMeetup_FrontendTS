# State Management

## Redux store

Source: `src/store/store.ts`

| State key | Slice | Purpose |
|---|---|---|
| `auth` | `authSlice.ts` | Auth identity/token/loading/theme |
| `chat` | `chatSlice.ts` | Conversations/messages/realtime UI |
| `cart` | `cartSlice.ts` | Cart state |
| `location` | `locationSlice.ts` | Selected location/GPS |
| `user` | `userSlice.ts` | User profile state |
| `ui` | `uiSlice.ts` | UI state |

## Auth slice

The auth slice stores user, `token`, `accessToken`, `refreshToken`, loading/error, authentication flag, and theme. It also provides `loginSuccess`, `registerSuccess`, `logout`, `setUser`, `toggleTheme`, and `updateUser`.

## Chat slice

The chat slice stores:

- Active conversation
- Conversations
- Messages by conversation
- Typing users
- Online users
- Active tab
- Right-panel state
- Reply target
- Search query

It includes reducers for WebSocket events and local conversation/message updates.

## React Query

`QueryProvider` creates a `QueryClient`; no React Query API hooks were found in the current source. TanStack Query state is `NOT VERIFIED AS USED` by feature code.
