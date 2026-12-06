import { challenges } from "@/data/challenges";
import { ChallengeGallery } from "@/features/challenges/challenge-gallery";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CSS Challenges | Pure HTML & CSS Experiments",
  description:
    "A collection of daily CSS challenges and pure HTML/CSS experiments exploring the limits of web design without JavaScript."
};

export default function ChallengesPage() {
  return (
    <div data-sheet="ink" data-nav="projects" className="sheet-ink min-h-screen pb-16 pt-24">
      <header className="edge border-b-2 border-rule pb-8">
        <h1 className="text-[clamp(3.5rem,13vw,12rem)] font-black leading-[0.95] tracking-[-0.04em]">
          Pure <span className="text-accent">CSS</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft">
          AI 이전 시대, 오직 HTML과 CSS만으로 웹의 표현 한계를 탐구했던 기록들입니다. JavaScript
          없이 만든 인터랙션과 디자인 실험 {challenges.length}개입니다. 누르면 실제 작품이 열립니다.
        </p>
      </header>

      <div className="mt-10">
        <ChallengeGallery />
      </div>

      <p className="edge mt-8 text-center text-sm text-soft">
        작품을 열면 좌우 화살표 키로 넘기고 Esc로 닫을 수 있습니다.
      </p>
    </div>
  );
}
