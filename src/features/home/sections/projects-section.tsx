import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { archive, projects, type Project } from "@/data/projects";
import { Section, Tags } from "@/components/section";

export function ProjectsSection() {
  return (
    <Section id="projects" title="프로젝트">
      <div className="space-y-16">
        {projects.map((project) => (
          <ProjectEntry key={project.slug} project={project} />
        ))}
      </div>

      <div className="mt-16">
        <h3 className="mb-4 text-sm font-semibold text-muted-foreground">그 외</h3>
        <ul className="divide-y divide-white/5 border-y border-white/5">
          {archive.map((item) => {
            const external = item.href.startsWith("http");
            const className =
              "group flex items-start justify-between gap-4 py-4 transition-colors hover:text-primary";
            const content = (
              <>
                <span>
                  <span className="font-medium">{item.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{item.description}</span>
                </span>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0" aria-hidden />
              </>
            );
            return (
              <li key={item.title}>
                {external ? (
                  <a href={item.href} target="_blank" rel="noreferrer" className={className}>
                    {content}
                  </a>
                ) : (
                  <Link href={item.href} className={className}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article aria-labelledby={`${project.slug}-title`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 id={`${project.slug}-title`} className="text-2xl font-bold tracking-tight">
          {project.title}
          {project.status && (
            <span className="ml-3 align-middle text-xs font-medium text-muted-foreground">
              {project.status}
            </span>
          )}
        </h3>
        <p className="text-sm tabular-nums text-muted-foreground">{project.period}</p>
      </div>

      <p className="mt-4 leading-relaxed text-foreground/80">{project.summary}</p>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <DetailList title="핵심 기능" items={project.features} />
        <DetailList title="기술" items={project.tech} />
        <DetailList title="배포" items={project.release} />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Tags items={project.stack} />
        <ul className="flex gap-4 text-sm">
          {project.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </h4>
      <ul className="space-y-2 text-sm leading-relaxed text-foreground/75">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
