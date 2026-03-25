import { NextRequest, NextResponse } from "next/server";

type Body = {
  cohortId?: number;
  mode?: "student" | "instructor";
  userName?: string;
};

/** Last path segment of a Daily room URL is typically the room name for the REST API. */
function roomNameFromUrl(roomUrl: string): string {
  try {
    const path = new URL(roomUrl).pathname.replace(/^\/+|\/+$/g, "");
    const parts = path.split("/").filter(Boolean);
    return parts[parts.length - 1] ?? path;
  } catch {
    return roomUrl;
  }
}

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const cohortId = body.cohortId;
  const mode = body.mode;
  if (
    typeof cohortId !== "number" ||
    cohortId < 1 ||
    cohortId > 6 ||
    (mode !== "student" && mode !== "instructor")
  ) {
    return NextResponse.json(
      { error: "cohortId (1–6) and mode (student|instructor) are required" },
      { status: 400 },
    );
  }

  const roomUrl =
    process.env[`NEXT_PUBLIC_DAILY_ROOM_COHORT_${cohortId}`] ?? "";
  if (!roomUrl) {
    return NextResponse.json(
      { error: `Missing NEXT_PUBLIC_DAILY_ROOM_COHORT_${cohortId}` },
      { status: 400 },
    );
  }

  const apiKey = process.env.DAILY_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ token: null, roomUrl });
  }

  const roomName = roomNameFromUrl(roomUrl);
  const isOwner = mode === "instructor";
  const userName =
    body.userName ??
    (isOwner ? "Instructor" : "Student");

  const res = await fetch("https://api.daily.co/v1/meeting-tokens", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      properties: {
        room_name: roomName,
        is_owner: isOwner,
        user_name: userName,
      },
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    return NextResponse.json(
      { error: `Daily API error: ${res.status} ${text}` },
      { status: 502 },
    );
  }

  const data = (await res.json()) as { token?: string };
  if (!data.token) {
    return NextResponse.json(
      { error: "Daily API returned no token" },
      { status: 502 },
    );
  }

  return NextResponse.json({ token: data.token, roomUrl });
}
