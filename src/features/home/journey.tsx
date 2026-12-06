"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue
} from "framer-motion";
import { journey } from "@/data/journey";
import { cn } from "@/lib/utils";

const PINNED =
  "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

// 각 단계에서 잠깐 머문 뒤 다음 장으로 넘어간다.
const stops = [0, 0.4, 0.6, 1];
const offsets = ["0%", "0%", "-100%", "-100%"];
const restAt = [0.2, 0.8];
// 아래 진행 막대 한 칸이 차는 스크롤 구간
const edges = [0, 0.5, 1];
const years = journey.map((stage) => Number(stage.period.slice(0, 4)));

export function Journey() {
  const section = useRef<HTMLElement>(null);
  const [pinned, setPinned] = useState(false);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, stops, offsets);
  const exactYear = useTransform(scrollYProgress, restAt, years);
  const year = useTransform(exactYear, Math.round);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setStep(value < 0.5 ? 0 : 1);
  });

  useEffect(() => {
    const query = window.matchMedia(PINNED);
    const sync = () => setPinned(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const jump = (index: number) => {
    const el = section.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * restAt[index] });
  };

  return (
    <section
      ref={section}
      id="experience"
      data-sheet="paper"
      data-nav="experience"
      aria-labelledby="experience-heading"
      className="sheet-paper pin:h-[240vh]"
    >
      <div className="pin:sticky pin:top-0 pin:flex pin:h-[100svh] pin:flex-col pin:overflow-hidden pin:pt-[var(--header-h)]">
        <div className="edge flex items-end justify-between gap-6 pt-24 pin:pt-2">
          <h2
            id="experience-heading"
            className="text-3xl font-black tracking-tight sm:text-4xl pin:text-2xl"
          >
            웹을 만들다가, 지금은 ERP
          </h2>
          {/* 장식용 계기판. 정확한 기간은 각 단계에 글로 적혀 있다. */}
          <motion.span
            aria-hidden
            data-testid="journey-year"
            className="hidden text-[min(6vw,9svh)] font-black leading-none tracking-[-0.04em] text-accent tabular-nums pin:block"
          >
            {year}
          </motion.span>
        </div>

        <motion.ol style={pinned ? { x } : undefined} className="pin:flex pin:min-h-0 pin:flex-1">
          {journey.map((stage) => (
            <li
              key={stage.word}
              className="edge border-b-2 border-rule py-12 last:border-b-0 pin:flex pin:w-full pin:flex-none pin:flex-col pin:justify-center pin:border-b-0 pin:py-4"
            >
              <h3
                style={{ fontWeight: stage.weight, "--size": `${stage.size}vw` } as React.CSSProperties}
                className="whitespace-nowrap text-[min(var(--size),13rem)] leading-[1.05] tracking-[-0.04em] pin:text-[min(var(--size),35svh,max(4rem,calc(100svh-33rem)))]"
              >
                {stage.word}
              </h3>
              <div className="mt-6 grid gap-6 border-t-2 border-rule pt-5 lg:grid-cols-[1fr_1.9fr_1fr] lg:gap-10">
                <div>
                  <p className="text-2xl font-extrabold tabular-nums tracking-tight">
                    {stage.period}
                  </p>
                  <p className="mt-2 text-lg font-bold">{stage.place}</p>
                  <p className="text-soft">{stage.role}</p>
                </div>
                <div className="max-w-xl leading-relaxed">
                  <p className="text-lg">{stage.summary}</p>
                  {stage.points.length > 0 && (
                    <ul className="mt-3 space-y-1 text-[0.95rem] text-soft">
                      {stage.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <ul className="flex flex-wrap content-start gap-x-4 gap-y-1 text-xl font-bold lg:flex-col lg:flex-nowrap lg:items-end lg:text-right">
                  {stage.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </motion.ol>

        <ol className="edge hidden grid-cols-2 pb-6 pin:grid">
          {journey.map((stage, i) => (
            <li key={stage.word}>
              <button
                type="button"
                onClick={() => jump(i)}
                aria-current={step === i ? "step" : undefined}
                className={cn(
                  "pressable group w-full text-left text-sm font-bold",
                  step !== i && "text-soft"
                )}
              >
                <Fill progress={scrollYProgress} from={edges[i]} to={edges[i + 1]} />
                <span className="mt-2 block group-hover:underline">
                  {stage.period.slice(0, 4)} {stage.word}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Fill({
  progress,
  from,
  to
}: {
  progress: MotionValue<number>;
  from: number;
  to: number;
}) {
  const scaleX = useTransform(progress, [from, to], [0, 1]);
  return (
    <span aria-hidden className="block h-2 bg-ink/15">
      <motion.span style={{ scaleX }} className="block h-full origin-left bg-accent" />
    </span>
  );
}
