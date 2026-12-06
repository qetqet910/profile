"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type Command = {
  label: string;
  group: string;
  /** 검색에만 쓰는 다른 이름 */
  words?: string;
  run: () => void | Promise<void>;
  /** 실행한 뒤에도 열어 둔다 */
  stay?: boolean;
};

/** Ctrl+K / ⌘K. 포커스 가두기와 Esc 닫기는 <dialog>가 맡는다. 키보드로 여는 창이라 애니메이션은 없다. */
export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [notice, setNotice] = useState("");

  const open = () => {
    if (dialog.current?.open) return;
    setQuery("");
    setIndex(0);
    setNotice("");
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // 한글 입력 상태에서는 key가 "ㅏ"라서 code를 본다.
      if (event.code !== "KeyK" || !(event.ctrlKey || event.metaKey) || event.altKey) return;
      event.preventDefault();
      if (dialog.current?.open) close();
      else open();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goTo = (id: string) => {
    if (pathname !== "/") return router.push(`/#${id}`);
    // 닫으면서 이전 위치로 포커스가 돌아간 다음에 이동한다.
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  };

  const external = (href: string) => () => void window.open(href, "_blank", "noopener,noreferrer");

  const commands: Command[] = [
    ...[
      { id: "experience", label: "경력", words: "experience career" },
      { id: "projects", label: "HyperDesk", words: "프로젝트 project" },
      { id: "notia", label: "Notia", words: "프로젝트 project 노트" },
      { id: "more", label: "그 외 프로젝트", words: "프로젝트 project sap b1 ai bluemine redmine b1devkit 비공개" },
      { id: "skills", label: "기술", words: "skills stack" },
      { id: "background", label: "수상, 자격, 학력", words: "awards" },
      { id: "contact", label: "연락", words: "contact" }
    ].map(({ id, label, words }) => ({ group: "이동", label, words, run: () => goTo(id) })),
    {
      group: "연락",
      label: "이메일 주소 복사",
      words: "email copy mail",
      stay: true,
      run: async () => {
        try {
          await navigator.clipboard.writeText(siteConfig.links.email);
          setNotice(`${siteConfig.links.email} 복사했습니다`);
        } catch {
          setNotice(`복사하지 못했습니다. ${siteConfig.links.email}`);
        }
      }
    },
    { group: "연락", label: "GitHub 열기", words: "깃허브", run: external(siteConfig.links.github) },
    { group: "연락", label: "LinkedIn 열기", words: "링크드인", run: external(siteConfig.links.linkedin) },
    { group: "그 외", label: "Pure CSS Challenges", words: "css 챌린지", run: () => router.push("/challenges") }
  ];

  const needle = query.trim().toLowerCase();
  const matches = commands.filter((c) =>
    `${c.group} ${c.label} ${c.words ?? ""}`.toLowerCase().includes(needle)
  );

  const run = (command: Command | undefined) => {
    if (!command) return;
    if (!command.stay) close();
    void command.run();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    // 한글 조합 중의 Enter와 방향키는 입력기에 맡긴다.
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter") {
      event.preventDefault();
      return run(matches[index]);
    }
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!step || !matches.length) return;
    event.preventDefault();
    const next = (index + step + matches.length) % matches.length;
    setIndex(next);
    document.getElementById(`command-${next}`)?.scrollIntoView({ block: "nearest" });
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="명령 팔레트 열기"
        aria-keyshortcuts="Control+K Meta+K"
        className="pressable flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 border-2 border-fg px-2 text-sm font-bold hover:bg-fg hover:text-bg"
      >
        <Search className="h-4 w-4" aria-hidden />
        <kbd className="hidden font-sans md:inline">Ctrl K</kbd>
      </button>

      <dialog
        ref={dialog}
        aria-label="명령 팔레트"
        // 바깥(backdrop)을 누르면 닫는다.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="sheet-ink mx-auto mt-[12svh] w-[min(36rem,calc(100vw-2rem))] border-2 border-sage p-0 backdrop:bg-black/70"
      >
        <input
          autoFocus
          role="combobox"
          aria-expanded
          aria-controls="command-list"
          aria-activedescendant={matches.length ? `command-${index}` : undefined}
          aria-label="명령 검색"
          placeholder="어디로 갈까요?"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={onKeyDown}
          className="w-full border-b-2 border-rule bg-transparent px-4 py-4 text-lg font-bold placeholder:text-soft focus-visible:outline-offset-[-4px]"
        />
        <ul id="command-list" role="listbox" aria-label="명령" className="max-h-[50svh] overflow-y-auto py-1">
          {matches.map((command, i) => (
            <li
              key={command.label}
              id={`command-${i}`}
              role="option"
              aria-selected={i === index}
              onPointerMove={() => setIndex(i)}
              onClick={() => run(command)}
              className={cn(
                "flex min-h-11 cursor-pointer items-center justify-between gap-4 px-4 py-2",
                i === index && "bg-sage text-ink"
              )}
            >
              <span className="font-bold">{command.label}</span>
              <span className="shrink-0 text-xs font-semibold">{command.group}</span>
            </li>
          ))}
        </ul>
        {!matches.length && <p className="px-4 pb-4 text-soft">맞는 명령이 없습니다.</p>}
        <p aria-live="polite" className="border-t-2 border-rule px-4 py-2 text-sm font-semibold">
          {notice || "↑↓ 고르기, Enter 실행, Esc 닫기"}
        </p>
      </dialog>
    </>
  );
}
