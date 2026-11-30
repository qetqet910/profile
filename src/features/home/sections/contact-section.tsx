import { siteConfig } from "@/lib/site";
import { Section } from "@/components/section";

const rows = [
  { label: "Email", value: siteConfig.links.email, href: `mailto:${siteConfig.links.email}` },
  { label: "GitHub", value: "github.com/qetqet910", href: siteConfig.links.github },
  { label: "LinkedIn", value: "linkedin.com/in/hyeonmin-kim-sap", href: siteConfig.links.linkedin }
];

export function ContactSection() {
  return (
    <Section id="contact" title="연락">
      <p className="max-w-xl leading-relaxed text-foreground/80">
        ERP, 업무용 데스크톱 앱, 웹 프론트엔드 이야기라면 편하게 연락 주세요.
      </p>
      <dl className="mt-8 space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[6rem_1fr] gap-4 md:grid-cols-[10rem_1fr] md:gap-8">
            <dt className="text-sm text-muted-foreground">{row.label}</dt>
            <dd className="min-w-0 break-all">
              <a
                href={row.href}
                target={row.href.startsWith("http") ? "_blank" : undefined}
                rel={row.href.startsWith("http") ? "noreferrer" : undefined}
                className="font-medium hover:text-primary hover:underline"
              >
                {row.value}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
