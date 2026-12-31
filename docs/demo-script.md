# Pulse project demo script

This is a presenter-ready walkthrough of the repository as it exists today. The main product is **Pulse**, a real-time audience-engagement platform for meetings, webinars, classrooms, and events. A host prepares an event and activities, participants join from a browser using a short code or QR, and a projector view shows live room results.

## Before the demo

### What you need

- Node.js 20+ and pnpm 10 (`corepack enable` if pnpm is not available).
- Docker Desktop running, with MongoDB and Redis reachable.
- Working Auth0 configuration for the host dashboard. The API requires `AUTH0_ISSUER_BASE_URL`, `AUTH0_AUDIENCE`, and `SESSION_SECRET`; the web app requires its Auth0 secret, issuer, client ID/secret, audience, and base URL. The API and web audiences must match.
- A Gemini API key only if you plan to demonstrate AI generation or AI summaries. Zoom, Teams, Google Meet, Google Slides, and PowerPoint credentials are optional integration configuration.

Copy the templates, then fill in the Auth0 values in `apps/api/.env` and `apps/web/.env.local` (the admin app uses `apps/admin/.env.local` if you demo it):

```powershell
Copy-Item apps/api/.env.example apps/api/.env
Copy-Item apps/web/.env.example apps/web/.env.local
Copy-Item apps/admin/.env.local.example apps/admin/.env.local
```

Start the documented Docker stack from the repo root:

```powershell
docker compose up --build
```

It runs the web app at `http://localhost:3000`, API at `http://localhost:4000`, MongoDB, and Redis. The separate admin Next app is **not** included in this compose stack; to include it in a local demo, use another terminal after configuring its env:

```powershell
pnpm --filter @iep/admin dev
```

Its dev URL is `http://localhost:3001`. A host login, valid Auth0 tenant, and accessible MongoDB/Redis are required for the actual create-and-run walkthrough. Check API readiness at `http://localhost:4000/ready` (MongoDB and Redis) and the home page at `http://localhost:3000` before presenting. `/live` checks only that the API process is up.

### Prepare your browser

1. Log in as a host and complete workspace onboarding if it appears.
2. Create one event ahead of time if you want to avoid typing during the demo; otherwise make it live as part of the script.
3. Use two browser windows: host dashboard and participant. Keep a third window available for the projector view. A private/incognito window is convenient for the participant so it has a separate anonymous participant ID.
4. Have a few ready-made sample answers/questions in mind. Do not rely on the landing page's animated product mockup or example counts as real data; it is a static showcase.

## Main demo (about 7–10 minutes)

### 1. Open with the problem and product (30 seconds)

**Show:** `http://localhost:3000`.

**Say:**

> “Pulse helps a presenter turn a one-way meeting into a two-way session. The host prepares interactive activities, attendees join from a link, code, or QR without making an account, and the responses appear live for the host and the room.”

Point briefly to the feature sections for polls, Q&A, quizzes, word clouds, feedback, surveys, analytics, and AI. Treat any motion-demo counters on the landing page as illustrative UI, not live session data.

### 2. Create an event (45–60 seconds)

**Do:** Sign in through the host CTA, then open **Events → Create event → Blank Event**. Enter:

- Name: `Product Strategy Town Hall`
- Description: `Quarterly priorities and audience questions`
- Leave participant names optional for the anonymous flow.

Choose **Create event**.

**Say:**

> “The event is the container for the session: it owns the join code, activities, audience responses, and eventual analytics. Hosts authenticate; participants do not need an account.”

If time is short, choose **Start from Template** and pick a relevant prebuilt event. Templates create the event and its activities together. The new-event screen also routes to **AI Studio** for AI-generated drafts, which requires a configured AI provider.

### 3. Add a poll (60 seconds)

**Do:** On the event page, open **Activities** and choose **New poll**. Use a clear prompt, for example `Which priority should we focus on this quarter?`, with three choices: `Customer experience`, `Reliability`, `New features`. Save it.

**Say:**

> “Activities are configured before they go live. The same event page can hold a poll, quiz, word cloud, feedback form, and survey. The host decides when each activity is launched.”

### 4. Open the projector and participant views (30 seconds)

**Do:** Click **Present** on the event page to open the projector view in a new tab. In the participant window, go to `/join`, enter the event's displayed six-character code, optionally enter a display name, and choose **Join session**. Leave the name blank to show the anonymous path.

**Say:**

> “People can scan the QR or enter this code. The participant view is a lightweight web page; there is no mobile app install or participant account step.”

The participant URL resolves to `/event/{CODE}` after the join step. In a local demo, keep both pages on the same machine/network; a phone cannot reach a laptop's `localhost` URL unless the app is exposed on the network and configured with that address.

### 5. Launch and answer the poll (60–90 seconds)

**Do:** Back in the host dashboard's Activities list, find the poll and choose **Launch**. In the participant window choose one answer and submit. Watch the host activity and projector view update. Close the poll from the host card when ready.

**Say:**

> “The launch is broadcast over Socket.IO. Votes are accepted by the API and the updated results are pushed back to the connected host, participants, and projector. The host can close the activity when the discussion is ready to move on.”

One activity runs at a time. If another is live, close it before launching the next one. Polls can have a duration or remain open until closed, depending on how the host configured the poll.

### 6. Show Q&A and moderation (60 seconds)

**Do:** From the participant page, submit a question such as `How will this affect existing customers?`. On the host page open **Q&A**; approve it and, if useful, mark/reply to it. Upvote an approved question from the participant page if you have a second participant window. Show the question on the projector if appropriate.

**Say:**

> “Q&A is part of the same live session. Attendees can send questions and upvote the ones they care about; the host has a moderation queue to approve or dismiss what appears to the room.”

If questions do not appear, check the Q&A tab and refresh neither window until the connection indicator is checked; the UI depends on the API/socket connection.

### 7. Show a second activity (optional, 60–90 seconds)

Pick one, create it in **Activities**, launch it, submit from the participant page, and show the projector rendering:

- **Word cloud:** ask `One word for how you want customers to feel`; submit a few different words (use multiple participant sessions for a fuller cloud).
- **Quiz:** create a short question with answer choices and a correct answer; launch and answer as a participant. Quiz questions are timed/configurable and results include a leaderboard.
- **Feedback:** collect rating/open-text feedback.
- **Survey:** create a short multi-question survey and submit it as a participant.

**Say:**

> “Different activity types use the same join flow, but give the host different ways to collect input. For a short demo, I’ll show one in depth; the others are available from this event’s activity builder.”

### 8. Review analytics (45–60 seconds)

**Do:** Open the event's **Analytics** page. Point out participation and per-activity summaries/timelines. Show the export action if it is enabled for the account. The page offers CSV/PDF export and an AI-generated session report; plan entitlements can gate exports, and AI reporting needs the Gemini configuration.

**Say:**

> “After the session, the host can review participation and activity results in one report, then export data for follow-up. The AI report is an optional summary on top of the recorded session data.”

You can end the session from the event header if you want to demonstrate the completed-event state. Analytics should be shown using actual responses gathered in this run, not fabricated counts.

### 9. Close (15 seconds)

**Say:**

> “The key flow is prepare, share, engage, and follow up. One host workspace controls the live session while anonymous attendees participate from any browser.”

## Short version (3 minutes)

1. Landing page: one-sentence product intro.
2. Create/open the prepared event and show its join code and QR.
3. Open `/join`, join as a participant, then launch and answer one poll.
4. Show the live result in the host/projector view.
5. Finish on the event analytics page.

## Optional AI Studio segment

Open **AI Studio**, describe a session (for example, “A 30-minute product roadmap town hall for enterprise customers”), generate the draft, inspect/edit the suggested activities, then save it as an event. The API uses Gemini; without `GEMINI_API_KEY`, keep this as a UI tour and do not promise generation will work. AI output is a draft that the host reviews before creating the event.

## Optional admin console segment

Run the separate admin app on port 3001 and sign in with an account that has admin/support access. The console includes workspace overview, users, organizations, events/live diagnostics, analytics, support inbox, AI operation logs, feature flags, audit logs, knowledge base, and integration management. Do not use a regular host login to promise admin access; permissions are role-gated.

## Architecture explanation if asked

> “The repository is a pnpm/Turborepo monorepo. `apps/web` is the Next.js host, participant, and projector UI. `apps/api` is a NestJS REST API plus Socket.IO real-time gateway. MongoDB stores users, events, activities, responses, questions, and analytics-related data. Redis supports the Socket.IO adapter and rate limiting. `packages/types` shares validated data/socket contracts between the browser and API.”

The API validates Auth0 JWTs for host routes. Participants use anonymous IDs and join events through the public event code flow. Socket.IO publishes live activity and response updates; Redis allows those broadcasts to reach connected clients across API instances.

## Demo recovery notes

- **Host cannot sign in / dashboard redirects:** Auth0 app callback/logout URLs and web/API audience/issuer values must match local URLs and each other. Re-check `.env.local` and `.env` and restart the relevant dev process after changes.
- **API fails on startup:** Auth0 issuer, audience, and `SESSION_SECRET` are required even if you're only trying to demo public pages. Also confirm MongoDB and Redis are reachable.
- **“Could not load events” or participant code not found:** check `http://localhost:4000/ready`, then confirm the web app is pointed at API port 4000 and the event creation succeeded.
- **No live update:** confirm both pages point to the same API/socket URL, their connection indicators show connected, and the participant joined the correct event code.
- **AI generation/report unavailable:** skip it and present the standard event/activity path. AI depends on Gemini credentials, provider availability, and configured rate limits.
- **No demo event to hand out:** create one before the meeting and keep the code/QR visible. Do not use a made-up code; the code must correspond to a real event in this API/database.

## Repo map for follow-up questions

- `apps/web/src/app/page.tsx` — landing page.
- `apps/web/src/app/dashboard/events/new/page.tsx` — blank/template/AI event entry paths.
- `apps/web/src/app/dashboard/events/[id]/page.tsx` — host event, activity builder, activity controls, and Q&A moderation.
- `apps/web/src/app/join` and `apps/web/src/app/event/[code]/page.tsx` — participant code/name entry and live participation.
- `apps/web/src/app/dashboard/events/[id]/present/page.tsx` and `apps/web/src/app/present/[code]/page.tsx` — projector views.
- `apps/web/src/app/dashboard/events/[id]/analytics/page.tsx` — analytics, exports, and AI report UI.
- `apps/api/src/realtime/realtime.gateway.ts` — Socket.IO room membership and real-time activity/respond/Q&A flow.
- `apps/api/src/events`, `activities`, `responses`, `questions`, and `analytics` — core API/domain modules.
- `apps/admin/src/app` — separate administrative portal.
- `packages/types/src` — shared event, activity, participant, response, question, and socket contracts.
- `docker-compose.yml`, `.env.example` files, and `docs/runbook.md` — local stack and operations reference.
