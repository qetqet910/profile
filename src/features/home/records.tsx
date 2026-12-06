import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { archive } from "@/data/projects";
import { awards, certifications, education } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Archive() {
  return (
    <section
      id="more"
      aria-label="그 외 프로젝트"
      data-sheet="mist"
      data-nav="projects"
      className="sheet-mist"
    >
      <ul>
        {archive.map((item) => {
          const base = "edge flex items-center justify-between gap-6 py-10 lg:py-14";
          // 누를 수 있는 항목에만 hover 반응과 화살표를 준다.
          const className = cn(base, "transition-colors hover:bg-ink hover:text-sage");
          const content = (
            <>
              <span className="min-w-0">
                <span className="block text-[clamp(1.75rem,5vw,4.5rem)] font-black leading-tight tracking-[-0.03em]">
                  {item.title}
                </span>
                <span className="mt-2 block max-w-2xl text-base font-medium lg:text-lg">
                  {item.description}
                </span>
                {item.note && <span className="mt-3 block text-sm font-bold">{item.note}</span>}
              </span>
              {item.href && (
                <ArrowUpRight
                  className="h-10 w-10 shrink-0 lg:h-16 lg:w-16"
                  strokeWidth={2.5}
                  aria-hidden
                />
              )}
            </>
          );
          return (
            <li key={item.title} className="border-b-2 border-rule last:border-b-0">
              {!item.href ? (
                <div className={base}>{content}</div>
              ) : item.href.startsWith("http") ? (
                <a href={item.href} target="_blank" rel="noreferrer" className={className}>
                  {content}
                </a>
              ) : (
                <Link href={item.href} className={className}>
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const records = [
  { title: "수상", rows: awards.map((a) => ({ name: a.title, meta: a.issuer, date: a.date })) },
  {
    title: "자격",
    rows: certifications.map((c) => ({ name: c.name, meta: c.issuer, date: c.date }))
  },
  {
    title: "학력",
    rows: education.map((e) => ({ name: e.school, meta: e.degree, date: e.period }))
  }
];

export function Background() {
  return (
    <section
      id="background"
      data-sheet="paper"
      aria-label="수상, 자격, 학력"
      className="sheet-paper edge py-24"
    >
      {records.map((record) => (
        <div
          key={record.title}
          className="grid gap-4 border-t-2 border-rule py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10"
        >
          <h2 className="self-start text-5xl font-black tracking-[-0.04em] lg:sticky lg:top-24 lg:text-8xl">
            {record.title}
          </h2>
          <ul>
            {record.rows.map((row) => (
              <li
                key={row.name}
                className="grid gap-1 border-b border-ink/20 py-4 first:pt-0 last:border-b-0 sm:grid-cols-[1fr_auto] sm:gap-8"
              >
                <div>
                  <p
                    className={cn(
                      "font-bold leading-snug",
                      record.title === "수상"
                        ? "text-2xl tracking-tight lg:text-4xl"
                        : "text-xl lg:text-2xl"
                    )}
                  >
                    {row.name}
                  </p>
                  <p className="mt-1 text-soft">{row.meta}</p>
                </div>
                <p className="font-semibold tabular-nums sm:text-right">{row.date}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
