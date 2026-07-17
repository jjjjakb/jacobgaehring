import type { Metadata } from "next";
import Link from "next/link";
import { getProjects, getDisciplines } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import ProjectCard from "@/components/projects/ProjectCard";

export const metadata: Metadata = buildMetadata({
  title: "Work",
  description:
    "Selected work across e-commerce, web, CRM and automation, branding, design, and photography.",
  path: "/work",
});

// Editorial grid: a repeating proportion pattern keeps it art-directed but readable.
const SPAN = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
  "md:col-span-6",
  "md:col-span-6",
];

export default function WorkPage({ searchParams }: { searchParams: { f?: string } }) {
  const projects = getProjects();
  const disciplines = getDisciplines();
  const active = searchParams.f?.trim() || null;
  const filtered = active ? projects.filter((p) => p.disciplines.includes(active)) : projects;

  return (
    <div className="pt-[var(--nav-h)]">
      <header className="container-site border-b border-line py-16">
        <p className="label text-accent">Work</p>
        <h1 className="display-hero mt-4 text-[clamp(2.75rem,10vw,9rem)]">
          Selected
          <br />
          work
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/70">
          Case studies across e-commerce, web, CRM and automation, branding, design, and
          photography. Filter by discipline.
        </p>
      </header>

      {/* Filters — update the URL so views are shareable/bookmarkable */}
      <nav aria-label="Filter projects" className="container-site border-b border-line py-6">
        <ul className="flex flex-wrap gap-3">
          <li>
            <Link
              href="/work"
              aria-current={!active ? "true" : undefined}
              className={`label border px-3 py-2 ${!active ? "border-accent text-accent" : "border-line text-mid hover:text-paper"}`}
            >
              All
            </Link>
          </li>
          {disciplines.map((d) => (
            <li key={d}>
              <Link
                href={`/work?f=${encodeURIComponent(d)}`}
                aria-current={active === d ? "true" : undefined}
                className={`label border px-3 py-2 ${
                  active === d ? "border-accent text-accent" : "border-line text-mid hover:text-paper"
                }`}
              >
                {d}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="container-site py-16" aria-label="Projects">
        <p className="label mb-10 text-mid" role="status">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          {active ? ` · ${active}` : ""}
        </p>
        {filtered.length === 0 ? (
          <p className="text-mid">No projects in this discipline yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12">
            {filtered.map((p, i) => (
              <div key={p.slug} className={SPAN[i % SPAN.length]}>
                <ProjectCard project={p} priority={i < 2} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
