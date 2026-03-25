# Implementation Plan: Overcast Classroom Lobby & Live Sessions

**Branch**: `001-overcast-classroom` | **Date**: 2026-03-25 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-overcast-classroom/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Build **Overcast**: a **Next.js** web app with a **six-cohort lobby**, **Student / Instructor** mode (selected on the lobby only), and **Daily**-powered **multi-participant video** per cohort (up to **10** participants). **Instructor** view adds a **control panel**: **mute** participants via Daily host capabilities, **start breakout** as **app-message + UI acknowledgment** only (FR-013). **No database**; **six predefined Daily room URLs** from environment variables. **Vercel** deployment with **serverless Route Handlers** for **meeting tokens** (`DAILY_API_KEY` server-side). UI: **black / neon teal / orange** futuristic minimal aesthetic (see `research.md`).

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js (LTS) for tooling, Next.js 16.x (App Router)

**Primary Dependencies**: `next`, `react`, `react-dom`, `tailwindcss` v4, `@daily-co/daily-react`, `@daily-co/daily-js`, `jotai`

**Storage**: None for v1 (no database). Configuration via **environment variables** and static **cohort map** in code.

**Testing**: `npm run lint`; manual E2E of flows per `quickstart.md`; optional Playwright later (not blocking).

**Target Platform**: Modern browsers (Chrome, Safari, Firefox, Edge); responsive web; primary validation on desktop.

**Project Type**: Web application (single Next.js app)

**Performance Goals**: Join-to-video under **10s** user-perceived for typical conditions (SC-003); smooth UI at 10 participants per Daily guidance.

**Constraints**: No auth (FR-011); mode locked in-session (FR-003); breakout = acknowledgment only (FR-013); capacity **10** (FR-012); Daily room URLs from env; API keys only on server.

**Scale/Scope**: Six fixed cohorts; **10** concurrent participants per cohort; six Daily rooms.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Aligned with `.specify/memory/constitution.md` (Overcast Cooked):

- **Spec-driven**: Spec + clarifications + `research.md` define scope; FR-001–FR-013 mapped in plan.
- **Next.js docs**: Implementation uses App Router client components for Daily (`DailyProvider`, hooks); consult `node_modules/next/dist/docs/` for `"use client"`, layouts, and Route Handlers.
- **TypeScript & lint**: All new code TypeScript; `npm run lint` clean.
- **Build**: `npm run build` must pass after dependencies added.
- **Scoped change**: Feature confined to Overcast UI + Daily integration + token API; no unrelated refactors.
- **Clarity & lean files**: Prefer **co-located** `components/`, single `lib/cohorts.ts`, `lib/overcast-ui.ts` until size forces split; **comment** non-obvious Daily and token flows for newcomers.

**Post-design (Phase 1) re-check:** Gates above still satisfied; contracts are minimal and testable.

## Project Structure

### Documentation (this feature)

```text
specs/001-overcast-classroom/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── app-messages.md
│   └── daily-token-api.md
├── functional-design-wireframe.png
└── spec.md
```

### Source Code (repository root)

```text
app/
├── layout.tsx              # Root layout, fonts, global styles / Tailwind
├── globals.css             # Design tokens (black, teal, orange)
├── page.tsx                # Lobby (six cohorts, mode toggle)
│   └── room/
│       └── [cohortId]/
│           └── page.tsx    # Class session (client: DailyProvider, video, controls)
├── api/
│   └── daily-token/
│       └── route.ts        # POST — Daily meeting token (Vercel serverless)
components/
├── Header.tsx              # Overcast brand, mode toggle (props: disabled in session)
├── Footer.tsx              # Powered by Overclock Accelerator
├── Lobby.tsx               # Grid of cohort cards
├── ClassSession.tsx        # Video tiles, description, return CTA
└── InstructorPanel.tsx     # Mute UI, breakout button → app message + toast
lib/
├── cohorts.ts              # Cohort 1–6 → env room URLs
└── daily-theme.ts          # Optional: shared Daily + UI helpers
```

**Structure Decision:** `app/page.tsx` = lobby; `app/room/[cohortId]/page.tsx` = class session so Daily mounts only when entering a room. **Single `DailyProvider` per class page** with `url` from `getCohortRoomUrl(cohortId)`. Keeps files few and routes clear.

## Complexity Tracking

> No constitution violations requiring justification. Daily + token API are required for FR-010 and host mute (FR-013).

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Phase 0 & Phase 1 outputs (this command)

| Artifact | Path |
|----------|------|
| Research | [research.md](./research.md) |
| Data model | [data-model.md](./data-model.md) |
| Quickstart | [quickstart.md](./quickstart.md) |
| Contracts | [contracts/](./contracts/) |

## Agent context

Run: `.specify/scripts/bash/update-agent-context.sh cursor-agent` after this plan is saved (updates Cursor agent stack from plan).

## Next steps

- `/speckit.tasks` — break into implementation tasks.
- Implement: install Daily packages, env sample, lobby + room pages, token route, instructor panel, Tailwind theme.
