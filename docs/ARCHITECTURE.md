# Architecture Notes

AtomGoal uses a modular Next.js architecture:

- `app/*` contains route segments and REST API routes.
- `components/ui/*` contains shadcn-style primitives.
- `components/layout/*` contains enterprise navigation, notifications, and command palette.
- `components/goals/*`, `components/charts/*`, and `components/dashboard/*` contain feature UI.
- `lib/validations.ts` centralizes Zod schemas.
- `lib/progress.ts` contains the formula engine and AI-inspired heuristics.
- `lib/auth.ts` contains JWT sessions and RBAC checks.
- `prisma/schema.prisma` defines normalized PostgreSQL models.

## Progress Engine

- Numeric Min and Percentage: `achievement / target * 100`
- Numeric Max: `target / achievement * 100`
- Timeline: completion date compared with deadline
- Zero-Based: `0` achievement maps to `100%`, otherwise `0%`

## Security Model

- JWT cookie session.
- Role-based route guards for APIs.
- Zod validation for input.
- Prisma ORM for SQL injection protection.
- React escaping and controlled UI primitives for XSS resistance.

## Scalability Paths

- Move demo arrays to Prisma services.
- Add Redis-backed rate limiting and caching.
- Add event queue for notification and Teams/email dispatch.
- Add signed file upload URLs for attachments.
- Add row-level authorization tests per role.
- Replace lightweight export renderers with a dedicated reporting service if branded multi-page PDFs become a production requirement.
