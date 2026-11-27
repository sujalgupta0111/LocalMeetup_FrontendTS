# Build and Run

## npm scripts

| Command | Script | Purpose |
|---|---|---|
| `npm run dev` | `vite` | Start development server |
| `npm run build` | `tsc -b && vite build` | TypeScript build and Vite production build |
| `npm run test` | `vitest run` | Run Vitest |
| `npm run lint` | `eslint .` | Run ESLint |
| `npm run preview` | `vite preview` | Preview production build |

## Local run

```bash
npm install
npm run dev
```

Vite uses `.env` `PORT` if set. Without the environment value, it uses port `5173`.

## Build

```bash
npm run build
```

This runs the TypeScript project build followed by Vite bundling.

## Test status

No test or spec files were found. The test script is present, but it currently has `NOT VERIFIED` test coverage.
