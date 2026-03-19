export interface DayPlan {
  date: string; // YYYY-MM-DD
  day: number;
  title: string;
  tasks: string[];
  focus: string;
}

export const planData: DayPlan[] = [
  {
    date: "2026-03-19",
    day: 1,
    title: "Foundation & Research",
    tasks: [
      "Read Rocket.Chat GSoC project ideas thoroughly",
      "Identify top 3 project preferences",
      "Set up GSoC tracker dashboard",
      "Join #opensource2026 channel on open.rocket.chat",
    ],
    focus: "Research & Setup",
  },
  {
    date: "2026-03-20",
    day: 2,
    title: "Deep Dive into Codebase",
    tasks: [
      "Clone Rocket.Chat repo and set up dev environment",
      "Explore the codebase structure and architecture",
      "Read contribution guidelines (CONTRIBUTING.md)",
      "Identify good-first-issues to start with",
    ],
    focus: "Codebase Exploration",
  },
  {
    date: "2026-03-21",
    day: 3,
    title: "First Contribution",
    tasks: [
      "Pick a good-first-issue and start working on it",
      "Introduce yourself in the community channel",
      "Ask questions about the project idea you're targeting",
      "Start drafting proposal outline",
    ],
    focus: "Community Engagement",
  },
  {
    date: "2026-03-22",
    day: 4,
    title: "PR & Proposal Draft",
    tasks: [
      "Submit first PR (even if small fix/docs)",
      "Write proposal introduction and project overview",
      "Research similar implementations for inspiration",
      "Document technical approach ideas",
    ],
    focus: "First PR + Proposal Start",
  },
  {
    date: "2026-03-23",
    day: 5,
    title: "Technical Design",
    tasks: [
      "Write detailed technical design in proposal",
      "Create architecture diagrams if needed",
      "Define milestones and timeline (12-week plan)",
      "Get feedback from mentors on approach",
    ],
    focus: "Technical Proposal",
  },
  {
    date: "2026-03-24",
    day: 6,
    title: "Second Contribution",
    tasks: [
      "Work on another issue or improvement",
      "Respond to any PR review feedback",
      "Refine proposal based on mentor feedback",
      "Add deliverables section to proposal",
    ],
    focus: "Contributions + Refinement",
  },
  {
    date: "2026-03-25",
    day: 7,
    title: "Proposal Polish",
    tasks: [
      "Complete first full draft of proposal",
      "Add 'About Me' and past experience section",
      "Include links to contributions and PRs",
      "Share draft with community for feedback",
    ],
    focus: "Full Draft Ready",
  },
  {
    date: "2026-03-26",
    day: 8,
    title: "More Contributions",
    tasks: [
      "Submit another meaningful PR",
      "Review other contributors' PRs if possible",
      "Engage in technical discussions in channels",
      "Update proposal with any new insights",
    ],
    focus: "Deepen Involvement",
  },
  {
    date: "2026-03-27",
    day: 9,
    title: "Proposal Review Round",
    tasks: [
      "Incorporate all feedback into proposal",
      "Proofread entire proposal for clarity",
      "Verify all links and references work",
      "Ask a mentor for final review",
    ],
    focus: "Review & Iterate",
  },
  {
    date: "2026-03-28",
    day: 10,
    title: "Final Contributions",
    tasks: [
      "Address any remaining PR reviews",
      "Make final code contributions",
      "Ensure all PRs are in good state",
      "Finalize the timeline in proposal",
    ],
    focus: "Wrap Up Code Work",
  },
  {
    date: "2026-03-29",
    day: 11,
    title: "Proposal Finalization",
    tasks: [
      "Final proofread of entire proposal",
      "Format proposal for GSoC submission",
      "Prepare all required links and documents",
      "Do a mock submission to check formatting",
    ],
    focus: "Final Polish",
  },
  {
    date: "2026-03-30",
    day: 12,
    title: "Buffer & Submit",
    tasks: [
      "Submit proposal on GSoC portal",
      "Double-check submission is complete",
      "Send thank-you message to mentors",
      "Celebrate and rest!",
    ],
    focus: "SUBMIT!",
  },
];
