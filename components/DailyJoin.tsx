"use client";

import { useDaily, useMeetingState } from "@daily-co/daily-react";
import { useEffect, useRef } from "react";

type DailyJoinProps = {
  roomUrl: string;
  token?: string;
  userName: string;
};

/**
 * DailyProvider creates a call object via createCallObject(); entering the room still requires join().
 * Without this, meeting state never reaches joined-meeting and participant lists stay empty.
 */
export function DailyJoin({ roomUrl, token, userName }: DailyJoinProps) {
  const call = useDaily();
  const meetingState = useMeetingState();
  const joinAttempted = useRef(false);

  useEffect(() => {
    if (!call || joinAttempted.current) return;

    if (
      meetingState === "joined-meeting" ||
      meetingState === "joining-meeting"
    ) {
      joinAttempted.current = true;
      return;
    }

    joinAttempted.current = true;
    void call
      .join({
        url: roomUrl,
        token: token || undefined,
        userName,
      })
      .catch((err: unknown) => {
        joinAttempted.current = false;
        console.error("[DailyJoin] join failed:", err);
      });
  }, [call, roomUrl, token, userName, meetingState]);

  return null;
}
