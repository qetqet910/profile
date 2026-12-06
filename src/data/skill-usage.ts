import { education, experiences, skillGroups } from "@/data/profile";
import { archive, projects } from "@/data/projects";

// 기술이 어디에 쓰였는지는 profile.ts와 projects.ts에 적힌 글자에서만 찾는다. 짐작해서 잇지 않는다.
export type Usage = { label: string; href: string };

const sources: (Usage & { text: string })[] = [
  ...projects.map((project) => ({
    label: project.title,
    href: project.slug === "hyperdesk" ? "#projects" : `#${project.slug}`,
    text: [...project.stack, ...project.tech, ...project.release].join(" · ")
  })),
  ...experiences.map((job) => ({
    label: job.company,
    href: "#experience",
    text: [...(job.tags ?? []), job.summary, ...(job.bullets ?? [])].join(" · ")
  })),
  ...education.map((school) => ({
    label: school.school,
    href: "#background",
    text: (school.notes ?? []).join(" · ")
  })),
  ...archive.map((item) => ({
    label: item.title,
    href: item.href ?? "#more",
    text: `${item.title} · ${item.description}`
  }))
];

const aliases: Record<string, string[]> = {
  "HTML/CSS": ["HTML", "CSS"],
  JavaScript: ["JavaScript", "JS"]
};

// "Java"가 "JavaScript"에, "SQL"이 "PostgreSQL"에 걸리지 않도록 앞뒤가 영문자가 아니어야 한다.
function mentions(text: string, word: string) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?<![A-Za-z])${escaped}(?![A-Za-z#])`).test(text);
}

export const skillUsage: Record<string, Usage[]> = Object.fromEntries(
  skillGroups
    .flatMap((group) => group.items)
    .map((skill) => [
      skill,
      sources
        .filter(({ text }) => (aliases[skill] ?? [skill]).some((word) => mentions(text, word)))
        .map(({ label, href }) => ({ label, href }))
    ])
);
