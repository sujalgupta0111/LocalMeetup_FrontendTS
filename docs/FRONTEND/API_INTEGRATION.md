# Frontend API Integration

## User-service API

- Shared client: `src/api/axios/userServiceApiClient.ts`
- Interceptors: `src/api/axios/axiosConfig.ts`
- Base URL: `VITE_USER_SERVICE_URL` or local fallback
- Modules: registration, OTP recovery, OAuth

## Vartalap API

- Shared client: `src/api/vartalap/client.ts`
- Base URL: `VITE_API_URL || ''` plus `/api/v1`
- Modules:
  - `auth.ts`
  - `conversations.ts`
  - `messages.ts`
  - `contacts.ts`
  - `users.ts`
  - `uploads.ts`
  - `notifications.ts`

## Response handling

Vartalap API modules unwrap `ApiResponse<T>.data`. Paginated operations return `PaginatedData<T>`.

## Direct fetch

`src/api/auth/loginUser.ts` uses `fetch` directly and has a hard-coded fallback API base. Use existing HTTP clients unless changing that legacy behavior explicitly.
