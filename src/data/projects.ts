export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  stack: string[];
  tags: string[];
  links: ProjectLink[];
  images: string[];
  problem: string;
  solution: string;
  result: string;
  architecture: string;
  tradeoffs: string[];
};

export const projects: Project[] = [
  {
    slug: "notia",
    title: "Notia: 기억의 조각을 연결하세요",
    summary:
      "앱(캘린더, 메모장, TodoList의 전환 비용이 크다고 생각해 그것을 줄이기 위해 고안하여 만든 웹앱",
    role: "개인 개발자",
    stack: ["React", "TypeScript", "Tauri", "Supabase", "Zustand", "TailwindCSS"],
    tags: ["생산성", "데스크톱 앱", "오픈소스"],
    links: [
      { label: "Github Repo", href: "https://github.com/qetqet910/Notia" },
    ],
    images: ["/placeholder/project-1.webp"],
    problem:
      "개발 당시 군인이였기에 매일매일 뒤쳐지지 않게 할 일을 기록하였고, 사지방에서 쓸 수 있는 저사양 + 고성능의 통합 메모앱의 필요성을 느꼈습니다",
    solution:
      "Tauri를 활용하여 네이티브 수준의 성능을 확보하고, Supabase를 통해 실시간 동기화를 구현했습니다. 불필요한 기능을 배제하고 핵심 경험에 집중했습니다.",
    result:
      "저사양 기기에서도 즉각적인 로딩과 부드러운 인터랙션을 제공하며, 웹과 데스크톱 어디서든 끊김 없는 통합 노트 웹/앱 완성했습니다.",
    architecture:
      "Tauri + React 하이브리드 아키텍처를 채택했습니다. 로컬 우선 저장소 전략과 서버 동기화를 결합하여 오프라인 사용성을 보장합니다.",
    tradeoffs: [
      "Tauri의 웹뷰 기반 특성상 네이티브 UI 컴포넌트 활용에 일부 제약이 있었으나, shadcn/ui로 커스텀 디자인 시스템을 구축하여 극복했습니다.",
      "오프라인 동기화 로직 구현이 복잡했으나, 사용자 데이터의 안정성을 위해 필수적인 선택이었습니다."
    ]
  },
  {
    slug: "tauri-note-boilerplate",
    title: "Tauri v2 Note App Boilerplate",
    summary:
      "Tauri v2와 React 19를 기반으로 한 고성능 데스크톱 노트 앱 스타터 킷입니다. Notion 스타일의 에디터와 로컬 이미지 최적화 기능이 포함되어 있습니다.",
    role: "오픈소스 메인테이너",
    stack: ["Tauri v2", "React 19", "Rust", "CodeMirror 6", "TailwindCSS v4"],
    tags: ["Boilerplate", "DevTool", "Rust"],
    links: [
      { label: "Github Repo", href: "https://github.com/qetqet910/tauri-note-app-boilerplate" }
    ],
    images: ["/placeholder/project-2.jpg"],
    problem:
      "Tauri + CodeMirror 6 기반의 데스크톱 앱을 개발할 때, 파일 시스템 접근, 이미지 처리, 에디터 설정 등 반복적인 초기 세팅에 많은 시간이 소요됩니다.",
    solution:
      "CodeMirror 6 기반의 강력한 마크다운 에디터와 Rust 기반의 이미지 최적화(WebP 변환) 파이프라인을 미리 구축하여 제공합니다.",
    result:
      "개발자들이 복잡한 라이브러리의 초기 설정 없이 바로 비즈니스 로직 구현에 집중할 수 있는 환경을 제공하며, Tauri v2의 최신 기능을 쉽게 활용할 수 있게 돕습니다.",
    architecture:
      "Frontend(React)와 Backend(Rust)가 명확히 분리된 구조입니다. Rust 백엔드에서 무거운 파일 처리 작업을 담당하여 프론트엔드의 부하를 줄였습니다.",
    tradeoffs: [
      "최신 버전(React 19, Tauri v2)을 채택하여 안정성 검증이 필요할 수 있으나, 최신 기술 스택의 이점을 선제적으로 제공하는 데 초점을 맞췄습니다.",
      "특정 에디터(CodeMirror)에 의존성이 생기지만, 확장성과 커스터마이징 용이성을 고려하여 선택했습니다."
    ]
  },
  {
    slug: "css-challenges",
    title: "The Era of Pure CSS: 50+ Challenges",
    summary:
      "AI 이전 시대, 오직 HTML과 CSS만으로 웹의 표현 한계를 탐구했던 기록입니다. 50여 개의 데일리 퍼블리싱 작업을 3D 갤러리로 모았습니다.",
    role: "Sole Developer",
    stack: ["HTML5", "CSS3", "No JavaScript", "Daily Publishing"],
    tags: ["CSS Art", "Experimental", "Gallery"],
    links: [
      { label: "View Collection", href: "/challenges" }
    ],
    images: ["/placeholder/preview.png"],
    problem:
      "프레임워크와 라이브러리에 의존하다 보면 웹의 본질적인 구성 요소인 CSS와 HTML의 잠재력을 간과하기 쉽습니다.",
    solution:
      "매일 하나의 주제를 정해 JavaScript 없이 오직 CSS의 선택자와 속성만으로 인터랙티브한 웹 요소를 구현했습니다.",
    result:
      "CSS의 동작 원리를 깊이 이해하게 되었으며, 제약 사항 속에서 창의적인 해결책을 찾아내는 문제 해결 능력을 길렀습니다.",
    architecture:
      "각 챌린지는 독립적인 HTML/CSS 파일로 구성되어 있으며, 외부 의존성 없이 브라우저의 네이티브 렌더링 엔진만을 활용합니다.",
    tradeoffs: [
      "JavaScript를 사용하지 않아 복잡한 상태 관리는 불가능했지만, 이를 통해 CSS Checkbox Hack 등 창의적인 우회 방법을 익혔습니다.",
      "오래된 프로젝트들이라 최신 브라우저 정책(Samesite 등)이나 모바일 뷰포트 대응이 미흡할 수 있습니다."
    ]
  },
];

export const projectTags = Array.from(
  new Set(projects.flatMap((project) => project.tags))
);
