# Documentation Coverage

## Analysis summary

| Area | Count or result |
|---|---|
| TypeScript/TSX source files | 178 |
| Source pages | 5 |
| Route constants | 13 |
| Redux slices | 6 |
| API modules under `src/api/` | 17 files |
| Vartalap HTTP module files | 7: auth, conversations, messages, contacts, users, uploads, notifications |
| WebSocket event types | 11 implementation union values |
| UI components under `src/components/mycomponents/` | 37 feature components |
| Shared UI primitives under `src/components/ui/` | 60+ files |
| Test/spec files | 0 found |
| Backend source files | 0 found |
| Database source/config | 0 found |

## Coverage

### Routes

All route definitions in `src/routes/` are documented. Protection state distinguishes implementation existence from dashboard route application.

### API modules

All HTTP modules in `src/api/vartalap/` are inventoried and authentication/user modules are documented.

### Components

Important application and chat/auth components are named. Shared UI primitives are indexed by directory rather than individually expanded because no source relationship is known for each primitive.

### State

All Redux slice names in `src/store/store.ts` are documented; detailed reducers in the six slices were not all expanded because this task only needed a central state map and chat/auth detail.

## Unverified areas

- Backend controllers/services/repositories.
- Database entities and relationships.
- Production API origins.
- WebSocket backend event payload schema beyond frontend type usage.
- Backend status codes and error bodies.
- Complete test suite.
- Deployment process.
- React Hook Form/Zod usage; dependencies exist but no direct central usage was found.
- Complete use of the cart/user/UI/location slices.

## Final validation

- Application source directories were recursively inventoried.
- API call patterns were searched in `src/api/` and chat components.
- Route definitions were traced.
- Important components and providers were inspected.
- Package versions were read from `package.json`.
- No secrets were copied into docs.
