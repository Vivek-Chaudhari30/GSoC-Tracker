"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const DEADLINE = new Date("2026-03-31T23:59:59");
const START = new Date("2026-03-19T00:00:00");

export function TimelineCard() {
  const now = new Date();
  const totalDays = Math.ceil(
    (DEADLINE.getTime() - START.getTime()) / (1000 * 60 * 60 * 24)
  );
  const daysElapsed = Math.max(
    0,
    Math.ceil((now.getTime() - START.getTime()) / (1000 * 60 * 60 * 24))
  );
  const daysRemaining = Math.max(
    0,
    Math.ceil((DEADLINE.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  );
  const progress = Math.min(100, Math.round((daysElapsed / totalDays) * 100));

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">GSoC 2026 — Rocket.Chat</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-baseline justify-between">
          <span className="text-4xl font-bold font-mono tabular-nums">
            {daysRemaining}
          </span>
          <span className="text-muted-foreground text-sm">days remaining</span>
        </div>
        <Progress value={progress} className="h-2" />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Mar 19</span>
          <span>Day {Math.min(daysElapsed, totalDays)} of {totalDays}</span>
          <span>Mar 31</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm pt-2">
          <div className="rounded-md bg-muted px-3 py-2">
            <div className="text-muted-foreground text-xs">Deadline</div>
            <div className="font-medium font-mono">Mar 31</div>
          </div>
          <div className="rounded-md bg-muted px-3 py-2">
            <div className="text-muted-foreground text-xs">Progress</div>
            <div className="font-medium font-mono">{progress}%</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
