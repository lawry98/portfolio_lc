export interface Project {
  id: string;
  title: string;
  description: string;
  /** When it was built, e.g. "Aug 2025 – Dec 2025" or "Jan 2026 – present". */
  period?: string;
  tags: string[];
  highlights?: string[];
  image?: string;
  imageAlt?: string;
  github?: string;
  live?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "f1-application",
    title: "F1 Race Weekend Briefing Agent",
    period: "Jan 2026 – Sep 2026",
    description:
      "A LangGraph agent that turns F1 results, standings, weather, and news into streamed race-weekend briefings, with a 3D car viewer in Three.js.",
    tags: ["LangGraph", "Gemini API", "FastAPI", "Three.js"],
    highlights: [
      "Gemini picks the tools; they run in parallel",
      "Streams the briefing token by token over SSE",
      "OpenF1/FastF1, OpenWeather, Tavily news",
    ],
    image: "/projects/f1-briefing-agent-home.webp",
    imageAlt:
      "The app's home page: the headline Race Weekend Intel, before the lights go out, beside a sample Monaco Grand Prix briefing with track, weather, championship lead, lap record, and the agent's tool trace.",
    github: "https://github.com/lawry98/f1-application",
    live: "https://f1-race-briefing.vercel.app",
    featured: true,
  },
  {
    id: "ai-code-review",
    title: "AI-Powered Code Review Tool",
    period: "Aug 2025 – Dec 2025",
    description: "Claude reviews code in 12 languages with line-level fixes.",
    tags: ["Next.js", "TypeScript", "Claude API", "Tailwind CSS"],
    highlights: [
      "Flags bugs, security, and performance issues",
      "Each issue gets a severity, line, and fix",
      "Scores code 1–10, rewrites it if needed",
    ],
    image: "/projects/codereview-ai.webp",
    imageAlt:
      "A review scoring a JavaScript handler 2 out of 10, followed by a critical off-by-one bug on line 10 with its explanation, a suggestion, and the fixed loop.",
    github: "https://github.com/lawry98/codereview-ai",
  },
  {
    id: "realtime-kanban",
    title: "Real-Time Collaborative Kanban Board",
    period: "Feb 2026 – present",
    description: "Drag-and-drop boards that sync live, with role-based access.",
    tags: ["Next.js", "Supabase", "Prisma", "PostgreSQL"],
    highlights: [
      "Server-checked Owner, Editor, Viewer roles",
      "Supabase Realtime syncs every open tab",
      "Card moves are instant, with rollback",
    ],
    image: "/projects/kanban-board.webp",
    imageAlt:
      "A task card being dragged from In Progress toward Review on a four-column demo board, with priority, label, due-date and assignee chips on each card.",
    github: "https://github.com/lawry98/kanban-board",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const supportingProjects = projects.filter((p) => !p.featured);
