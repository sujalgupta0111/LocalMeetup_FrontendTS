# State Management

## Redux store

Source: `src/store/store.ts`

| State key | Slice | Purpose |
|---|---|---|
| `auth` | `authSlice.ts` | Auth identity/token/loading/theme |
| `chat` | `chatSlice.ts` | Conversations/messages/realtime UI |
| `cart` | `slices/cartSlice.ts` | Shopping cart state with localStorage persistence |
| `location` | `slices/locationSlice.ts` | Selected location/GPS |
| `user` | `slices/userSlice.ts` | User profile state |
| `ui` | `slices/uiSlice.ts` | UI state |
| `viber` | `slices/viberSlice.ts` | Viber short-video reels feed & playback state |
| `posts` | `slices/postsSlice.ts` | Posts & blog articles feed state |
| `tweets` | `slices/tweetsSlice.ts` | Tweets timeline & thread state |
| `shopProducts` | `shop/productSlice.ts` | Shop catalog, details, Buy Now & orders state |
| `shopFilters` | `shop/filterSlice.ts` | Shop search, filters, price range & sorting |
| `shopWishlist` | `shop/wishlistSlice.ts` | Shop wishlist product IDs |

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
