"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RCMessage } from "@/lib/types";
import { getChannelMessages } from "@/app/actions/rocketchat";

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export function RocketChatMessages() {
  const [messages, setMessages] = useState<RCMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getChannelMessages().then((m) => {
      setMessages(m);
      setLoading(false);
    });
  }, []);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Rocket.Chat — #opensource2026</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p className="text-sm text-muted-foreground animate-pulse">Loading...</p>
        ) : messages.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No messages loaded. Check your RC credentials in .env.local
          </p>
        ) : (
          <ul className="space-y-3 max-h-80 overflow-y-auto">
            {messages.slice(0, 15).map((msg) => (
              <li key={msg._id} className="text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{msg.u.username}</span>
                  <span className="text-xs text-muted-foreground">
                    {timeAgo(msg.ts)}
                  </span>
                </div>
                <p className="text-muted-foreground mt-0.5 line-clamp-2">
                  {msg.msg}
                </p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
