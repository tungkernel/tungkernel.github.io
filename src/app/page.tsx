import { ArrowDownRight } from "lucide-react";
import { ContactSection } from "@/components/ContactSection";
import { GitHubIcon } from "@/components/GitHubIcon";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { PROFILE, SKILL_GROUPS } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        {/* Hero */}
        <section className="py-20 sm:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-fg-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>{PROFILE.status}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
            {PROFILE.name}{" "}
            <span className="font-mono text-2xl font-normal text-fg-subtle sm:text-3xl">
              / {PROFILE.alias}
            </span>
          </h1>

          <p className="mt-3 text-lg font-medium text-accent sm:text-xl">
            {PROFILE.role}
          </p>

          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-fg-muted sm:text-xl">
            {PROFILE.headline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-fg-subtle hover:bg-surface-hover"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-md px-3 py-2.5 text-sm text-fg-muted transition-colors hover:text-fg"
            >
              Contact
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-3">
            {PROFILE.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-base font-medium text-fg">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 01 / About & Education */}
        <section id="about" className="scroll-mt-24 border-t border-border py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
            01 / About &amp; Education
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Background
          </h2>

          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 text-sm leading-relaxed text-fg-muted sm:text-base lg:col-span-7">
              <p>{PROFILE.intro}</p>
              <p>{PROFILE.aboutExtra}</p>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-fg-subtle">
                Education
              </p>
              <h3 className="mt-2 text-base font-medium text-fg">
                {PROFILE.education.school}
              </h3>
              <p className="mt-1 text-sm text-fg-muted">
                {PROFILE.education.degree}
              </p>

              <dl className="mt-5 space-y-3 border-t border-border pt-4 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-fg-subtle">PERIOD</dt>
                  <dd className="text-right text-fg-muted">
                    {PROFILE.education.period}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-fg-subtle">LOCATION</dt>
                  <dd className="text-right text-fg-muted">
                    {PROFILE.education.location}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-fg-subtle">LANGUAGES</dt>
                  <dd className="text-right text-fg-muted">
                    {PROFILE.education.languages}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* 02 / Selected Projects */}
        <ProjectsSection />

        {/* 03 / Technical Stack */}
        <section id="stack" className="scroll-mt-24 border-t border-border py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
            03 / Technical Stack
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Tools &amp; Technologies
          </h2>
          <p className="mt-2 text-sm text-fg-muted">
            Technologies applied across university coursework, club contests,
            and personal GitHub projects.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.label}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <h3 className="font-mono text-xs uppercase tracking-wider text-fg-subtle">
                  {group.label}
                </h3>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-fg">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 04 / Contact */}
        <ContactSection />
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-6 font-mono text-xs text-fg-subtle sm:flex-row sm:items-center">
          <span>
            {PROFILE.name} ({PROFILE.alias}) · PTIT Hanoi
          </span>
          <span>© 2026 · Built with Next.js</span>
        </div>
      </footer>
    </div>
  );
}
