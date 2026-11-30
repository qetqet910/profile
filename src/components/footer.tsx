import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-4xl flex-col gap-2 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="hover:text-foreground">
          github.com/qetqet910
        </a>
      </div>
    </footer>
  );
}
