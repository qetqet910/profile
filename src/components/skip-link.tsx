"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function SkipLink() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <a
      href="#main-content"
      className={cn(
        "fixed left-4 top-4 z-50 -translate-y-[150%] rounded-md bg-background px-4 py-2 font-medium text-primary shadow-lg transition-transform focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-primary"
      )}
    >
      본문으로 건너뛰기
    </a>
  );
}
