---
description: "Task list for Overcast Classroom (001-overcast-classroom)"
---

# Tasks: Overcast Classroom Lobby & Live Sessions

**Input**: Design documents from `/Users/jayreddy/overcast-cooked/specs/001-overcast-classroom/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Not requested in spec; validation via `npm run lint`, `npm run build`, and [quickstart.md](./quickstart.md) manual flows.

**Organization**: Phases follow user story priority (P1 → P2 → P3); paths are under repo root `/Users/jayreddy/overcast-cooked/`.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no blocking dependency on incomplete sibling)
- **[Story]**: [US1], [US2], [US3] for user story phases only

## Path Conventions

Next.js App Router: `app/`, `components/`, `lib/` at repository root per [plan.md](./plan.md).

Constitution: stay within spec; prefer lean files; run `npm run lint` and `npm run build` before done.

---

## Phase 1: Setup (shared infrastructure)

**Purpose**: Dependencies and design tokens for the futuristic black / teal / orange UI.

- [x] T001 Install Daily stack: run `npm install @daily-co/daily-react @daily-co/daily-js jotai` in `/Users/jayreddy/overcast-cooked/`
- [x] T002 Add `/Users/jayreddy/overcast-cooked/.env.example` with `DAILY_ROOM_COHORT_1` … `DAILY_ROOM_COHORT_6` and optional `DAILY_API_KEY` (document copy from [quickstart.md](./quickstart.md))
- [x] T003 [P] Add design tokens to `/Users/jayreddy/overcast-cooked/app/globals.css` (black background, teal `#00FFD1`, orange `#FFBD17`, white/gray body) and wire into Tailwind `@theme` or CSS variables as appropriate

---

## Phase 2: Foundational (blocking — complete before user stories)

**Purpose**: Cohort config, meeting-token API, global providers, shell chrome. **No user story work until this phase is done.**

- [x] T004 Implement `/Users/jayreddy/overcast-cooked/lib/cohorts.ts` — `COHORT_COUNT`, labels, `getCohortRoomUrl(cohortId)` reading `process.env.NEXT_PUBLIC_DAILY_ROOM_COHORT_*` or server-only env per [data-model.md](./data-model.md)
- [x] T005 Implement `/Users/jayreddy/overcast-cooked/app/api/daily-token/route.ts` — `POST` handler per [contracts/daily-token-api.md](./contracts/daily-token-api.md) using `DAILY_API_KEY` and Daily REST meeting-tokens; map `mode` to host-capable token for instructor (local-trust demo)
- [x] T006 Add `/Users/jayreddy/overcast-cooked/components/Providers.tsx` (`"use client"`) exporting a wrapper with `jotai` `Provider` for children; import in `/Users/jayreddy/overcast-cooked/app/layout.tsx`
- [x] T007 [P] Implement `/Users/jayreddy/overcast-cooked/components/Header.tsx` — Overcast title, **Students** / **Instructors** segmented control, optional `modeToggleDisabled` prop for in-session (FR-003)
- [x] T008 [P] Implement `/Users/jayreddy/overcast-cooked/components/Footer.tsx` — “Powered by the Overclock Accelerator” (FR-009)

**Checkpoint**: Cohort URLs resolve; token route returns 200 when configured; layout wraps Providers + can render Header/Footer.

---

## Phase 3: User Story 1 — Join a cohort as a student (Priority: P1)

**Goal**: Main lobby with six cohorts; enter class session with live Daily video; return to lobby (FR-001, FR-004, FR-008, FR-010, FR-012).

**Independent Test**: From lobby in Student mode, open a cohort, see video area and session chrome, return to lobby; join error states if room full (spec edge cases).

### Implementation

- [x] T009 [US1] Implement `/Users/jayreddy/overcast-cooked/components/Lobby.tsx` — grid of six cohort cards (Cohort 1…6), navigate to `/room/[cohortId]?mode=student|instructor` matching selected lobby mode
- [x] T010 [US1] Implement `/Users/jayreddy/overcast-cooked/app/page.tsx` — compose `Header`, `Lobby`, `Footer`; hold `ApplicationMode` state (student/instructor) only on lobby; pass `modeToggleDisabled={false}`
- [x] T011 [US1] Implement `/Users/jayreddy/overcast-cooked/app/room/[cohortId]/page.tsx` — `"use client"`; validate `cohortId` 1–6; fetch token from `/api/daily-token`; wrap subtree in `DailyProvider` with room URL + token; call `join()` via `useDaily` or equivalent; leave call on unmount when returning to lobby
- [x] T012 [US1] Implement `/Users/jayreddy/overcast-cooked/components/ClassSession.tsx` — student layout: main video region using Daily participant video components or `daily-react` patterns, placeholder description text, **Return to Main Lobby** button → `router.push('/')` and destroy/join cleanup
- [x] T013 [US1] Handle Daily join errors in `/Users/jayreddy/overcast-cooked/app/room/[cohortId]/page.tsx` — show user-visible message for capacity/network (FR-012, spec edge cases)

**Checkpoint**: MVP — lobby ↔ student classroom with real Daily media.

---

## Phase 4: User Story 2 — Instructor controls (Priority: P2)

**Goal**: Instructor mode shows control panel; mute affects remotes; breakout sends app message + acknowledgment (FR-006, FR-013).

**Independent Test**: Enter as instructor; see panel; mute alters remote audio when others present; breakout shows toast/banner; student mode hides panel.

### Implementation

- [x] T014 [US2] Branch `/Users/jayreddy/overcast-cooked/app/room/[cohortId]/page.tsx` (or `ClassSession.tsx`) — read `mode` from `useSearchParams()`; render instructor layout + panel only when `mode=instructor`
- [x] T015 [US2] Implement `/Users/jayreddy/overcast-cooked/components/InstructorPanel.tsx` — list remote participants (`useParticipantIds`); mute buttons calling Daily `updateParticipant` / audio off per daily-js; ensure host token from T005 path
- [x] T016 [US2] Wire **Start breakout rooms** in `/Users/jayreddy/overcast-cooked/components/InstructorPanel.tsx` — `sendAppMessage` payload per [contracts/app-messages.md](./contracts/app-messages.md); subscribe in same component or `ClassSession.tsx` and show toast/banner acknowledgment for all clients (FR-013)

**Checkpoint**: Instructor demo path matches spec FR-013 (breakout = acknowledgment only).

---

## Phase 5: User Story 3 — Global layout & mode lock in session (Priority: P3)

**Goal**: Header/footer on lobby and room; mode toggle disabled or no-op in session (FR-003, US3 acceptance 4).

**Independent Test**: In `/room/...`, header toggle does not change student/instructor layout until user returns to lobby and selects mode again.

### Implementation

- [x] T017 [US3] Update `/Users/jayreddy/overcast-cooked/app/room/[cohortId]/page.tsx` to render `Header` with `modeToggleDisabled={true}` (or equivalent) and current mode from query for display only; ensure toggle does not update React state that changes `ClassSession` layout mid-session

**Checkpoint**: Mode lock behavior matches clarifications and FR-003.

---

## Phase 6: Polish & cross-cutting

**Purpose**: Quality gates and doc validation.

- [x] T018 Run `npm run lint` and `npm run build` in `/Users/jayreddy/overcast-cooked/` and fix any issues introduced by the feature
- [x] T019 Manually execute flows in `/Users/jayreddy/overcast-cooked/specs/001-overcast-classroom/quickstart.md` (lobby, student, instructor, return, capacity messaging if testable)

---

## Dependencies & execution order

### Phase dependencies

- **Phase 1** → **Phase 2** → **Phase 3 (US1)** → **Phase 4 (US2)** → **Phase 5 (US3)** → **Phase 6**
- **US2** depends on **US1** (shared `ClassSession` / room page)
- **US3** depends on **US1** (Header on room page); can complete after US2 or in parallel once US1 room shell exists (T017 logically after T011–T012)

### User story order

1. **US1 (P1)** — MVP: lobby + student session + errors  
2. **US2 (P2)** — Instructor panel + mute + breakout acknowledgment  
3. **US3 (P3)** — Mode lock polish on room route  

### Parallel opportunities

- After **T004**: **T003** can complete alongside env work if not already done; **T007** and **T008** parallel (**T006** should exist before wiring layout with Providers).
- **T007** + **T008** parallel once Phase 2 started.

---

## Parallel example (Phase 2)

```bash
# After T004–T006 land, parallelize shell chrome:
Task: "T007 Header.tsx"
Task: "T008 Footer.tsx"
```

---

## Implementation strategy

### MVP first (User Story 1 only)

1. Complete Phase 1–2  
2. Complete Phase 3 (T009–T013)  
3. **STOP**: Run quickstart student path; demo lobby → room → lobby  

### Incremental delivery

1. Phase 1–2 → foundation  
2. Phase 3 → student classroom MVP  
3. Phase 4 → instructor value  
4. Phase 5 → spec compliance on mode lock  
5. Phase 6 → ship-ready lint/build  

---

## Notes

- Task IDs **T001–T019** are sequential; **[P]** and **[USn]** follow format rules for automation and tracking.
- If rooms are **open** (no token), adjust **T005** / **T011** to skip token fetch only when documented—host mute may still require tokens ([research.md](./research.md)).
