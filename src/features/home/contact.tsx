import { siteConfig } from "@/lib/site";
import { CopyButton } from "./copy-button";

export function Contact() {
  const [user, domain] = siteConfig.links.email.split("@");

  return (
    <section
      id="contact"
      data-sheet="ink"
      data-nav="contact"
      aria-labelledby="contact-heading"
      className="sheet-ink edge flex min-h-[100svh] flex-col justify-between gap-10 pb-8 pt-24"
    >
      <h2
        id="contact-heading"
        className="max-w-6xl text-[clamp(2rem,min(5.5vw,8svh),5rem)] font-extrabold leading-[1.15] tracking-[-0.03em]"
      >
        ERP, 업무용 데스크톱 앱, 웹 프론트엔드 이야기라면 편하게 연락 주세요.
      </h2>

      <div>
        <a
          href={`mailto:${siteConfig.links.email}`}
          className="block text-accent text-[min(14.5vw,18svh)] font-black leading-[0.98] tracking-[-0.04em] hover:underline hover:decoration-[0.05em]"
        >
          {user}
          <br />@{domain}
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <CopyButton value={siteConfig.links.email} />
          <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="button-line">
            GitHub
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="button-line"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <p className="border-t-2 border-rule pt-4 text-sm font-semibold">
        © {new Date().getFullYear()} {siteConfig.name}
      </p>
    </section>
  );
}
