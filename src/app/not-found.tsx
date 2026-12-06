import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "페이지를 찾을 수 없습니다" };

export default function NotFound() {
  return (
    <section
      data-sheet="ink"
      className="sheet-ink edge flex min-h-[100svh] flex-col justify-center gap-8 pb-10 pt-24"
    >
      {/* 첫 화면처럼 굵기 단계를 그대로 보여준다. */}
      <p aria-hidden className="text-[min(42vw,45svh)] leading-none tracking-[-0.05em]">
        <span className="font-thin">4</span>
        <span className="font-semibold text-accent">0</span>
        <span className="font-black">4</span>
      </p>
      <div className="border-t-2 border-rule pt-6">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          페이지를 찾을 수 없습니다.
        </h1>
        <p className="mt-3 text-lg text-soft">주소가 바뀌었거나 없는 페이지입니다.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="button-line">
            첫 화면으로
          </Link>
          <Link href="/#projects" className="button-line">
            프로젝트 보기
          </Link>
        </div>
      </div>
    </section>
  );
}
