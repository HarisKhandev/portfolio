export type AiWorkflowStep = {
  title: string
  description: string
}

export const aiWorkflow = {
  headline: "Built with AI. Verified by an engineer.",
  intro:
    "I use AI tools throughout development to move faster on routine work, so more of the time goes into architecture, security and getting the details right. Every line that ships is reviewed, tested and owned by a human.",
  steps: [
    {
      title: "Plan",
      description:
        "Use AI to explore approaches, compare trade-offs and draft data models and API contracts. I make the final architecture decisions.",
    },
    {
      title: "Scaffold",
      description:
        "Generate boilerplate, types, form handling and CRUD layers so effort goes to business logic.",
    },
    {
      title: "Build",
      description:
        "Pair with AI in the editor for components, queries and integrations, then refine the output to match project conventions.",
    },
    {
      title: "Review",
      description:
        "Use AI as a second pair of eyes for edge cases, accessibility, performance and security smells. Findings are verified by me before any change.",
    },
    {
      title: "Test",
      description:
        "Draft test cases and sample data with AI, then run and correct them against real behaviour.",
    },
    {
      title: "Document",
      description:
        "Keep READMEs, API notes and handover docs up to date with AI-assisted drafting.",
    },
  ] as const satisfies readonly AiWorkflowStep[],
  principles: [
    "AI drafts, I decide.",
    "Security, auth and payments are always hand-reviewed.",
    "Nothing ships without being run, tested and understood.",
    "Client data is never pasted into public AI tools.",
  ] as const,
  benefitsForClients: [
    "Faster first working version",
    "More time spent on your actual business logic",
    "Cleaner documentation and handover",
    "Fewer overlooked edge cases because of an extra review pass",
  ] as const,
  toolsLabel: "Tools I work with",
  toolsUsed: ["Cursor", "Claude", "ChatGPT"] as const,
} as const
