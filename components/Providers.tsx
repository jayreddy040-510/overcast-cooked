"use client";

import { Provider as JotaiProvider } from "jotai";

/**
 * Global Jotai store for @daily-co/daily-react (required peer).
 * DailyProvider is mounted per room in RoomClient, not here.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <JotaiProvider>{children}</JotaiProvider>;
}
