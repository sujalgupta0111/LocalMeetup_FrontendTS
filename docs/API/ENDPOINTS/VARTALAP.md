# Vartalap Endpoints

All endpoints use `src/api/vartalap/client.ts` at `<VITE_API_URL>/api/v1`.

## Conversations

| Method | Path | Request | Response |
|---|---|---|---|
| GET | `/conversations` | None | `Conversation[]` |
| GET | `/conversations/{id}` | Path `id` | `Conversation` |
| POST | `/conversations` | `{ targetUserId }` | `Conversation` |
| POST | `/groups` | `name`, `description?`, `avatarUrl?`, `memberIds[]` | `Conversation` |
| PUT | `/groups/{id}` | `name?`, `description?`, `avatarUrl?` | `Conversation` |
| POST | `/groups/{conversationId}/members` | `{ userId }` | Void |
| DELETE | `/groups/{conversationId}/members/{userId}` | Path params | Void |
| DELETE | `/conversations/{id}` | Path `id` | Void |

Source: `src/api/vartalap/conversations.ts`.

## Messages

| Method | Path | Request | Response |
|---|---|---|---|
| GET | `/conversations/{conversationId}/messages?page={page}&limit={limit}` | Path/query | `PaginatedData<Message>` |
| POST | `/messages` | Conversation, content, type, reply, forwarded, attachments | `Message` |
| PUT | `/messages/{id}` | `{ content }` | `Message` |
| DELETE | `/messages/{id}` | Path `id` | Void |
| POST | `/messages/{id}/reactions` | `{ emoji }` | Void |
| DELETE | `/messages/{id}/reactions?emoji={emoji}` | Path/query | Void |
| POST | `/conversations/{conversationId}/messages/read` | Path `conversationId` | Void |
| GET | `/conversations/{conversationId}/search?q={query}` | Encoded query | `Message[]` |
| GET | `/conversations/{conversationId}/media` | Path `conversationId` | `MessageAttachment[]` |

Source: `src/api/vartalap/messages.ts`.

## Contacts

| Method | Path | Request | Response |
|---|---|---|---|
| GET | `/contacts` | None | `Contact[]` |
| POST | `/contacts/request` | `{ receiverId }` | `ContactRequest` |
| POST | `/contacts/accept` | `{ requestId }` | Void |
| POST | `/contacts/reject` | `{ requestId }` | Void |
| DELETE | `/contacts/{contactId}` | Path `contactId` | Void |
| POST | `/contacts/block` | `{ targetUserId }` | Void |
| DELETE | `/contacts/block/{targetUserId}` | Path `targetUserId` | Void |
| GET | `/contacts/blocked` | None | `UserBlock[]` |
| GET | `/contacts/requests/pending` | None | `ContactRequest[]` |
| GET | `/contacts/requests/sent` | None | `ContactRequest[]` |

Source: `src/api/vartalap/contacts.ts`.

## Users

| Method | Path | Request | Response |
|---|---|---|---|
| GET | `/users/me` | None | `User` |
| PUT | `/users/me` | Optional profile fields | `User` |
| GET | `/users/{id}` | Path `id` | `User` |
| GET | `/users/search?q={query}` | Encoded query | `UserSearchResult[]` |

Source: `src/api/vartalap/users.ts`.

## Uploads

- `POST /uploads`
- Body: `multipart/form-data`, field `file`
- Header: `Content-Type: multipart/form-data`
- Response: `UploadResult` with `fileUrl`, `fileName`, `fileType`, `fileSize`

Source: `src/api/vartalap/uploads.ts`.

## Notifications

| Method | Path | Response |
|---|---|---|
| GET | `/notifications?page={page}&limit={limit}` | `PaginatedData<Notification>` |
| PUT | `/notifications/{id}/read` | Void |
| PUT | `/notifications/read-all` | Void |
| GET | `/notifications/unread-count` | `{ unreadCount }` |

Source: `src/api/vartalap/notifications.ts`.
