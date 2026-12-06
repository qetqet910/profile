"use client";

import { useEffect, useRef, useState } from "react";

const MIN = 100;
const MAX = 900;
const REST = 840;

/**
 * 이름 글자의 굵기가 포인터와의 거리에 따라 변한다(가까울수록 굵게).
 * 매 프레임 DOM에 직접 써서 React 리렌더를 피한다.
 */
export function WeightName({ name }: { name: string }) {
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const base = useRef(REST);
  const wake = useRef<() => void>(() => {});
  const [weight, setWeight] = useState(REST);

  useEffect(() => {
    const els = letters.current.filter((el): el is HTMLSpanElement => el !== null);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    // 첫 진입: 가는 굵기에서 차례로 부풀어 오른다.
    const current = els.map(() => (still.matches ? base.current : MIN));
    let start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      frame = 0;
      let moving = false;
      els.forEach((el, i) => {
        let target = base.current;
        const p = still.matches ? null : pointer.current;
        if (p) {
          const rect = el.getBoundingClientRect();
          const distance = Math.hypot(
            p.x - (rect.left + rect.width / 2),
            (p.y - (rect.top + rect.height / 2)) * 0.6
          );
          const near = Math.max(0, 1 - distance / (rect.width * 1.5));
          target = MIN + (MAX - MIN) * near;
          el.style.color = `color-mix(in srgb, rgb(var(--sage)) ${Math.round(near * 100)}%, rgb(var(--paper)))`;
        } else {
          el.style.color = "";
        }
        const delayed = !still.matches && now - start < i * 140;
        if (!delayed) current[i] += (target - current[i]) * (still.matches ? 1 : 0.12);
        if (Math.abs(target - current[i]) < 1 && !delayed) current[i] = target;
        else moving = true;
        el.style.fontWeight = String(Math.round(current[i]));
      });
      if (moving) schedule();
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(tick);
    };
    wake.current = schedule;

    els.forEach((el, i) => (el.style.fontWeight = String(current[i])));
    document.fonts.ready.then(() => {
      start = performance.now();
      schedule();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const move = (event: React.PointerEvent) => {
    pointer.current = { x: event.clientX, y: event.clientY };
    wake.current();
  };
  const leave = () => {
    pointer.current = null;
    wake.current();
  };

  return (
    <div
      className="flex flex-1 touch-pan-y select-none flex-col justify-center"
      onPointerMove={move}
      onPointerDown={move}
      onPointerLeave={leave}
      onPointerCancel={leave}
    >
      <h1>
        <span className="sr-only">{name}, ERP 개발자</span>
        <span
          aria-hidden
          className="flex flex-wrap text-[min(32.5vw,calc(100svh-19.5rem))] leading-none tracking-[-0.04em] portrait:justify-start portrait:text-[min(49vw,calc((100svh-23rem)/2.45))]"
        >
          {Array.from(name).map((letter, i) => (
            <span
              key={i}
              ref={(el) => {
                letters.current[i] = el;
              }}
              style={{ fontWeight: REST }}
              className="flex transition-colors duration-300 w-[0.9em] justify-center portrait:first:w-full portrait:first:justify-start portrait:first:text-[1.5em] portrait:first:leading-[0.95]"
            >
              {letter}
            </span>
          ))}
        </span>
      </h1>

      <label className="mt-3 flex items-center gap-4 text-sm font-semibold">
        <span className="shrink-0">
          <span className="hidden sm:inline">글자에 커서를 대거나 </span>굵기를 바꿔 보세요
        </span>
        <input
          type="range"
          min={MIN}
          max={MAX}
          step={10}
          value={weight}
          aria-label="이름 글자 굵기"
          onChange={(event) => {
            const next = Number(event.target.value);
            setWeight(next);
            base.current = next;
            pointer.current = null;
            wake.current();
          }}
          onPointerMove={(event) => event.stopPropagation()}
          className="h-11 min-w-0 max-w-xs flex-1 accent-sage"
        />
        <output className="w-9 shrink-0 text-right tabular-nums">{weight}</output>
      </label>
    </div>
  );
}
