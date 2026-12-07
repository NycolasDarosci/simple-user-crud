# Users CRUD API

A clean, minimal Users CRUD REST API built with **Node.js**, **TypeScript**, **Express 5**, **Prisma**, **Zod**, **PostgreSQL**, and **Docker Compose**.

## Prerequisites

- Node.js 22+
- Docker & Docker Compose

## Quick Start

### Option 1 — Hybrid Local Dev (DB in Docker + Local Hot Reload)

```bash
cp .env.example .env
npm install
npm run dev:docker
```

This starts PostgreSQL in Docker, waits until it is healthy, applies migrations, and launches the Express API locally with hot reload at `http://localhost:3000`.

### Option 2 — Full Stack in Docker

```bash
npm run docker:up
```

Builds the production multi-stage image, starts PostgreSQL and the API container, applies migrations automatically on boot, and exposes the API at `http://localhost:3000`.

## Scripts (`package.json`)

| Script | Description |
| --- | --- |
| `npm run dev` | Start Express locally with `tsx watch` |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled production build |
| `npm run typecheck` | Run TypeScript type check without emitting files |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Create and apply a new dev migration |
| `npm run db:migrate:deploy` | Apply pending migrations |
| `npm run db:push` | Push schema directly to PostgreSQL without migrations |
| `npm run db:studio` | Open Prisma Studio |
| `npm run docker:db:up` | Start PostgreSQL container and wait until healthy |
| `npm run docker:db:down` | Stop PostgreSQL container |
| `npm run docker:db:logs` | Follow PostgreSQL logs |
| `npm run docker:db:reset` | Recreate containers & wipe Postgres volume cleanly |
| `npm run docker:up` | Build and start full stack (`db` + `app`) |
| `npm run docker:down` | Stop and remove all containers |
| `npm run docker:build` | Build the API Docker image |
| `npm run docker:logs` | Follow logs for all services |
| `npm run dev:docker` | Start DB + apply migrations + launch local dev server |

## API Endpoints

| Method | Endpoint | Description | Success Status |
| --- | --- | --- | --- |
| `GET` | `/health` | Verify API and PostgreSQL connectivity | `200` (`503` if DB unreachable) |
| `GET` | `/users` | List all users | `200` |
| `GET` | `/users/:id` | Get a user by UUID | `200` |
| `POST` | `/users` | Create a user (`name`, `email`, optional `isActive`) | `201` |
| `PUT` | `/users/:id` | Update any subset of `name`, `email`, `isActive` (at least one field required) | `200` |
| `DELETE` | `/users/:id` | Delete a user by UUID | `204` |

### Error Responses

- `400 Bad Request` — Zod validation error (with `details`), invalid UUID, or malformed JSON
- `404 Not Found` — User or route not found
- `409 Conflict` — Duplicate `email`
- `500 Internal Server Error` — Unexpected server error
