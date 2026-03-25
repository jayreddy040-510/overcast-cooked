"use client";

import { Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { RoomClient } from "@/components/RoomClient";
import { isCohortId } from "@/lib/cohorts";

function RoomInner() {
  const params = useParams();
  const searchParams = useSearchParams();
  const raw = params.cohortId;
  const cohortId = Number(Array.isArray(raw) ? raw[0] : raw);
  const modeParam = searchParams.get("mode");
  const mode = modeParam === "instructor" ? "instructor" : "student";

  if (!isCohortId(cohortId)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black p-8 text-red-400">
        Invalid cohort. Use /room/1 … /room/6.
      </div>
    );
  }

  return <RoomClient cohortId={cohortId} mode={mode} />;
}

export default function RoomPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-black text-zinc-500">
          Loading…
        </div>
      }
    >
      <RoomInner />
    </Suspense>
  );
}
