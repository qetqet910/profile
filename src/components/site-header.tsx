"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { CommandPalette } from "./command-palette";

const navItems = [
  { id: "experience", label: "경력" },
  { id: "projects", label: "프로젝트" },
  { id: "skills", label: "기술" },
  { id: "contact", label: "연락" }
];

type Sheet = "mist" | "paper" | "ink";

/** 헤더는 바로 아래 지나가는 종이의 색과 위치를 따라간다. */
export function SiteHeader() {
  const pathname = usePathname();
  const [sheet, setSheet] = useState<Sheet>("ink");
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const sheets = Array.from(document.querySelectorAll<HTMLElement>("[data-sheet]"));
      const under = (line: number) =>
        sheets.filter((el) => el.getBoundingClientRect().top <= line).pop();
      setSheet((under(32)?.dataset.sheet as Sheet) ?? "ink");
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const reading = atBottom ? sheets[sheets.length - 1] : under(window.innerHeight * 0.4);
      setCurrent(reading?.dataset.nav ?? null);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50", `sheet-${sheet}`)}>
      <div className="edge flex h-16 items-center justify-between gap-3">
        <Link href="/" className="pressable flex min-h-11 shrink-0 items-center text-lg font-black tracking-tight">
          김현민
        </Link>
        <nav aria-label="주요 메뉴" className="ml-auto">
          <ul className="flex items-center gap-1 text-sm sm:gap-3 sm:text-base">
            {navItems.map((item) => {
              const active = current === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "pressable flex min-h-11 items-center px-1 font-semibold min-[360px]:px-2",
                      active ? "bg-fg text-bg" : "hover:underline"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <CommandPalette />
      </div>
    </header>
  );
}
