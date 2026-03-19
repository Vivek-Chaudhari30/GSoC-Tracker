"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { planData } from "@/lib/plan-data";

function getStorageKey() {
  const today = new Date().toISOString().split("T")[0];
  return `gsoc-tasks-${today}`;
}

export function DailyTasks() {
  const today = new Date().toISOString().split("T")[0];
  const todayPlan = planData.find((d) => d.date === today);
  const allTasks = todayPlan?.tasks ?? [
    "Review your GSoC proposal",
    "Check Rocket.Chat channels for updates",
    "Make a code contribution",
    "Update your tracker",
  ];

  const [checked, setChecked] = useState<boolean[]>(() => Array(allTasks.length).fill(false));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(getStorageKey());
      if (stored) setChecked(JSON.parse(stored));
    } catch {}
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(getStorageKey(), JSON.stringify(checked));
    }
  }, [checked, mounted]);

  const toggle = (i: number) => {
    setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  };

  const done = checked.filter(Boolean).length;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Daily Tasks</CardTitle>
          <span className="text-sm text-muted-foreground font-mono">
            {done}/{allTasks.length}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {allTasks.map((task, i) => (
            <li key={i} className="flex items-start gap-3">
              <Checkbox
                id={`task-${i}`}
                checked={mounted ? checked[i] : false}
                onCheckedChange={() => toggle(i)}
                className="mt-0.5"
              />
              <label
                htmlFor={`task-${i}`}
                className={`text-sm cursor-pointer ${
                  mounted && checked[i]
                    ? "line-through text-muted-foreground"
                    : ""
                }`}
              >
                {task}
              </label>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
