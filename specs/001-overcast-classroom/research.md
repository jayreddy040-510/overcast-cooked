# Research: Overcast Classroom (Daily + Next.js)

## 1. Real-time video: Daily (daily-js + daily-react)

**Decision:** Use **Daily** (`@daily-co/daily-js`, `@daily-co/daily-react`) with **`jotai`** as required by daily-react, per official install guidance.

**Rationale:**

- Matches product FR-010 (multi-participant live A/V in a room).
- `DailyProvider` + hooks (`useDaily`, `useParticipantIds`, `useParticipantProperty`, etc.) align with React 19 / Next.js App Router client components for call UI.
- Documented references: [daily-react llms.txt](https://context7.com/daily-co/daily-react/llms.txt), [daily-js llms.txt](https://context7.com/daily-co/daily-js/llms.txt).

**Alternatives considered:**

- Raw `daily-js` only — more boilerplate; daily-react reduces glue for participants and tracks.
- Other WebRTC CPaaS — out of scope per stakeholder direction.

## 2. Room URLs and no database

**Decision:** Map **Cohort 1…6** to **six Daily room URLs** supplied via **environment variables** (e.g. `DAILY_ROOM_COHORT_1` … `DAILY_ROOM_COHORT_6`). No database in v1.

**Rationale:** Spec assumption + explicit request for local runs with predefined URLs.

**Alternatives:** DB-backed room registry — deferred.

## 3. Meeting tokens (Vercel serverless)

**Decision:** Add a **Route Handler** (e.g. `app/api/daily-token/route.ts`) that returns a short-lived **meeting token** from Daily’s REST API using `DAILY_API_KEY`, scoped per request (e.g. cohort id + role hint for instructor UI). Client calls this before `join` when tokens are required for the room.

**Rationale:**

- Private or token-required rooms need server-side key; API key must not ship to the browser.
- Vercel serverless fits “no DB” and keeps secrets in env.

**Alternatives:**

- Public rooms only — simpler but limits moderation features; may not match mute-participant needs for hosts.
- Long-lived embed tokens in client — rejected (secret exposure).

**Open configuration:** If a room is fully open (no token), client can join with URL only; token route returns 404 or is skipped—document in `quickstart.md`.

## 4. Instructor mute vs UI-only mode

**Decision:** Map **Instructor** UI to Daily **host/owner** capabilities where the API allows (e.g. remote mute via `daily-js` participant methods after join). Use meeting tokens that grant **owner** only when `mode=instructor` was selected on the lobby (query/body to token API—**trusted local demo only**; matches spec “no auth” caveat).

**Rationale:** FR-013 requires mute to affect participants when connected; host-capable token is the standard Daily pattern.

**Alternatives:** Fake mute (UI only) — fails FR-013.

## 5. Breakout (minimal acknowledgment)

**Decision:** Implement **start breakout rooms** with **`sendAppMessage`** (or session event) + **visible acknowledgment** (toast/banner). No separate Daily rooms or breakout assignment (per FR-013).

**Rationale:** Clarification Option C.

## 6. Capacity (10 participants)

**Decision:** Enforce **max participants** primarily via **Daily room settings** in the dashboard (or room creation API) set to **10**; surface “session full” using Daily join error / `error` events (FR-012).

**Rationale:** Spec cap; avoids custom counting before join when Daily enforces.

## 7. CSP / daily-js

**Decision:** Prefer **`dailyConfig.avoidEval: true`** (or default) and allowlist `https://*.daily.co` in CSP when tightening security (see daily-js README notes).

**Rationale:** Production hardening; can follow in a later pass if default app CSP is permissive.

## 8. Styling

**Decision:** **Tailwind CSS v4** (already in repo) with a **design token layer** in `app/globals.css` or `tailwind` theme: background **black**, accent **teal** `#00FFD1`, secondary **amber/orange** `#FFBD17`, body **white/gray**, uppercase display headings, grid layouts—aligned with provided “Overclock-style” brief (Overcast branding in copy).

**Rationale:** Single codebase; no extra CSS framework.

---

## Summary table

| Topic | Choice |
|-------|--------|
| Video SDK | `@daily-co/daily-react` + `@daily-co/daily-js` + `jotai` |
| Room config | Env-based URLs per cohort, no DB |
| Server | Next.js on Vercel + Route Handlers for tokens |
| Instructor mute | Host-capable meeting token path (demo-trusted) |
| Breakout | App message + UI acknowledgment |
| Cap | 10 — Daily room + error handling |
