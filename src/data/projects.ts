export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  period: string;
  status?: string;
  summary: string;
  features: string[];
  tech: string[];
  release: string[];
  stack: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "hyperdesk",
    title: "HyperDesk",
    period: "2026.05 – 2026.11",
    summary:
      "고객사마다 개발 환경이 달라 Hyper-V VM과 RDP 세션을 최대 4개까지 동시에 띄워 작업해야 했지만, Windows에는 이 창들을 묶어 전환할 수단이 없었습니다. 이 문제를 직접 해결하기 위해 만든 Windows 데스크톱 앱입니다.",
    features: [
      "mstsc / vmconnect / Horizon 클라이언트의 실제 창을 Win32 SetParent로 앱 안에 임베딩 (화면 캡처·프로토콜 재구현 아님)",
      "4개 세션 동시 유지, Alt+1~4로 재연결 없이 즉시 전환",
      "VM 시작·중지, 스냅샷, 리소스 모니터링, Hyper-V 이벤트 로그, Ctrl+K 커맨드 팔레트"
    ],
    tech: [
      "Tauri v2 + Rust: 창 임베딩, 저수준 키보드 훅, Hyper-V PowerShell 브리지, 레지스트리 기반 호스트 탐색",
      "Electron 대신 WebView2 사용 → 설치 파일 약 7.5MB",
      "엄격한 CSP와 단일 타입드 커맨드 모듈로 웹↔네이티브 경계 통제",
      "AttachThreadInput 미사용으로 임베디드 클라이언트의 인증 대화상자 데드락 방지"
    ],
    release: ["Microsoft Store 정식 출시", "GitHub Actions 태그 기반 릴리스 자동화", "MIT 오픈소스"],
    stack: ["Tauri v2", "Rust", "React 19", "TypeScript", "TanStack Query", "Windows API"],
    links: [
      { label: "GitHub", href: "https://github.com/qetqet910/HyperDesk" },
      { label: "소개 페이지", href: "https://landinghyperdesk.netlify.app/" }
    ]
  },
  {
    slug: "notia",
    title: "Notia",
    period: "2025.04 – 2026.07",
    status: "아카이브",
    summary:
      "군 복무하면서 앱을 바꿔 가며 메모하고 일정 챙기는 게 번거로워서 만든 노트 앱입니다. 노트를 쓰다가 태그 정리와 일정 등록까지 한 번에 끝내는 게 목표였고, 저사양 PC에서도 가볍게 돌아가는 걸 우선했습니다.",
    features: [
      "#태그로 노트 자동 분류, 태그별 모아보기",
      "@리마인더: \"@내일 3시 클라이언트 미팅.\"처럼 쓰면 시간을 읽어 캘린더에 넣고 알림을 보냄",
      "CodeMirror 6 마크다운 에디터, Mermaid 다이어그램, [[위키링크]]",
      "캘린더 / 타임라인 뷰"
    ],
    tech: [
      "Supabase(PostgreSQL, Auth, Realtime)로 기기 간 동기화, 오프라인일 때는 로컬 SQLite에 저장",
      "Tauri v2 데스크톱 앱(알림, 자동 업데이트) + PWA",
      "Vitest, cargo test, Qodana 정적 분석"
    ],
    release: [
      "GitHub Actions로 Windows / macOS / Linux 설치 파일 빌드",
      "v1.0.0(2025.12)부터 v1.3.0(2026.06)까지 6번 릴리스, 커밋 566개",
      "BSD-2-Clause"
    ],
    stack: ["React", "TypeScript", "Zustand", "Supabase", "Tauri v2", "TailwindCSS"],
    links: [{ label: "GitHub", href: "https://github.com/qetqet910/Notia" }]
  }
];

export type ArchiveItem = {
  title: string;
  description: string;
  href: string;
};

export const archive: ArchiveItem[] = [
  {
    title: "Tauri v2 Note App Boilerplate",
    description: "Tauri v2 + React 19 스타터 킷. CodeMirror 6 에디터와 Rust 이미지 최적화 포함",
    href: "https://github.com/qetqet910/tauri-note-app-boilerplate"
  },
  {
    title: "Pure CSS Challenges",
    description: "기능반 시절 HTML과 CSS만으로 만든 데일리 퍼블리싱 50여 개",
    href: "/challenges"
  }
];
