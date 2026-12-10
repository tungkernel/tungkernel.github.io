"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { PROFILE, PROJECTS, type ProjectCategory } from "@/data/portfolio";

type FilterOption = "All" | ProjectCategory;

const FILTERS: FilterOption[] = [
  "All",
  "AI & Data",
  "Web & Full-stack",
  "Java & Systems",
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="scroll-mt-24 py-20 border-t border-border">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
            02 / Selected Projects
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Built &amp; Shipped on GitHub
          </h2>
        </div>

        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-fg bg-fg text-bg"
                    : "border-border bg-surface text-fg-muted hover:border-fg-subtle hover:text-fg"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-fg-subtle/60 hover:bg-surface-hover"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-fg-subtle">
                  {project.category} · {project.year}
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex items-center gap-1 font-mono text-xs text-fg-muted transition-colors hover:text-fg"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>Code</span>
                  </a>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-opacity hover:opacity-80"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="mt-3 text-lg font-medium tracking-tight text-fg">
                {project.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                {project.summary}
              </p>

              <p className="mt-2 text-xs leading-relaxed text-fg-subtle">
                {project.highlights}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-border/70">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-fg-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8">
        <a
          href={`${PROFILE.githubUrl}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted transition-colors hover:text-fg"
        >
          <span>View all repositories on GitHub (@{PROFILE.handle})</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
