"use client";

import Link from "next/link";
import { COHORT_COUNT, getCohortLabel } from "@/lib/cohorts";
import type { AppMode } from "@/components/Header";

type LobbyProps = {
  mode: AppMode;
};

export function Lobby({ mode }: LobbyProps) {
  const query = `mode=${mode}`;
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-4 py-10 md:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-center text-2xl font-bold uppercase tracking-[0.15em] text-white md:text-3xl">
        Join Your Cohort
      </h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: COHORT_COUNT }, (_, i) => {
          const id = i + 1;
          return (
            <Link
              key={id}
              href={`/room/${id}?${query}`}
              className="group flex flex-col overflow-hidden rounded-lg border border-[var(--oc-border)] bg-zinc-950/80 transition hover:border-[var(--oc-teal)] hover:shadow-[0_0_24px_rgba(0,255,209,0.15)]"
            >
              <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-zinc-900 to-black">
                <span className="text-xs uppercase tracking-widest text-zinc-500 group-hover:text-[var(--oc-teal)]">
                  Live room
                </span>
              </div>
              <div className="border-t border-[var(--oc-border)] px-4 py-3">
                <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wide text-white">
                  {getCohortLabel(id)}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
