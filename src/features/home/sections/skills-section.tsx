import { skillGroups } from "@/data/profile";
import { Section, Tags } from "@/components/section";

export function SkillsSection() {
  return (
    <Section id="skills" title="기술">
      <dl className="space-y-6">
        {skillGroups.map((group) => (
          <div key={group.title} className="grid gap-3 md:grid-cols-[10rem_1fr] md:gap-8">
            <dt className="text-sm font-medium">{group.title}</dt>
            <dd>
              <Tags items={group.items} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
