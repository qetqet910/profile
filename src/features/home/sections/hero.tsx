import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";

const links = [
  { label: "GitHub", href: siteConfig.links.github, icon: Github },
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${siteConfig.links.email}`, icon: Mail }
];

export function Hero() {
  return (
    <section aria-label="소개" className="pb-16 pt-32 md:pb-20 md:pt-40">
      <p className="text-sm font-medium text-primary">
        {siteConfig.role} · 아이퀘스트
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
        {siteConfig.name}
        <span className="ml-3 text-2xl font-medium text-muted-foreground md:text-3xl">
          Hyeonmin Kim
        </span>
      </h1>

      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/80">
        웹디자인 및 개발로 시작해 지금은 ERP 개발자로 일하고 있습니다. HTML, JavaScript, PHP를 거쳐
        React와 TypeScript로 프론트엔드를 했고, 현재는 SAP Business One(ERP)을 쓰는 고객사의 요구에
        맞춰 C#과 SAP HANA로 회계 업무용 애드온을 개발하고 유지보수합니다.
      </p>

      <p className="mt-4 text-sm text-muted-foreground">
        서울 · 한양대학교 ERICA 스마트ICT융합전공
      </p>

      <ul className="mt-8 flex flex-wrap gap-3">
        {links.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm transition-colors hover:border-white/30 hover:text-primary"
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
