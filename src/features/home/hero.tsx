import { siteConfig } from "@/lib/site";
import { WeightName } from "./weight-name";

const links = [
  { label: "GitHub", href: siteConfig.links.github },
  { label: "LinkedIn", href: siteConfig.links.linkedin },
  { label: "Email", href: `mailto:${siteConfig.links.email}` }
];

export function Hero() {
  return (
    <section
      aria-label="소개"
      data-sheet="ink"
      className="sheet-ink edge flex min-h-[100svh] flex-col justify-between gap-4 pb-6 pt-[var(--header-h)]"
    >
      <WeightName name={siteConfig.name} />

      <div className="grid gap-6 border-t-2 border-rule pt-4 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
        <div>
          <p className="max-w-4xl text-[clamp(1.25rem,min(2.4vw,4.2svh),2.5rem)] font-bold leading-[1.3] tracking-tight">
            ERP 개발자입니다. SAP Business One 애드온을 만들고, 일하다 불편한 건 직접 앱으로
            만듭니다.
          </p>
          <p className="mt-2 text-base font-medium">Hyeonmin Kim, 아이퀘스트 책임, 서울</p>
        </div>
        <ul className="flex flex-wrap gap-3">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="button-line"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
