"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Loader2, X } from "lucide-react";
import { challenges } from "@/data/challenges";

// 목록은 이미지만 불러온다. 작품(iframe)은 눌렀을 때 하나만 연다.
export function ChallengeGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);

  return (
    <>
      <ul className="edge grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
        {challenges.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={(event) => {
                lastTrigger.current = event.currentTarget;
                setOpen(i);
              }}
              className="pressable group block w-full border-2 border-rule text-left hover:border-accent"
              aria-label={`${item.label} 열기`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.thumb}
                alt=""
                width={800}
                height={500}
                loading={i < 8 ? "eager" : "lazy"}
                decoding="async"
                className="block aspect-[8/5] w-full bg-bg object-cover"
              />
              <span className="flex items-center justify-between px-3 py-2 text-sm font-bold tabular-nums">
                {item.label}
                <span className="text-soft transition-colors group-hover:text-accent">열기</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null ? <Viewer index={open} onIndex={setOpen} onClose={close} /> : null}
    </>
  );
}

function Viewer({
  index,
  onIndex,
  onClose
}: {
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const item = challenges[index];
  const [loaded, setLoaded] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  const go = useCallback(
    (step: number) => {
      setLoaded(false);
      onIndex((index + step + challenges.length) % challenges.length);
    },
    [index, onIndex]
  );

  useEffect(() => {
    closeButton.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowLeft") go(-1);
      else if (event.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.label}, ${challenges.length}개 중 ${item.no}번째`}
      className="sheet-ink fixed inset-0 z-50 flex flex-col"
    >
      <div className="edge flex items-center justify-between gap-4 border-b-2 border-rule py-3">
        <p className="font-bold tabular-nums">
          {item.label} <span className="text-soft">/ {challenges.length}</span>
        </p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="이전 작품" className="button-line px-3">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="다음 작품" className="button-line px-3">
            <ChevronRight className="size-5" aria-hidden />
          </button>
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="button-line">
            새 탭에서 열기 <ExternalLink className="size-4" aria-hidden />
          </a>
          <button ref={closeButton} type="button" onClick={onClose} aria-label="닫기" className="button-line px-3">
            <X className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <div className="relative min-h-0 flex-1 bg-white">
        {!loaded ? (
          <div className="absolute inset-0 flex items-center justify-center bg-ink text-paper">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.thumb} alt="" className="absolute inset-0 size-full object-contain opacity-40" />
            <Loader2 className="relative size-8 animate-spin" aria-label="불러오는 중" />
          </div>
        ) : null}
        <iframe
          key={item.id}
          src={item.url}
          title={item.label}
          sandbox="allow-scripts allow-same-origin"
          onLoad={() => setLoaded(true)}
          className="block size-full border-0"
        />
      </div>
    </div>
  );
}
