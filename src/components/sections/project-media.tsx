import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

interface ProjectMediaProps {
  project: Project;
  sizes: string;
}

/**
 * Renders a project's screenshot with next/image, or a designed, on-brand
 * fallback (never a bare gray letter) when no asset is available yet. With a
 * live site, the screenshot also opens it in a new tab.
 */
export function ProjectMedia({ project, sizes }: ProjectMediaProps) {
  if (project.image) {
    const image = (
      <Image
        src={project.image}
        alt={project.imageAlt ?? project.title}
        fill
        sizes={sizes}
        className="object-cover object-top"
      />
    );
    if (!project.live) return image;

    // The title already links to the live site for keyboard and screen-reader
    // users, so this pointer-only duplicate stays out of the tab order and the
    // accessibility tree; the image's alt text is still read from the <img>.
    return (
      <>
        {image}
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-0 z-10"
        />
      </>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex h-full w-full flex-col justify-end gap-3 p-6 narrow:p-3",
        "bg-[radial-gradient(120%_120%_at_10%_0%,var(--color-muted)_0%,var(--color-background)_70%)]",
      )}
    >
      <span className="text-lg narrow:text-base font-semibold leading-snug text-balance text-foreground/80">
        {project.title}
      </span>
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {project.tags.slice(0, 3).join(" · ")}
      </span>
    </div>
  );
}
