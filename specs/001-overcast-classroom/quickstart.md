# Quickstart: Overcast Classroom (local)

## Prerequisites

- Node.js compatible with Next.js 16
- A [Daily](https://www.daily.co/) account and **six** Daily rooms (or one room reused for testing with caution)
- Optional: `DAILY_API_KEY` for **meeting tokens** (recommended for host features)

## Environment variables

Create `.env.local` in the repo root (never commit):

```bash
# Required: one HTTPS Daily room URL per cohort (example names)
DAILY_ROOM_COHORT_1=https://yourdomain.daily.co/cohort-1
DAILY_ROOM_COHORT_2=https://yourdomain.daily.co/cohort-2
DAILY_ROOM_COHORT_3=https://yourdomain.daily.co/cohort-3
DAILY_ROOM_COHORT_4=https://yourdomain.daily.co/cohort-4
DAILY_ROOM_COHORT_5=https://yourdomain.daily.co/cohort-5
DAILY_ROOM_COHORT_6=https://yourdomain.daily.co/cohort-6

# Optional: server-side only — used by /api/daily-token (see plan)
DAILY_API_KEY=

# Optional: public site URL for Vercel (production)
# NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Set each Daily room’s **max participants** to **10** in the Daily dashboard to match FR-012.

## Install & run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verify flows

1. **Lobby:** Six cohort cards; toggle Students / Instructors.
2. **Student:** Enter a cohort → video area + description + Return to lobby.
3. **Instructor:** Toggle Instructor on lobby → enter cohort → control panel (mute + breakout acknowledgment).
4. **Mode lock:** In session, header toggle must not switch layout; Return to lobby → change mode → re-enter.

## Documentation links

- Daily React: `https://context7.com/daily-co/daily-react/llms.txt`
- Daily JS: `https://context7.com/daily-co/daily-js/llms.txt`

## Troubleshooting

| Issue | Check |
|-------|--------|
| Black video | Browser permissions (camera/mic); HTTPS or localhost |
| Cannot mute others | Token must grant owner/host; token route + `DAILY_API_KEY` |
| Join fails at 10 users | Expected per FR-012; show “session full” from Daily error |
