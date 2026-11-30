import { awards, certifications, education } from "@/data/profile";
import { Section } from "@/components/section";

export function BackgroundSection() {
  return (
    <Section id="background" title="학력 · 자격 · 수상">
      <div className="space-y-14">
        <Group title="학력">
          {education.map((edu) => (
            <Row key={edu.school} date={edu.period}>
              <p className="font-medium">{edu.school}</p>
              <p className="mt-1 text-sm text-muted-foreground">{edu.degree}</p>
              {edu.notes && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {edu.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
            </Row>
          ))}
        </Group>

        <Group title="자격증">
          {certifications.map((cert) => (
            <Row key={cert.name} date={cert.date}>
              <p className="font-medium">{cert.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
            </Row>
          ))}
        </Group>

        <Group title="수상">
          {awards.map((award) => (
            <Row key={award.title} date={award.date}>
              <p className="font-medium">{award.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{award.issuer}</p>
            </Row>
          ))}
        </Group>
      </div>
    </Section>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-5 text-lg font-semibold">{title}</h3>
      <ul className="space-y-5">{children}</ul>
    </div>
  );
}

function Row({ date, children }: { date: string; children: React.ReactNode }) {
  return (
    <li className="grid gap-1 md:grid-cols-[10rem_1fr] md:gap-8">
      <p className="text-sm tabular-nums text-muted-foreground">{date}</p>
      <div>{children}</div>
    </li>
  );
}
