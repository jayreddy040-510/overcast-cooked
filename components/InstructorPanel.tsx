"use client";

import { useCallback } from "react";
import { useDaily } from "@daily-co/daily-react";
import { useParticipantIds } from "@daily-co/daily-react";
import type { AppMode } from "@/components/Header";

type InstructorPanelProps = {
  mode: AppMode;
  onBreakout: () => void;
};

/**
 * Host actions: remote mute (requires owner token from /api/daily-token) and
 * breakout signal via app message (FR-013 acknowledgment only).
 */
export function InstructorPanel({ mode, onBreakout }: InstructorPanelProps) {
  const call = useDaily();
  const remoteIds = useParticipantIds({ filter: "remote", sort: "user_name" });

  const muteRemote = useCallback(
    (sessionId: string) => {
      if (!call) return;
      call.updateParticipant(sessionId, { setAudio: false });
    },
    [call],
  );

  const startBreakout = useCallback(() => {
    onBreakout();
  }, [onBreakout]);

  if (mode !== "instructor") return null;

  return (
    <div className="rounded-lg border border-[var(--oc-border)] bg-zinc-950/90 p-4">
      <p className="mb-3 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-widest text-[var(--oc-teal)]">
        Control Panel
      </p>
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0 flex-1">
          <p className="mb-2 text-xs text-zinc-500">Mute participants</p>
          {remoteIds.length === 0 ? (
            <p className="text-sm text-zinc-400">No remote participants</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {remoteIds.map((id) => (
                <li
                  key={id}
                  className="flex items-center justify-between gap-2 rounded border border-zinc-800 bg-black/50 px-3 py-2"
                >
                  <span className="truncate text-sm text-zinc-300">{id.slice(0, 8)}…</span>
                  <button
                    type="button"
                    onClick={() => muteRemote(id)}
                    className="shrink-0 rounded bg-[var(--oc-orange)] px-3 py-1 text-xs font-semibold uppercase text-black hover:opacity-90"
                  >
                    Mute
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="shrink-0">
          <button
            type="button"
            onClick={startBreakout}
            className="rounded border border-[var(--oc-teal)] bg-transparent px-4 py-2 text-sm font-semibold uppercase tracking-wide text-[var(--oc-teal)] hover:bg-[var(--oc-teal)]/10"
          >
            Start breakout rooms
          </button>
        </div>
      </div>
    </div>
  );
}
