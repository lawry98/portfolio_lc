import type { Project } from "@/data/projects";

/**
 * A project's name, linked to its live site when it has one, otherwise to its
 * GitHub repo. Goes inside the card's heading, so the heading stays a heading
 * for screen-reader navigation.
 */
export function ProjectTitle({ project }: { project: Project }) {
  const href = project.live ?? project.github;
  if (!href) return project.title;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-sm decoration-2 underline-offset-4 hover:underline"
    >
      {project.title}
      <span className="sr-only">
        {project.live ? " live site" : " on GitHub"} (opens in a new tab)
      </span>
    </a>
  );
}
