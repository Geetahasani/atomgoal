# Deployment Guide

## Required Environment Variables

```bash
DATABASE_URL=
JWT_SECRET=
NEXT_PUBLIC_APP_URL=
DEMO_RESET_TOKEN=
```

## Production Checklist

- Use a long random `JWT_SECRET`.
- Run `npm run db:push` or `prisma migrate deploy` against production PostgreSQL.
- Run `npm run db:seed` only for demo environments.
- Configure HTTPS-only cookies in production.
- Replace demo login cards with Microsoft Entra ID when enabling real SSO.
- Add API gateway or middleware rate limiting for public deployments.

## Vercel

Use `npm run build`. The application is App Router native and Vercel-compatible.

## Railway / Render

Provision PostgreSQL, set the environment variables, build with `npm run build`, and start with `npm run start`.

## Docker

`docker-compose.yml` includes PostgreSQL and the web app.

```bash
docker compose up --build
```
