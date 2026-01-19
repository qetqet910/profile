import { ChallengeGallery } from "@/features/challenges/challenge-gallery";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CSS Challenges | Pure HTML & CSS Experiments",
  description: "A collection of daily CSS challenges and pure HTML/CSS experiments exploring the limits of web design without JavaScript."
};

export default function ChallengesPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container px-6 max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-6">
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            The Era of <span className="text-primary">Pure CSS.</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            AI 이전 시대, 오직 HTML과 CSS만으로 웹의 표현 한계를 탐구했던 기록들입니다.<br/>
            JavaScript 없이 구현된 인터랙션과 디자인 실험들을 3D 갤러리로 만나보세요.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
             <span className="px-3 py-1 rounded-full bg-secondary/50 border border-white/5">Pure HTML</span>
             <span className="px-3 py-1 rounded-full bg-secondary/50 border border-white/5">No JS Frameworks</span>
             <span className="px-3 py-1 rounded-full bg-secondary/50 border border-white/5">Daily Publishing</span>
          </div>
        </div>

        <div style={{ viewTransitionName: 'challenges-gallery' } as React.CSSProperties}>
          <ChallengeGallery />
        </div>
        
        <div className="mt-16 text-center">
            <p className="text-sm text-muted-foreground">
                Tip: 카드를 드래그하거나 화살표를 눌러 넘겨볼 수 있습니다.
            </p>
        </div>
      </div>
    </main>
  );
}
