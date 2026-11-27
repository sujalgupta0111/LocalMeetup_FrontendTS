# Components

## Auth components

| Component | Location | Purpose |
|---|---|---|
| `LoginModal` | `src/components/mycomponents/auth/modal/LoginModal.tsx` | Login form and navigation |
| `ForgotPassword` | `src/components/mycomponents/auth/modal/ForgotPassword.tsx` | Forgot-password modal UI |
| `ChangePassword` | `src/components/mycomponents/auth/ForgotPassword/ChangePassword.tsx` | Password change UI |
| `OAuthOptions` | `src/components/mycomponents/auth/outh/OAuthOptions.tsx` | OAuth provider actions |
| `OAuthButton` | `src/components/mycomponents/auth/outh/OAuthButton.tsx` | Provider button |
| `AccountInfoStep` | `src/components/mycomponents/auth/registration/AccountInfoStep.tsx` | Registration step 1 |
| `PasswordStep` | `src/components/mycomponents/auth/registration/PasswordStep.tsx` | Registration step 2 |
| `AddressStep` | `src/components/mycomponents/auth/registration/AddressStep.tsx` | Registration step 3 |
| `PasswordStrength` | `src/components/mycomponents/auth/registration/PasswordStrength.tsx` | Password-strength UI |

## Common components

| Component | Location | Purpose |
|---|---|---|
| `Header` | `src/components/mycomponents/common/Header/Header.tsx` | Dashboard header |
| `Sidebar` | `src/components/mycomponents/common/Sidebar.tsx` | Dashboard sidebar |
| `Footer` | `src/components/mycomponents/common/Footer.tsx` | Application footer |
| `SecondaryNav` | `src/components/mycomponents/common/SecondaryNav.tsx` | Secondary navigation |
| `ProfileMenu` | `src/components/mycomponents/common/Header/ProfileMenu.tsx` | Profile menu |
| `LocationSelector` | `src/components/mycomponents/common/Header/LocationSelector.tsx` | Location state controls |

## Vartalap components

| Component | Location | Purpose |
|---|---|---|
| `LeftSidebar` | `src/components/mycomponents/vartalap/chat/sidebar/LeftSidebar.tsx` | Conversation/contact list and tabs |
| `CenterPanel` | `src/components/mycomponents/vartalap/chat/CenterPanel.tsx` | Active conversation and message input |
| `RightPanel` | `src/components/mycomponents/vartalap/chat/RightPanel.tsx` | Conversation details |
| `MessageItem` | `src/components/mycomponents/vartalap/chat/MessageItem.tsx` | Individual message rendering |
| `EmojiPicker` | `src/components/mycomponents/vartalap/chat/EmojiPicker.tsx` | Emoji selection |
| `NewChatModal` | `src/components/mycomponents/vartalap/modals/NewChatModal.tsx` | Start direct chat |
| `NewGroupModal` | `src/components/mycomponents/vartalap/modals/NewGroupModal.tsx` | Create/manage group UI |
| `ContactRequestsModal` | `src/components/mycomponents/vartalap/modals/ContactRequestsModal.tsx` | Contact requests |
| `ForwardModal` | `src/components/mycomponents/vartalap/modals/ForwardModal.tsx` | Forward message |
| `ProfileModal` | `src/components/mycomponents/vartalap/modals/ProfileModal.tsx` | Profile UI |
| `ImageLightboxModal` | `src/components/mycomponents/vartalap/modals/ImageLightboxModal.tsx` | Attachment preview |

## Shared primitives

`src/components/ui/` contains many shadcn-style primitives such as button, input, dialog, drawer, dropdown, tabs, toast-adjacent UI, sidebar, and layout primitives. Use existing exports and implementations rather than recreating controls.
