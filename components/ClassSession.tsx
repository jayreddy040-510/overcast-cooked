"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import type { DailyEventObjectAppMessage } from "@daily-co/daily-js";
import {
  DailyAudio,
  DailyVideo,
  useAppMessage,
  useDailyEvent,
  useLocalSessionId,
  useMeetingState,
  useParticipantIds,
} from "@daily-co/daily-react";
import { InstructorPanel } from "@/components/InstructorPanel";
import { getCohortLabel } from "@/lib/cohorts";
import type { AppMode } from "@/components/Header";

type ClassSessionProps = {
  cohortId: number;
  mode: AppMode;
};

/**
 * In-room UI: participant video tiles, session copy, return action, optional instructor panel.
 * Must render inside DailyProvider.
 */
export function ClassSession({ cohortId, mode }: ClassSessionProps) {
  const router = useRouter();
  const localId = useLocalSessionId();
  const meetingState = useMeetingState();
  const participantIds = useParticipantIds({ sort: "user_name" });
  const [callError, setCallError] = useState<string | null>(null);
  const [breakoutBanner, setBreakoutBanner] = useState(false);

  useDailyEvent(
    "error",
    useCallback((ev) => {
      const msg =
        (ev as { errorMsg?: string; error?: { msg?: string } })?.errorMsg ??
        (ev as { error?: { msg?: string } })?.error?.msg ??
        "Connection error";
      setCallError(msg);
    }, []),
  );

  const sendAppMessage = useAppMessage({
    onAppMessage: useCallback((ev: DailyEventObjectAppMessage) => {
      const data = ev.data as { type?: string; action?: string } | undefined;
      if (
        data?.type === "overcast:breakout" &&
        data?.action === "start"
      ) {
        setBreakoutBanner(true);
      }
    }, []),
  });

  const handleBreakout = useCallback(() => {
    sendAppMessage(
      {
        type: "overcast:breakout",
        action: "start",
        cohortId,
        ts: Date.now(),
      },
      "*",
    );
  }, [sendAppMessage, cohortId]);

  const handleReturn = () => {
    router.push("/");
  };

  const showInstructor = mode === "instructor";

  const joined = meetingState === "joined-meeting";
  const connectionLabel =
    meetingState === "new"
      ? "Connecting…"
      : meetingState === "loading"
        ? "Loading call…"
        : meetingState === "joining-meeting"
          ? "Joining room…"
          : meetingState === "error"
            ? "Connection error"
            : meetingState === "left-meeting"
              ? "Left session"
              : null;

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-4 py-6 md:px-8">
      <DailyAudio />
      {breakoutBanner && (
        <div
          className="rounded border border-[var(--oc-teal)] bg-[var(--oc-teal)]/10 px-4 py-3 text-center text-sm text-[var(--oc-teal)]"
          role="status"
        >
          Breakout phase started — acknowledgment only (no separate rooms in this
          release).
        </div>
      )}

      {callError && (
        <div className="rounded border border-red-800 bg-red-950/80 px-4 py-3 text-sm text-red-200">
          {callError}
          <span className="mt-1 block text-xs text-red-300/80">
            If the room is full (10 participants), try again later or pick another
            cohort.
          </span>
        </div>
      )}

      <h2 className="font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-widest text-white md:text-xl">
        {getCohortLabel(cohortId)}: Class Session
      </h2>

      <div className="grid min-h-[200px] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {!joined ? (
          <div className="col-span-full flex aspect-video items-center justify-center rounded-lg border border-dashed border-zinc-700 bg-zinc-950 text-zinc-500">
            {connectionLabel ?? "Connecting…"}
          </div>
        ) : participantIds.length === 0 ? (
          <div className="col-span-full flex aspect-video items-center justify-center rounded-lg border border-dashed border-zinc-700 bg-zinc-950 text-zinc-500">
            Waiting for media…
          </div>
        ) : (
          participantIds.map((id) => (
            <div
              key={id}
              className="relative overflow-hidden rounded-lg border border-[var(--oc-border)] bg-black"
            >
              <div className="aspect-video w-full">
                <DailyVideo
                  sessionId={id}
                  type="video"
                  fit="cover"
                  className="h-full w-full object-cover"
                  automirror={id === localId}
                />
              </div>
            </div>
          ))
        )}
      </div>

      {showInstructor && (
        <InstructorPanel mode={mode} onBreakout={handleBreakout} />
      )}

      <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
        You are connected to the live cohort room. Use camera and microphone
        permissions when prompted. Return to the lobby to switch cohorts or
        change Student/Instructor mode before entering another room.
      </p>

      <div className="flex justify-center pb-4">
        <button
          type="button"
          onClick={handleReturn}
          className="rounded bg-zinc-800 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-zinc-700"
        >
          Return to Main Lobby
        </button>
      </div>
    </div>
  );
}
