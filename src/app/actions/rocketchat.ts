"use server";

import { RCMessage } from "@/lib/types";

export async function getChannelMessages(): Promise<RCMessage[]> {
  const server = process.env.RC_SERVER || "https://open.rocket.chat";
  const userId = process.env.RC_USER_ID;
  const authToken = process.env.RC_AUTH_TOKEN;
  const channel = process.env.RC_CHANNEL_NAME || "opensource2026";

  if (!userId || !authToken) return [];

  try {
    const res = await fetch(
      `${server}/api/v1/channels.messages?roomName=${channel}&count=20`,
      {
        headers: {
          "X-User-Id": userId,
          "X-Auth-Token": authToken,
        },
        next: { revalidate: 300 },
      }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.messages ?? [];
  } catch {
    return [];
  }
}
