# Component Hierarchy

## Application hierarchy

```mermaid
flowchart TD
  Main["main.tsx"]
  Main --> Theme["ThemeProvider"]
  Theme --> Query["QueryProvider"]
  Query --> Redux["ReduxProvider"]
  Redux --> Toaster["ToasterProvider"]
  Toaster --> App["App + BrowserRouter"]
  App --> Routes["AppRoutes"]
  Routes --> Auth["Auth pages"]
  Routes --> Layout["DashBoardLayout"]
  Layout --> Header
  Layout --> Sidebar
  Layout --> Outlet["Route Outlet"]
  Outlet --> Home["HomePage"]
  Outlet --> Chat["VartalapPage"]
  Outlet --> ComingSoon["ComingSoon"]
```

## Vartalap hierarchy

```mermaid
flowchart TD
  Chat["VartalapPage"]
  Hook["useWebSocket"]
  Chat --> Hook
  Chat --> Left["LeftSidebar"]
  Chat --> Center["CenterPanel"]
  Chat --> Right["RightPanel"]
  Center --> Message["MessageItem"]
  Center --> Emoji["EmojiPicker"]
  Left --> Modals["Chat/modals"]
  Right --> Modals
```

## Auth hierarchy

```mermaid
flowchart TD
  Login["LoginPage"] --> Animated["AnimatedBorder"] --> LoginModal
  Register["RegistrationPage"] --> Account["AccountInfoStep"]
  Register --> Password["PasswordStep"]
  Register --> Address["AddressStep"]
  Forgot["ForgotPasswordPage"] --> ForgotModal["ForgotPassword modal"]
```
