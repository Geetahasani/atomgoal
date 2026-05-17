# AtomGoal API Documentation

All protected routes require the `atomgoal_session` JWT cookie. Role checks are handled in `lib/auth.ts`.

## Authentication

### `POST /api/auth/login`

Request:

```json
{
  "email": "employee@demo.com",
  "password": "AtomQuest@123"
}
```

Response:

```json
{
  "data": {
    "user": {
      "id": "usr_employee",
      "email": "employee@demo.com",
      "name": "Meera Iyer",
      "role": "EMPLOYEE"
    }
  }
}
```

## Goals

### `GET /api/goals?status=APPROVED&page=1&pageSize=10`

Returns paginated goals. Supports status filtering and is ready for Prisma-backed sorting/filtering.

### `POST /api/goals`

Validates a complete goal sheet:

- maximum 8 goals
- each goal minimum 10% weightage
- total weightage exactly 100%
- title, description, thrust area, UoM, target, and deadline required

## Approvals

### `GET /api/approvals`

Manager/Admin only. Returns approval queue and recent approval history.

### `POST /api/approvals`

Request:

```json
{
  "goalId": "goal_1",
  "action": "APPROVE",
  "comment": "Approved with evidence review."
}
```

Actions: `APPROVE`, `REJECT`, `REQUEST_REVISION`, `INLINE_EDIT`.

## Check-ins

### `POST /api/checkins`

Runs the progress calculation engine based on UoM.

```json
{
  "goalId": "goal_1",
  "quarter": 4,
  "achievement": 92,
  "status": "ON_TRACK",
  "confidence": 88,
  "blockers": "Dependency resolved"
}
```

## Reports

### `GET /api/reports/export?type=planned-vs-actual`

Supported types:

- `planned-vs-actual`
- `department`
- `audit`

Supported formats:

- `format=csv`
- `format=xls`
- `format=pdf`
