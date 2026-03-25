# Contract: POST `/api/daily-token` (Vercel serverless Route Handler)

Server-only: creates a Daily **meeting token** for joining a cohort room. Secrets stay on the server.

## Request

`POST` JSON body:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `cohortId` | number | yes | `1` … `6` |
| `mode` | `"student"` \| `"instructor"` | yes | UI mode from lobby; affects token properties where supported |

Optional:

| Field | Type | Description |
|-------|------|-------------|
| `userName` | string | Display name in Daily |

## Response

`200` JSON:

| Field | Type | Description |
|-------|------|-------------|
| `token` | string | JWT meeting token |
| `roomUrl` | string | Same as env-configured room URL for that cohort |

`4xx` / `5xx`: JSON `{ "error": string }` — client shows message and blocks join.

## Notes

- Implementation uses Daily REST **meeting-tokens** (or current equivalent) with `DAILY_API_KEY`.
- **Local demo trust:** `mode=instructor` may map to `is_owner: true` (or equivalent) so mute controls work—**not** a security boundary (spec: no auth).
