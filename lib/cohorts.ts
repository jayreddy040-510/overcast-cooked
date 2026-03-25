/**
 * Six fixed cohorts — room URLs from env (see .env.example).
 * NEXT_PUBLIC_* is required so the client can read URLs for navigation and join.
 */
export const COHORT_COUNT = 6;

export type CohortId = 1 | 2 | 3 | 4 | 5 | 6;

export function isCohortId(n: number): n is CohortId {
  return Number.isInteger(n) && n >= 1 && n <= COHORT_COUNT;
}

export function getCohortLabel(id: number): string {
  return `Cohort ${id}`;
}

/**
 * Room URLs per cohort. Each `NEXT_PUBLIC_*` name MUST be written literally so
 * Next.js can inline values at build time. Dynamic `process.env[variable + id]`
 * does not work in the browser bundle and causes hydration mismatches.
 */
const COHORT_ROOM_URLS: Record<CohortId, string | undefined> = {
  1: process.env.NEXT_PUBLIC_DAILY_ROOM_COHORT_1,
  2: process.env.NEXT_PUBLIC_DAILY_ROOM_COHORT_2,
  3: process.env.NEXT_PUBLIC_DAILY_ROOM_COHORT_3,
  4: process.env.NEXT_PUBLIC_DAILY_ROOM_COHORT_4,
  5: process.env.NEXT_PUBLIC_DAILY_ROOM_COHORT_5,
  6: process.env.NEXT_PUBLIC_DAILY_ROOM_COHORT_6,
};

/** Room URL for a cohort, or undefined if env not set. */
export function getCohortRoomUrl(cohortId: number): string | undefined {
  if (!isCohortId(cohortId)) return undefined;
  const v = COHORT_ROOM_URLS[cohortId];
  return typeof v === "string" && v.length > 0 ? v : undefined;
}
