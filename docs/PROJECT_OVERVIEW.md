# Project Overview

## Purpose

The project is a React/TypeScript frontend for a multi-feature social communication application. Verified source behavior covers authentication, registration, password recovery, OAuth popups, a dashboard shell, real-time chat UI, contacts, conversations, messaging, notifications, uploads, profile data, and theme switching.

The package name is `Hitter`, while UI/API terminology is primarily `Vartalap` or `Chatsphere`.

## Verified features

- Login through a user-service fetch call or Vartalap chat API.
- Three-step registration with session persistence.
- Password OTP generation and verification.
- Google, GitHub, Facebook, and Discord OAuth popup exchange.
- Dashboard navigation and coming-soon placeholders.
- Direct/group conversation management.
- Message pagination, sending, editing, deletion, reactions, search, media, and read receipts.
- Contact requests, blocking, and blocked-user views.
- Notification pagination and read state.
- File uploads.
- WebSocket events for messages, receipts, typing, presence, reactions, deletions, and group updates.
- System/light/dark theme support.

## Repository boundary

This repository is frontend-only. The following are `NOT VERIFIED IN SOURCE CODE`:

- Backend controller/service/repository implementations.
- Database schema or database engine.
- API service deployment URLs beyond local fallback values.
- Production WebSocket host behavior beyond the source heuristic.
- Automated test suites.

## Entry points

- `src/main.tsx` mounts providers and `src/App.tsx`.
- `src/App.tsx` mounts `BrowserRouter`.
- `src/routes/AppRoutes.tsx` merges public and dashboard route groups.
- `src/pages/VartalapPage.tsx` connects the chat UI and WebSocket hook.

## Key architectural properties

- Two Axios clients and one direct `fetch` login helper.
- Redux Toolkit for auth, chat, cart, location, user, and UI state.
- React Query provider exists, but direct API modules are not wrapped in React Query hooks.
- Route definitions are centralized in `src/routes/`.
- UI components are split between application components and shared primitives.
