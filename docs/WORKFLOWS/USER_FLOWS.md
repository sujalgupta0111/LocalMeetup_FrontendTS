# User Flows

## Login

1. Open `/` or `/login`.
2. Submit credentials.
3. Use legacy or Vartalap login implementation depending on the component.
4. Store token data.
5. Navigate to dashboard, if navigation is implemented by caller.

## Registration

1. Open `/register`.
2. Complete account information.
3. Complete password.
4. Complete address/details.
5. Submit to registration API.
6. Registration state is persisted in `sessionStorage` across steps.

## Password recovery

1. Open `/forgot-password`.
2. Request or verify OTP according to the UI implementation.
3. Navigate to registration flow with `flow: "forgotPassword"` for password update when implemented.

## OAuth

1. Choose provider.
2. Open backend authorization popup.
3. Receive validated popup message.
4. Exchange code.
5. Validate JWT and store token.

## Chat

1. Open `/dashboard/vartalap`.
2. WebSocket connects with auth token.
3. Load conversations and active messages through API calls.
4. Send/edit/react/delete/search/read operations update HTTP and Redux state.
5. Incoming events update Redux and, when active, send read receipts.
