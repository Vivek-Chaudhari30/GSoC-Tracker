export interface GitHubPR {
  title: string;
  html_url: string;
  state: string;
  pull_request?: { merged_at: string | null };
  created_at: string;
  number: number;
}

export interface GitHubCommit {
  sha: string;
  commit: {
    message: string;
    author: { date: string };
  };
  html_url: string;
}

export interface RCMessage {
  _id: string;
  msg: string;
  ts: string;
  u: { username: string; name?: string };
}
