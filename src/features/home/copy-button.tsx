"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({ value }: { value: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2400);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  const Icon = state === "copied" ? Check : Copy;
  const label = { idle: "주소 복사", copied: "복사했습니다", failed: "복사하지 못했습니다" }[state];

  return (
    <button
      type="button"
      onClick={copy}
      className="pressable inline-flex min-h-12 items-center gap-2 border-2 border-sage bg-sage px-5 font-bold text-ink"
    >
      <Icon className="h-5 w-5" aria-hidden />
      <span aria-live="polite">{label}</span>
    </button>
  );
}
