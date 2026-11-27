# Business Logic

## Authentication

- Registration and password reset require validation in `src/validations/`.
- Registration persists step and form data in `sessionStorage`.
- OAuth is initiated through provider-specific authorization popups and completed by posting an authorization code to `/auth/oauth/exchange`.
- The legacy login flow stores `token` and `userdata` in `localStorage`.
- The Vartalap login/register flows use `accessToken` and `refreshToken` fields from `AuthResponse` and set the auth Redux slice.

## Dashboard

- `/dashboard` renders `HomePage`.
- `/dashboard/home` renders `HomePage`.
- `/dashboard/vartalap` renders the chat experience.
- Viber, Shop, Posts, and Settings routes render coming-soon placeholders.
- `/dashboard/profile` redirects to `/dashboard`.
- Dashboard protection is `NOT VERIFIED` as currently enforced: `ProtectedRoute.tsx` exists, but it is commented out in `dashboardRoutes.tsx`.

## Chat

- The active conversation is stored in Redux.
- Opening a conversation clears its unread count locally.
- Incoming messages move the conversation to the top, update `lastMessage`, and increase unread count if it is not active.
- Incoming chat messages for an active conversation send a `READ` WebSocket receipt.
- Messages are stored per conversation in `chat.messages`.
- Typing indicators are stored per conversation and user.
- Presence updates update both `onlineUsers` and direct-conversation `otherUser.isOnline`.
- Reactions and receipts update existing Redux message objects.

## Contacts

- Contact operations are represented by accept/reject/remove/block/unblock API calls.
- Pending and sent requests are separate API queries.
- Group membership and conversation deletion are managed by conversation APIs.

## Notifications

- Notifications support pagination, unread count, individual read, and all-read operations.
- The notification state implementation is API-facing; detailed notification Redux state was `NOT VERIFIED IN SOURCE CODE`.
