"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { planData } from "@/lib/plan-data";

export function ActionItems() {
  const today = new Date().toISOString().split("T")[0];
  const todayPlan = planData.find((d) => d.date === today);
  const nextPlan = planData.find((d) => d.date > today!);

  const plan = todayPlan ?? nextPlan;

  if (!plan) {
    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Action Items</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">
            All 12 days completed! Time to submit.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            {todayPlan ? "Today's Focus" : "Up Next"}
          </CardTitle>
          <Badge variant="secondary">Day {plan.day}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <h3 className="font-semibold">{plan.title}</h3>
          <Badge className="mt-1" variant="outline">
            {plan.focus}
          </Badge>
        </div>
        <ul className="space-y-1.5 text-sm">
          {plan.tasks.map((task, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-muted-foreground shrink-0">→</span>
              <span>{task}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
