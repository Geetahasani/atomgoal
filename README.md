# AtomGoal - Intelligent Goal Setting & Performance Tracking Portal

AtomGoal is a production-ready ATOMQUEST Hackathon demo: a role-based enterprise goal setting, approval, quarterly check-in, analytics, audit, escalation, notification, and reporting portal.

## Demo Users

Password for all demo users: `AtomQuest@123`

| Role | Email |
| --- | --- |
| Employee | `employee@demo.com` |
| Manager | `manager@demo.com` |
| Admin / HR | `admin@demo.com` |

The in-app role switcher lets judges move through employee, manager, and admin workflows without logging out.

## Tech Stack

- Next.js 15 App Router, TypeScript, Tailwind CSS, shadcn-style UI primitives
- Framer Motion, Zustand, React Hook Form, Zod
- Recharts and TanStack-ready table architecture
- Next.js API routes with JWT cookies and RBAC guards
- Prisma ORM with PostgreSQL schema and seed script
- Docker, Vercel-compatible frontend, Railway/Render-compatible backend runtime

## Quick Start

```bash
cp .env.example .env
npm install
npm run db:generate
docker compose up -d postgres
npm run db:push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

For a fast UI-only hackathon demo, `npm install && npm run dev` is enough because the API ships with resilient seeded demo data.

## Key Workflows

- Employee: create up to 8 goals, validate 100% weightage, use AI goal coach, reorder goals, submit, update quarterly check-ins.
- Manager: review approval queue, inline edit targets, approve/reject/return, comment with mentions, compare team performance.
- Admin / HR: manage hierarchy, unlock locked goals, configure escalation rules, inspect audit logs, export reports, reset demo state.

## Scripts

```bash
npm run dev          # Start local app
npm run build        # Production build
npm run typecheck    # TypeScript validation
npm run db:generate  # Prisma client generation
npm run db:push      # Push schema to PostgreSQL
npm run db:seed      # Seed realistic demo data
```

## API Overview

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/login` | JWT demo login |
| `GET/POST` | `/api/goals` | Paginated goals, validated goal sheet creation |
| `GET/PATCH` | `/api/goals/[id]` | Goal detail and updates |
| `GET/POST` | `/api/approvals` | Manager approval queue and decisions |
| `GET/POST` | `/api/checkins` | Quarterly achievements and manager feedback |
| `GET` | `/api/analytics` | Employee, manager, and admin analytics payloads |
| `GET` | `/api/notifications` | In-app notifications with email/Teams-ready architecture |
| `GET` | `/api/audit` | Searchable audit events |
| `GET` | `/api/reports/export` | CSV, Excel-compatible, and PDF export endpoint |
| `POST` | `/api/demo/reset` | Demo reset payload |

## Deployment

### Vercel

1. Set `DATABASE_URL`, `JWT_SECRET`, and `NEXT_PUBLIC_APP_URL`.
2. Run build command: `npm run build`.
3. Run seed from a secure one-off job: `npm run db:seed`.

### Railway / Render

1. Provision PostgreSQL.
2. Set environment variables from `.env.example`.
3. Build with `npm install && npm run build`.
4. Start with `npm run start`.

### Docker

```bash
docker compose up --build
```

## Architecture

```mermaid
flowchart LR
  U["Employee / Manager / HR"] --> UI["Next.js App Router UI"]
  UI --> Store["Zustand Demo Session"]
  UI --> API["Next.js REST API Routes"]
  API --> Auth["JWT + RBAC Guards"]
  API --> Validation["Zod Validation"]
  API --> Prisma["Prisma ORM"]
  Prisma --> DB["PostgreSQL"]
  API --> Export["CSV / Excel / PDF-ready Reporting"]
  API --> Notify["In-app, Email-ready, Teams-ready Notifications"]
```

## ER Diagram

```mermaid
erDiagram
  Department ||--o{ Team : has
  Department ||--o{ User : employs
  Team ||--o{ User : contains
  User ||--o{ Goal : owns
  User ||--o{ Notification : receives
  User ||--o{ AuditLog : acts
  User ||--o{ Escalation : triggers
  SharedGoal ||--o{ SharedGoalAssignment : assigns
  SharedGoal ||--o{ Goal : syncs
  Goal ||--o{ CheckIn : has
  Goal ||--o{ GoalUpdate : records
  Goal ||--o{ Comment : discusses
  Goal ||--o{ Attachment : includes
  Goal ||--o{ AuditLog : tracks
```

## Hackathon Demo Flow

1. Login as Employee and show goal creation, AI clarity score, duplicate detection, shared-goal lock, and weightage validation.
2. Switch to Manager and approve a submitted sheet, showing comments, inline edits, and audit capture.
3. Open Check-ins to demonstrate Q1-Q4 achievements, confidence, blockers, and manager feedback.
4. Open Analytics for trend charts, heatmap, radar chart, and department/team comparisons.
5. Switch to Admin for unlock governance, escalation rules, hierarchy management, audit search, and report exports.
