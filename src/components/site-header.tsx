import Link from "next/link";

const navItems = [
  { href: "/#experience", label: "경력" },
  { href: "/#projects", label: "프로젝트" },
  { href: "/#skills", label: "기술" },
  { href: "/#contact", label: "연락" }
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="font-display font-bold tracking-tight hover:text-primary">
          김현민
        </Link>
        <nav aria-label="주요 메뉴">
          <ul className="flex items-center gap-4 text-sm sm:gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-muted-foreground transition-colors hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
