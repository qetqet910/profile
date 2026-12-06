"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform
} from "framer-motion";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const ease = [0.23, 1, 0.32, 1] as const;

export function ProjectCase({ project, index }: { project: Project; index: number }) {
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "end start"] });
  // 제목이 스크롤에 따라 천천히 가로로 흐른다.
  const drift = useTransform(scrollYProgress, [0, 0.5], ["14%", "0%"]);
  const [first, second] = project.labels ?? ["문제", "해결"];

  return (
    <div ref={root} className="edge pb-28 pt-24 lg:pb-40 lg:pt-32">
      <header className="overflow-hidden">
        <div className="flex items-baseline justify-between gap-6 text-sm font-bold tabular-nums">
          <span className="text-accent">
            {String(index + 1).padStart(2, "0")} · {project.field}
          </span>
          <span>
            {project.period}
            {project.status ? `, ${project.status}` : ""}
          </span>
        </div>
        <motion.h2
          style={reduce ? undefined : { x: drift }}
          className="mt-4 text-[min(14vw,9rem)] font-black leading-[0.95] tracking-[-0.045em]"
        >
          {project.title}
        </motion.h2>
        <p className="mt-6 max-w-3xl text-[clamp(1.375rem,2.6vw,2.25rem)] font-extrabold leading-snug tracking-[-0.02em]">
          {project.tagline}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.badges.map((badge) => (
            <li key={badge} className="border-2 border-rule px-3 py-1 text-sm font-bold">
              {badge}
            </li>
          ))}
        </ul>
      </header>

      <Reveal>
        <dl className="mt-16 grid gap-10 border-t-2 border-rule pt-8 lg:grid-cols-2 lg:gap-16">
          {[
            { term: first, text: project.problem },
            { term: second, text: project.solution }
          ].map(({ term, text }) => (
            <div key={term}>
              <dt className="text-sm font-bold text-accent">{term}</dt>
              <dd className="mt-3 text-[clamp(1.25rem,2.2vw,1.875rem)] font-bold leading-snug tracking-[-0.02em]">
                {text}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <dl className="mt-12 grid grid-cols-2 border-y-2 border-rule lg:grid-flow-col lg:auto-cols-fr">
        {project.facts.map((fact, i) => (
          <div
            key={fact.label}
            className={cn(
              "py-6 pr-4 lg:py-10 lg:pl-6 lg:first:pl-0",
              i % 2 === 1 && "pl-4",
              i > 1 && "border-t-2 border-rule lg:border-t-0",
              i > 0 && "lg:border-l-2 lg:border-rule"
            )}
          >
            <dd className="text-[clamp(2rem,5vw,4.5rem)] font-black leading-none tracking-[-0.03em] tabular-nums">
              <Count value={fact.value} />
            </dd>
            <dt className="mt-3 text-sm leading-snug text-soft">{fact.label}</dt>
          </div>
        ))}
      </dl>

      <Decisions project={project} />

      <div className="mt-20">
        <h3 className="sr-only">{project.title} 핵심 기능</h3>
        <ul className="grid gap-x-16 lg:grid-cols-2">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="border-t-2 border-rule py-6 text-[clamp(1.0625rem,1.5vw,1.375rem)] font-bold leading-relaxed tracking-[-0.01em]"
            >
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-10 border-t-2 border-rule py-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
        {[
          { title: "기술", items: project.tech },
          { title: "배포", items: project.release }
        ].map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 text-2xl font-black tracking-tight">{group.title}</h3>
            <ul className="space-y-3 leading-relaxed text-soft">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-6 border-t-2 border-rule pt-8">
        <p className="text-lg font-bold">{project.stack.join(" / ")}</p>
        {project.links.length === 0 ? (
          <p className="text-sm font-bold text-soft">비공개 프로젝트라 링크가 없습니다</p>
        ) : null}
        <ul className="flex flex-wrap gap-3">
          {project.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noreferrer" className="button-line">
                {project.title} {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** 화면에 들어올 때 한 번 떠오른다. 모션 줄임 설정이면 그대로 둔다. */
function Reveal({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.6, ease }}
    >
      {children}
    </motion.div>
  );
}

/** "7.5MB", "566"처럼 숫자로 시작하는 값은 화면에 들어올 때 0에서 올라간다. */
function Count({ value }: { value: string }) {
  const match = value.match(/^(\d[\d,]*(?:\.\d+)?)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState<number | null>(null);

  const target = match ? Number(match[1].replace(/,/g, "")) : 0;
  const digits = match?.[1].split(".")[1]?.length ?? 0;
  const grouped = match?.[1].includes(",") ?? false;

  useEffect(() => {
    if (match && !reduce) setN(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  useEffect(() => {
    if (!match || !seen || reduce || target === 0) return;
    const controls = animate(0, target, {
      duration: 1.1,
      ease,
      onUpdate: setN
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, reduce]);

  if (!match) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden>
        {n === null ? match[1] : n.toLocaleString("en-US", { useGrouping: grouped, minimumFractionDigits: digits, maximumFractionDigits: digits })}
        {match[2]}
      </span>
    </span>
  );
}

function Decisions({ project }: { project: Project }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const key = project.slug;
  const count = project.decisions.length;

  const move = (event: KeyboardEvent, i: number) => {
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? (i + 1) % count
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? (i - 1 + count) % count
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? count - 1
              : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const current = project.decisions[active];

  return (
    <section className="mt-20" aria-labelledby={`${key}-decisions`}>
      <h3 id={`${key}-decisions`} className="text-sm font-bold text-accent">
        이렇게 정했습니다
      </h3>
      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div role="tablist" aria-orientation="vertical" aria-label={`${project.title} 설계 결정`}>
          {project.decisions.map((decision, i) => {
            const selected = i === active;
            return (
              <button
                key={decision.title}
                ref={(node) => {
                  tabs.current[i] = node;
                }}
                role="tab"
                id={`${key}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${key}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch") setActive(i);
                }}
                onKeyDown={(event) => move(event, i)}
                className={cn(
                  "pressable group flex w-full items-baseline gap-4 border-t-2 border-rule py-4 text-left lg:py-5",
                  selected ? "text-accent" : "text-fg/55 hover:text-fg"
                )}
              >
                <span className="w-7 shrink-0 text-sm font-bold tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[clamp(1.25rem,2vw,1.875rem)] font-extrabold leading-tight tracking-[-0.02em]">
                  {decision.title}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`${key}-panel`}
          aria-labelledby={`${key}-tab-${active}`}
          className="lg:border-t-2 lg:border-rule lg:pt-5"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={current.title}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease }}
              className="text-[clamp(1.25rem,2.2vw,2rem)] font-bold leading-[1.45] tracking-[-0.015em]"
            >
              {current.body}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
