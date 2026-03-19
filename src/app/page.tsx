import { TimelineCard } from "@/components/timeline-card";
import { ActionItems } from "@/components/action-items";
import { GitHubActivity } from "@/components/github-activity";
import { RocketChatMessages } from "@/components/rocketchat-messages";
import { DailyTasks } from "@/components/daily-tasks";

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 max-w-6xl mx-auto w-full space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">
        GSoC 2026 — Daily Tracker
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TimelineCard />
        <ActionItems />
        <GitHubActivity />
        <RocketChatMessages />
      </div>

      <DailyTasks />
    </main>
  );
}
