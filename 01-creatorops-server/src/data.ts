export const categories = ["backend", "ai", "devops"] as const;
export const difficulties = ["beginner", "intermediate", "advanced"] as const;

export const editorialGuidelines = `# CreatorOps editorial guidelines

- Lead with a working code example.
- Keep the finished course under four hours.
- Explain what the demo proves and keep claims factual.
- Keep setup and boilerplate to the minimum the demo needs.
- Use TypeScript for the primary examples.
`;

export const contentIdeas = [
  {
    id: "api-error-handling",
    title: "TypeScript API Error Handling",
    category: "backend",
    difficulty: "beginner",
    recordingHours: 2,
    leadDays: 3,
    prepAssets: ["Example API", "Error response examples"],
  },
  {
    id: "postgres-indexes",
    title: "PostgreSQL Indexes in Practice",
    category: "backend",
    difficulty: "intermediate",
    recordingHours: 3,
    leadDays: 5,
    prepAssets: ["Sample database", "Query plans"],
  },
  {
    id: "agent-tool-calls",
    title: "How AI Agents Call Tools",
    category: "ai",
    difficulty: "intermediate",
    recordingHours: 2,
    leadDays: 4,
    prepAssets: ["Tool schema", "Sample execution trace"],
  },
  {
    id: "llm-evaluations",
    title: "Build an LLM Evaluation Suite",
    category: "ai",
    difficulty: "advanced",
    recordingHours: 4,
    leadDays: 8,
    prepAssets: ["Evaluation dataset", "Baseline results"],
  },
  {
    id: "docker-node",
    title: "Docker for Node.js Developers",
    category: "devops",
    difficulty: "beginner",
    recordingHours: 2,
    leadDays: 3,
    prepAssets: ["Dockerfile", "Sample Node app"],
  },
  {
    id: "ci-caching",
    title: "Speed Up CI with Dependency Caching",
    category: "devops",
    difficulty: "intermediate",
    recordingHours: 2.5,
    leadDays: 5,
    prepAssets: ["Sample CI workflow", "Before and after timings"],
  },
] satisfies ReadonlyArray<{
  id: string;
  title: string;
  category: (typeof categories)[number];
  difficulty: (typeof difficulties)[number];
  recordingHours: number;
  leadDays: number;
  prepAssets: string[];
}>;

type Category = (typeof categories)[number];
type Difficulty = (typeof difficulties)[number];

export function findIdeas(category?: Category, maxDifficulty?: Difficulty) {
  const ceiling =
    maxDifficulty === undefined
      ? difficulties.length - 1
      : difficulties.indexOf(maxDifficulty);
  return contentIdeas
    .filter(
      (idea) =>
        (!category || idea.category === category) &&
        difficulties.indexOf(idea.difficulty) <= ceiling,
    )
    .map(({ id, title, category, difficulty }) => ({
      id,
      title,
      category,
      difficulty,
    }));
}

export function findLaunchBrief(ideaId: string, availableDays?: number) {
  const idea = contentIdeas.find((candidate) => candidate.id === ideaId);
  if (!idea) return undefined;

  return {
    ideaId: idea.id,
    title: idea.title,
    recordingHours: idea.recordingHours,
    prepAssets: idea.prepAssets,
    estimatedLeadDays: idea.leadDays,
    fitsSchedule:
      availableDays === undefined ? null : availableDays >= idea.leadDays,
  };
}
