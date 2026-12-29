# Pulse

Live polls, quizzes, word clouds and Q&A for meetings, classrooms and events. People join from
their phones with a code, without an account, and the results appear on the big screen as they
answer.

**[Try it at questliv.com](https://questliv.com)**

<picture>
  <source media="(max-width: 640px) and (prefers-color-scheme:dark)" srcset="docs/images/pulse-narrow-dark.svg">
  <source media="(max-width: 640px)" srcset="docs/images/pulse-narrow-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/pulse-dark.svg">
  <img src="docs/images/pulse-light.svg" width="100%" alt="An audience seated in a fan. Votes leave the seats in bursts and meet at one point, which waits 250 milliseconds and then sends a single update to the screen, where three poll bars grow.">
</picture>

- **It runs where the meeting is.** Inside Zoom, Microsoft Teams and Google Meet, and beside
  PowerPoint and Google Slides.
- **It stays calm when a whole room votes.** The server waits for a pause of 250 milliseconds and
  then sends one update, not one for every vote.
- **The host stays in control.** Audience questions can wait for the host's approval before
  anyone else sees them.

In the code, Pulse goes by its working name, IEP (Interactive Engagement Platform).

## Stack

- **apps/web** — Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- **apps/api** — NestJS + Mongoose (MongoDB) + Socket.IO gateway with the Redis adapter
- **packages/types** — shared Zod schemas + inferred TypeScript types (`@iep/types`)
- **packages/config** — shared ESLint, Prettier, and tsconfig bases (`@iep/config`)
- Auth: **Auth0** (hosts only; guests join without an account)

## Prerequisites

- Node.js 20+
- pnpm 10 (`corepack enable`)
- Docker (for the full local stack)

## Getting started

```bash
pnpm install

# copy env templates and adjust as needed
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

# run both apps (web :3000, api :4000) — needs Mongo + Redis running
pnpm dev
```

`pnpm dev` expects MongoDB and Redis to be reachable. Start them (and the whole stack)
with Docker:

```bash
docker compose up
```

This brings up four services: `web`, `api`, `mongo`, and `redis`. The API's `/health` endpoint
reports whether MongoDB and Redis are reachable.

## Scripts (run from the repo root, delegated via Turborepo)

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `pnpm dev`        | Run all apps in watch mode                   |
| `pnpm build`      | Build every workspace                        |
| `pnpm lint`       | Lint every workspace                         |
| `pnpm typecheck`  | Type-check every workspace                   |
| `pnpm test`       | Run unit tests                               |
| `pnpm format`     | Format with Prettier                         |

## Repository layout

```
apps/
  web/      # Next.js — host, participant, projector views
  api/      # NestJS — REST + Socket.IO gateway + business logic
packages/
  types/    # @iep/types — shared Zod schemas + TS types + socket contract
  config/   # @iep/config — eslint, prettier, tsconfig bases
docker-compose.yml
turbo.json
pnpm-workspace.yaml
```
