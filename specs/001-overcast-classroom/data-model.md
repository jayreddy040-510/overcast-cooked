# Data Model: Overcast Classroom (client + config)

No database. All persistent configuration is **environment variables** and static **TypeScript** maps checked into the repo (no secrets except in `.env.local`).

## Entities

### Cohort

| Field | Description |
|-------|-------------|
| `id` | `1` … `6` (fixed) |
| `label` | Display string, e.g. `"Cohort 1"` |
| `dailyRoomUrl` | Resolved from env `DAILY_ROOM_COHORT_{id}` (HTTPS Daily room URL) |

**Validation:** `dailyRoomUrl` MUST be a valid URL; missing env for a cohort → that card disabled or hidden in dev with console warning.

### ApplicationMode

| Value | Meaning |
|-------|---------|
| `student` | Lobby selection; class session without instructor panel |
| `instructor` | Lobby selection; class session with control panel |

**Storage:** React state + optional URL search param `?mode=student|instructor` for deep-linking; **authoritative selection on lobby** before entering room (spec FR-002, FR-003).

### ClassSession (runtime)

| Field | Description |
|-------|-------------|
| `cohortId` | `1`…`6` |
| `mode` | Snapshot of `ApplicationMode` **at entry** (cannot change until lobby) |
| `dailyRoomUrl` | Same as cohort’s URL |
| `joinError` | Optional user-facing message (capacity, permissions, network) |

### SessionParticipant (Daily mirror)

Not stored locally except through **Daily** hooks (`useParticipantIds`, etc.). Optional display fields:

| Field | Source |
|-------|--------|
| `sessionId` | Daily `session_id` |
| `userName` | `user_name` or `"Guest"` |
| `videoState` / `audioState` | Track states |

## State transitions

```
[Lobby] --select cohort--> [Joining Daily room]
[Joining] --joined--> [InClass session]
[InClass] --Return to lobby--> [Leave call] --> [Lobby]
```

Mode changes only on **lobby** (not in class).

## Configuration file shape (conceptual)

```ts
// lib/cohorts.ts — example shape
export const COHORT_COUNT = 6;
export function getCohortRoomUrl(cohortId: number): string | undefined;
```

## Out of scope

- User accounts, rosters, or server-side participant lists (spec: no auth).
