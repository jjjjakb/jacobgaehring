import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/schemas";

/**
 * Editorial work-index card. Variable image proportions with a clear reading
 * order and accessible semantics.
 */
export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <article className="group">
      <Link href={`/work/${project.slug}`} className="block" aria-label={`${project.title} — case study`}>
        <div className="relative overflow-hidden bg-graphite">
          {project.hero ? (
            <Image
              src={project.hero}
              alt={project.heroAlt}
              width={900}
              height={900}
              priority={priority}
              sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
            />
          ) : (
            <div className="aspect-[4/5] w-full" />
          )}
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold leading-tight group-hover:text-accent">
              {project.title}
            </h3>
            <p className="label mt-2 text-mid">
              {project.client} · {project.year}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.disciplines.slice(0, 3).map((d) => (
                <li key={d} className="text-xs text-mid">
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <span className="text-accent opacity-0 transition-opacity group-hover:opacity-100" aria-hidden>
            ↗
          </span>
        </div>
      </Link>
    </article>
  );
}
