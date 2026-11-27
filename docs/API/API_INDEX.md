# API Index

All paths below are relative to the selected client base URL. Vartalap paths are relative to `/api/v1`.

## Authentication and password

| Method | Relative path | Frontend module |
|---|---|---|
| POST | `/auth/register` | [Authentication](./ENDPOINTS/AUTHENTICATION.md) |
| POST | `/auth/login` | [Authentication](./ENDPOINTS/AUTHENTICATION.md) |
| POST | `/auth/logout` | [Authentication](./ENDPOINTS/AUTHENTICATION.md) |
| POST | `/auth/forgot-password` | [Authentication](./ENDPOINTS/AUTHENTICATION.md) |
| POST | `/auth/verify-otp` | [Authentication](./ENDPOINTS/AUTHENTICATION.md) |
| POST | `/auth/reset-password` | [Authentication](./ENDPOINTS/AUTHENTICATION.md) |
| POST | `/auth/otpVerify/GENERATE/{email}` | [Authentication](./ENDPOINTS/AUTHENTICATION.md) |
| POST | `/auth/otpVerify/VERIFY/{email}?otp={otp}` | [Authentication](./ENDPOINTS/AUTHENTICATION.md) |
| POST | `/auth/oauth/exchange` | [Authentication](./ENDPOINTS/AUTHENTICATION.md) |
| POST | `/auth/refresh` | [Authentication](./ENDPOINTS/AUTHENTICATION.md) |

## Conversations

| Method | Relative path | Frontend module |
|---|---|---|
| GET | `/conversations` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| GET | `/conversations/{id}` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| POST | `/conversations` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| POST | `/groups` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| PUT | `/groups/{id}` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| POST | `/groups/{conversationId}/members` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| DELETE | `/groups/{conversationId}/members/{userId}` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| DELETE | `/conversations/{id}` | [Vartalap](./ENDPOINTS/VARTALAP.md) |

## Messages

| Method | Relative path | Frontend module |
|---|---|---|
| GET | `/conversations/{conversationId}/messages?page={page}&limit={limit}` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| POST | `/messages` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| PUT | `/messages/{id}` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| DELETE | `/messages/{id}` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| POST | `/messages/{id}/reactions` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| DELETE | `/messages/{id}/reactions?emoji={emoji}` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| POST | `/conversations/{conversationId}/messages/read` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| GET | `/conversations/{conversationId}/search?q={query}` | [Vartalap](./ENDPOINTS/VARTALAP.md) |
| GET | `/conversations/{conversationId}/media` | [Vartalap](./ENDPOINTS/VARTALAP.md) |

## Contacts

| Method | Relative path |
|---|---|
| GET | `/contacts` |
| POST | `/contacts/request` |
| POST | `/contacts/accept` |
| POST | `/contacts/reject` |
| DELETE | `/contacts/{contactId}` |
| POST | `/contacts/block` |
| DELETE | `/contacts/block/{targetUserId}` |
| GET | `/contacts/blocked` |
| GET | `/contacts/requests/pending` |
| GET | `/contacts/requests/sent` |

## Users and uploads

| Method | Relative path |
|---|---|
| GET | `/users/me` |
| PUT | `/users/me` |
| GET | `/users/{id}` |
| GET | `/users/search?q={query}` |
| POST | `/uploads` |

## Notifications

| Method | Relative path |
|---|---|
| GET | `/notifications?page={page}&limit={limit}` |
| PUT | `/notifications/{id}/read` |
| PUT | `/notifications/read-all` |
| GET | `/notifications/unread-count` |
