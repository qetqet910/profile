import { experiences } from "@/data/profile";
import { Section, Tags } from "@/components/section";

export function ExperienceSection() {
  return (
    <Section id="experience" title="경력">
      <ol className="space-y-12">
        {experiences.map((exp) => (
          <li key={exp.company} className="grid gap-2 md:grid-cols-[10rem_1fr] md:gap-8">
            <p className="text-sm tabular-nums text-muted-foreground">{exp.period}</p>
            <div>
              <h3 className="text-lg font-semibold">
                {exp.company}
                <span className="font-normal text-muted-foreground"> · {exp.role}</span>
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {exp.type} · {exp.location}
              </p>
              <p className="mt-4 leading-relaxed text-foreground/80">{exp.summary}</p>
              {exp.bullets && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {exp.tags && (
                <div className="mt-4">
                  <Tags items={exp.tags} />
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
