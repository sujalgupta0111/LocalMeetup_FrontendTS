# Forms and Validation

## Registration validation

Source: `src/validations/`

- `registrationpageValidations.ts` provides step validation.
- `emailValidator.ts` validates email.
- `passwordValidator.ts` validates password strength and step fields.
- Registration state persists in `sessionStorage`.

## Password rules

The exact password rules are implemented in `src/validations/passwordValidator.ts` and must be inspected before changing validation copy or business rules.

## JWT validation

JWT validation is split between `src/validations/jwtValidator.ts` and `src/validations/jwt/jwtValidator.ts`.

OAuth and protected-route code use these utilities to determine whether a token is acceptable.

## Form libraries

React Hook Form and Zod are dependencies, but the registration implementation uses local React state and custom validation. Do not assume Hook Form or Zod is used without checking call sites.
