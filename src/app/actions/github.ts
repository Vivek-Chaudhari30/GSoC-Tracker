"use server";

import { GitHubPR, GitHubCommit } from "@/lib/types";

const headers = () => ({
  Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  Accept: "application/vnd.github.v3+json",
});

const USERNAME = process.env.GITHUB_USERNAME || "Vivek-Chaudhari30";

export async function getMyPRs(): Promise<GitHubPR[]> {
  try {
    const res = await fetch(
      `https://api.github.com/search/issues?q=author:${USERNAME}+repo:RocketChat/Rocket.Chat+type:pr&sort=created&order=desc&per_page=10`,
      { headers: headers(), next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.items ?? [];
  } catch {
    return [];
  }
}

export async function getMyCommits(): Promise<GitHubCommit[]> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/RocketChat/Rocket.Chat/commits?author=${USERNAME}&per_page=10`,
      { headers: headers(), next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}
