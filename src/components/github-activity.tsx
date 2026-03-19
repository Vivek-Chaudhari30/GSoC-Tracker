"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { GitHubPR, GitHubCommit } from "@/lib/types";
import { getMyPRs, getMyCommits } from "@/app/actions/github";

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function prStatus(pr: GitHubPR) {
  if (pr.pull_request?.merged_at) return { label: "Merged", variant: "default" as const };
  if (pr.state === "closed") return { label: "Closed", variant: "destructive" as const };
  return { label: "Open", variant: "secondary" as const };
}

export function GitHubActivity() {
  const [prs, setPrs] = useState<GitHubPR[]>([]);
  const [commits, setCommits] = useState<GitHubCommit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getMyPRs(), getMyCommits()]).then(([p, c]) => {
      setPrs(p);
      setCommits(c);
      setLoading(false);
    });
  }, []);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">GitHub Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading ? (
          <p className="text-sm text-muted-foreground animate-pulse">Loading...</p>
        ) : (
          <>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">
                Pull Requests ({prs.length})
              </h4>
              {prs.length === 0 ? (
                <p className="text-sm text-muted-foreground">No PRs yet — time to contribute!</p>
              ) : (
                <ul className="space-y-2">
                  {prs.slice(0, 5).map((pr) => {
                    const status = prStatus(pr);
                    return (
                      <li key={pr.number} className="text-sm">
                        <a
                          href={pr.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          #{pr.number} {pr.title}
                        </a>
                        <div className="flex items-center gap-2 mt-0.5">
                          <Badge variant={status.variant} className="text-xs">
                            {status.label}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {timeAgo(pr.created_at)}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <Separator />

            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">
                Commits ({commits.length})
              </h4>
              {commits.length === 0 ? (
                <p className="text-sm text-muted-foreground">No commits yet</p>
              ) : (
                <ul className="space-y-2">
                  {commits.slice(0, 5).map((c) => (
                    <li key={c.sha} className="text-sm">
                      <a
                        href={c.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        <code className="font-mono text-xs text-muted-foreground">
                          {c.sha.slice(0, 7)}
                        </code>{" "}
                        {c.commit.message.split("\n")[0]}
                      </a>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {timeAgo(c.commit.author.date)}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
