"use client";

import { DailyProvider } from "@daily-co/daily-react";
import { useEffect, useState } from "react";
import { ClassSession } from "@/components/ClassSession";
import { DailyJoin } from "@/components/DailyJoin";
import { Footer } from "@/components/Footer";
import { Header, type AppMode } from "@/components/Header";
import { getCohortRoomUrl } from "@/lib/cohorts";

type RoomClientProps = {
  cohortId: number;
  mode: AppMode;
};

/**
 * Fetches meeting token, mounts Daily for this cohort only, and wraps session UI.
 */
export function RoomClient({ cohortId, mode }: RoomClientProps) {
  const roomUrl = getCohortRoomUrl(cohortId);
  const [token, setToken] = useState<string | null | undefined>(undefined);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    if (!roomUrl) return;
    let cancelled = false;
    fetch("/api/daily-token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cohortId, mode }),
    })
      .then((r) => r.json())
      .then((d: { error?: string; token?: string | null }) => {
        if (cancelled) return;
        if (d.error) setFetchError(d.error);
        else setToken(d.token ?? null);
      })
      .catch((e: unknown) => {
        if (!cancelled) setFetchError(String(e));
      });
    return () => {
      cancelled = true;
    };
  }, [cohortId, mode, roomUrl]);

  let main: React.ReactNode;
  if (!roomUrl) {
    main = (
      <p className="flex flex-1 items-center justify-center p-8 text-center text-zinc-400">
        Set NEXT_PUBLIC_DAILY_ROOM_COHORT_{cohortId} in .env.local (see
        .env.example).
      </p>
    );
  } else if (fetchError) {
    main = (
      <p className="flex flex-1 items-center justify-center p-8 text-center text-red-300">
        {fetchError}
      </p>
    );
  } else if (token === undefined) {
    main = (
      <p className="flex flex-1 items-center justify-center p-8 text-center text-zinc-400">
        Preparing room…
      </p>
    );
  } else {
    const userName = mode === "instructor" ? "Instructor" : "Student";
    main = (
      <DailyProvider
        subscribeToTracksAutomatically
        userName={userName}
      >
        <DailyJoin
          roomUrl={roomUrl}
          token={token ?? undefined}
          userName={userName}
        />
        <ClassSession cohortId={cohortId} mode={mode} />
      </DailyProvider>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Header mode={mode} onModeChange={() => {}} modeToggleDisabled />
      <main className="flex min-h-0 flex-1 flex-col">{main}</main>
      <Footer />
    </div>
  );
}
