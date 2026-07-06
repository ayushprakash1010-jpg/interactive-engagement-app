# Scaling guide

Architecture, tuning knobs, and load-test results for the IEP real-time backend.

---

## Architecture overview

```
            ┌─────────────────────────────────────────┐
            │              Fly.io (api)                │
            │  ┌─────────────┐   ┌─────────────┐      │
Browser ──▶ │  │  API inst 1  │   │  API inst 2  │ ──▶ MongoDB Atlas
            │  └──────┬──────┘   └──────┬──────┘      │
            └─────────┼────────────────┼──────────────┘
                      │   Redis pub/sub │
                      └──────┬─────────┘
                         ┌───┴────┐
                         │ Redis  │  (Fly Redis / Upstash)
                         └────────┘
```

Every API machine registers with the same Redis pub/sub channel via
`@socket.io/redis-adapter`. A broadcast on any instance fans out to all
connected sockets across all machines automatically.

---

## Knobs

| Env var | Default | Purpose |
|---|---|---|
| `EVENT_MAX_CONNECTIONS` | `12000` | Per-event participant ceiling (DoS guard) |
| `SOCKET_MAX_BUFFER_KB` | `64` | Max incoming Socket.IO frame size |
| `RATE_LIMIT_MAX` | `100` | Max socket actions per participant per window |
| `RATE_LIMIT_WINDOW` | `60` | Rate-limit window in seconds |
| `ARCHIVE_AFTER_DAYS` | `30` | Days after an event ends before responses are archived |
| `ARCHIVE_DRY_RUN` | `false` | Dry-run the archival job (logs only, no writes) |

### Socket.IO transport tuning (in `redis-io.adapter.ts`)

| Option | Value | Rationale |
|---|---|---|
| `pingInterval` | `20 000 ms` | 20 s between heartbeats (default 25 s) |
| `pingTimeout` | `10 000 ms` | Connection dropped after 10 s no pong (default 20 s) |
| `maxHttpBufferSize` | `SOCKET_MAX_BUFFER_KB × 1024` | Prevents OOM from oversized frames |

At 10k clients the default 45 s dead-connection window wastes ~45k fd-slots/
second. The tuned 30 s window reclaims them faster.

### Broadcast batching

Poll and word-cloud tally broadcasts are **debounced by 250 ms**. Under high
write load this coalesces many individual responses into a single broadcast,
reducing message fan-out significantly.

If p95 rises above 500 ms during a 10k run, raise the debounce to 400–500 ms:

```ts
// realtime.gateway.ts
}, 250);  // ← raise to 400 or 500 under load
```

---

## MongoDB index inventory

| Collection | Index | Purpose |
|---|---|---|
| `events` | `{ eventCode: 1 }` unique | Join-code lookup |
| `events` | `{ hostId: 1, createdAt: -1 }` | Host event listing |
| `participants` | `{ eventId: 1, anonId: 1 }` unique | Upsert / disconnect |
| `activities` | `{ eventId: 1, order: 1 }` | Activity listing |
| `activities` | `{ eventId: 1, status: 1 }` | Live-activity snapshot |
| `questions` | `{ eventId: 1, status: 1 }` | Q&A panel |
| `questions` | `{ eventId: 1, voteCount: -1 }` | Sorted Q&A |
| `responses` | `{ eventId: 1, activityId: 1 }` | Analytics join |
| `responses` | `{ activityId: 1, participantAnonId: 1 }` unique | One-response-per-participant |
| `responses` | `{ activityId: 1, isCorrect: 1 }` *(Sprint 8)* | Quiz leaderboard |
| `responses` | `{ eventId: 1, createdAt: -1 }` *(Sprint 8)* | Analytics time-range |

---

## Archival job

Responses for events that ended more than `ARCHIVE_AFTER_DAYS` ago are moved
to the `responses_archive` cold collection by the nightly cron (03:00).

**Two-phase approach:** copy → verify count → delete.
A crash between copy and delete leaves harmless duplicates in the archive
but **never loses data**.

To trigger manually (e.g., for testing):

```ts
// Inject ArchivalService and call:
await archivalService.archiveEndedEvents();
```

Dry-run first:

```bash
ARCHIVE_DRY_RUN=true pnpm --filter @iep/api start:dev
# Watch logs for "Archival DRY-RUN:" lines — no data is touched.
```

---

## Load-test procedure

### Prerequisites

```bash
npm i -g artillery artillery-engine-socketio-v3
ulimit -n 65535   # mandatory for 10k+ sockets on Linux/macOS
```

### Sprint 7 baseline (1k concurrent)

```bash
EVENT_CODE=ABC234 ACTIVITY_ID=<id> SOCKET_URL=https://api.staging.example.com \
artillery run load/artillery/socket-load.yml
```

### Sprint 8 target (10k concurrent)

```bash
EVENT_CODE=ABC234 ACTIVITY_ID=<id> SOCKET_URL=https://api.staging.example.com \
artillery run load/artillery/socket-load-10k.yml
```

### HTTP surface (k6)

```bash
# 10k VU run (default)
API_URL=https://api.staging.example.com k6 run load/k6/http-smoke.js

# Quick 1k smoke
SCENARIO=1k API_URL=https://api.staging.example.com k6 run load/k6/http-smoke.js
```

---

## Load-test results

> **TODO:** Run the 10k Artillery test against staging with 2 Fly machines and
> record results here. Include p50/p95/p99 latency, error rate, and any tuning
> changes made.

| Date | Scenario | Machines | p50 | p95 | p99 | Error rate | Notes |
|---|---|---|---|---|---|---|---|
| — | Sprint 7 baseline | 1 | — | < 1 s | — | < 1 % | MVP target met |
| — | Sprint 8 10k | TBD | — | TBD | — | — | Run after Fly scale-out |

---

## Scaling steps (production)

1. Confirm `quizRuntimeByActivityId` / `pollRuntimeByActivityId` are migrated
   to Redis (Sprint 8 Phase 3) before adding a second Fly machine.
2. Scale: `flyctl scale count 2 --app iep-api`
3. Run the 10k Artillery test against staging.
4. Record results above.
5. If p95 > 500 ms, tune the broadcast debounce window.
6. If MongoDB query times spike, check Atlas performance advisor for new index suggestions.

> See [runbook.md](./runbook.md) for incident response procedures.
