"use client";

import { useState } from "react";
import { skillGroups } from "@/data/profile";
import { skillUsage } from "@/data/skill-usage";
import { cn } from "@/lib/utils";

// 견본집의 크기 단계: 지금 주로 쓰는 묶음일수록 크고 굵다.
const steps = [
  "text-[clamp(2.5rem,min(8.5vw,11svh),8rem)] font-black leading-[1.1] tracking-[-0.04em]",
  "text-[clamp(1.75rem,min(5vw,6.5svh),4.5rem)] font-semibold leading-[1.25] tracking-[-0.03em]",
  "text-[clamp(1.375rem,min(3.4vw,4.6svh),3rem)] font-extralight leading-[1.35] tracking-[-0.02em]"
];

export function Skills() {
  const [picked, setPicked] = useState<string | null>(null);
  const usage = picked ? skillUsage[picked] : [];

  return (
    <section
      id="skills"
      data-sheet="ink"
      data-nav="skills"
      aria-labelledby="skills-heading"
      className="sheet-ink edge flex min-h-[100svh] flex-col justify-center pb-4 pt-20"
    >
      <h2 id="skills-heading" className="sr-only">
        기술
      </h2>
      {skillGroups.map((group, i) => (
        <div key={group.title} className="border-t-2 border-rule py-4">
          <h3 className="mb-1 text-base font-bold text-accent">{group.title}</h3>
          <ul className={cn("flex flex-wrap items-baseline gap-x-[0.5em]", steps[i])}>
            {group.items.map((item) => (
              <li key={item}>
                {skillUsage[item].length ? (
                  <button
                    type="button"
                    aria-pressed={picked === item}
                    aria-controls="skill-usage"
                    onClick={() => setPicked(picked === item ? null : item)}
                    // 사용처를 확인할 수 있는 기술만 누를 수 있고, 밑줄로 구분한다.
                    className={cn(
                      "pressable min-h-11 text-left underline decoration-[0.05em] underline-offset-[0.14em] hover:text-accent",
                      picked === item
                        ? "text-accent decoration-accent"
                        : "decoration-fg/30"
                    )}
                  >
                    {item}
                  </button>
                ) : (
                  <span>{item}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}

      {/* 고를 때 아래 내용이 밀리지 않도록 자리를 미리 잡아 둔다. */}
      <div
        id="skill-usage"
        aria-live="polite"
        // 고른 뒤에만 화면 아래에 붙는다. 그전에는 목록을 가리지 않는다.
        className={cn(
          "flex min-h-28 flex-wrap content-center items-center gap-x-4 gap-y-2 border-t-2 border-rule bg-bg py-3",
          picked && "sticky bottom-0"
        )}
      >
        {picked ? (
          <>
            <p className="text-lg font-bold">{picked} 사용처</p>
            <ul className="flex flex-wrap gap-2">
              {usage.map((place) => (
                <li key={place.label}>
                  <a
                    href={place.href}
                    target={place.href.startsWith("http") ? "_blank" : undefined}
                    rel={place.href.startsWith("http") ? "noreferrer" : undefined}
                    className="button-line"
                  >
                    {place.label}
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-soft">밑줄 친 기술을 누르면 어디에 썼는지 보입니다.</p>
        )}
      </div>
    </section>
  );
}
