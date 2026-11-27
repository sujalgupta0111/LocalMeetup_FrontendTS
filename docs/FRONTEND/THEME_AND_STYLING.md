# Theme and Styling

## Styling

- Tailwind CSS 4.3.3 via Vite plugin.
- Global styles: `src/index.css`.
- Tailwind utilities are used directly in components.
- Shared CSS variables and utility classes are used for background, foreground, border, input, muted, and primary colors.

## Theme provider

`src/providers/theme-provider.tsx` supports `light`, `dark`, and `system`.

- Default theme: `system`
- Storage key: `vite-ui-theme`
- State is persisted in `localStorage`
- The root `html` element receives/removes `light` and `dark`.
- System mode listens to `prefers-color-scheme` changes.

## Auth Redux theme

`authSlice` has a separate `theme: 'light' | 'dark'` and `toggleTheme` action that toggles the `dark` class. This state is separate from `ThemeProvider`'s arbitrary string theme and `localStorage` key.

AI agents should avoid conflating these two theme systems unless a change intentionally consolidates them.

## UI primitives

Shared primitives are in `src/components/ui/`. Application-specific wrappers are in `src/components/mycomponents/ui/`.
