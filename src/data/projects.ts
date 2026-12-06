export type ProjectLink = {
  label: string;
  href: string;
};

export type Decision = {
  title: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  period: string;
  status?: string;
  /** 프로젝트가 속한 분야를 한 줄로 */
  field: string;
  tagline: string;
  badges: string[];
  /** 앞 칸, 뒤 칸의 이름. 기본은 문제 / 해결 */
  labels?: [string, string];
  /** 어떤 불편에서 시작했는지 */
  problem: string;
  /** 그래서 무엇을 만들었는지 */
  solution: string;
  /** 저장소와 README에 적힌 사실에서만 뽑은 수치. 새 숫자를 만들지 않는다. */
  facts: { value: string; label: string }[];
  /** 고른 방식과 그 이유. 저장소 README, CLAUDE.md, 코드에 적힌 것만 쓴다. */
  decisions: Decision[];
  features: string[];
  tech: string[];
  release: string[];
  stack: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "hyperdesk",
    field: "VDI · 원격 접속",
    title: "HyperDesk",
    period: "2026.05 – 2026.11",
    tagline: "Windows에서 원격 세션 4개를 한 창에 두고, 키 하나로 넘나듭니다.",
    badges: ["Microsoft Store 정식 출시", "MIT 오픈소스", "v1.5.0"],
    problem:
      "고객사마다 개발 환경이 달라 Hyper-V VM과 RDP 세션을 최대 4개까지 동시에 띄워 작업해야 했지만, Windows에는 이 창들을 묶어 전환할 수단이 없었습니다.",
    solution:
      "mstsc, vmconnect, Horizon 클라이언트의 실제 창을 앱 안에 붙여 한 화면에서 전환하는 Windows 데스크톱 앱을 직접 만들었습니다.",
    facts: [
      { value: "4", label: "동시에 유지하는 세션" },
      { value: "7.5MB", label: "설치 파일" },
      { value: "15", label: "릴리스, v1.0.0(2026.06)에서 v1.5.0(2026.11)까지" },
      { value: "0", label: "텔레메트리와 외부 요청" }
    ],
    decisions: [
      {
        title: "캡처 대신 실제 창",
        body: "화면을 찍어 보여주거나 RDP 프로토콜을 다시 만들지 않고, 진짜 클라이언트 창을 슬롯에 붙입니다. 그래서 클립보드 공유나 저장된 Windows 자격 증명 같은 실제 클라이언트의 동작이 그대로 따라옵니다."
      },
      {
        title: "Electron 대신 Tauri",
        body: "Chromium을 같이 싣지 않고 Windows에 이미 있는 WebView2를 씁니다. 창 임베딩, 키보드 훅, Hyper-V PowerShell 브리지, 레지스트리 탐색은 Rust가 Win32 API를 직접 부릅니다. 그 결과 설치 파일이 약 7.5MB입니다."
      },
      {
        title: "AttachThreadInput 쓰지 않기",
        body: "임베디드 클라이언트에서 인증서나 자격 증명 대화상자가 뜰 때 HyperDesk까지 같이 멈추는 데드락을 피하려고, 입력 스레드를 서로 연결하지 않습니다."
      },
      {
        title: "자동 재연결 하지 않기",
        body: "클라이언트가 종료되거나 죽으면 슬롯이 알아채고 한 번에 재연결 버튼을 보여줍니다. 스스로 다시 붙지는 않아서, 로그오프한 세션이 되살아나지 않습니다."
      },
      {
        title: "모으는 데이터 없음",
        body: "텔레메트리, 계정, 외부 요청이 없고 비밀번호도 저장하지 않습니다. 로그인은 RDP와 Horizon 클라이언트가 맡습니다. 인터넷이 막힌 망에서도 그대로 돌아갑니다."
      }
    ],
    features: [
      "mstsc / vmconnect / Horizon 클라이언트의 실제 창을 소유 창(Win32 GWLP_HWNDPARENT)으로 붙여 슬롯 위에 유지 (화면 캡처·프로토콜 재구현 아님)",
      "4개 세션 동시 유지, Alt+1~4로 재연결 없이 즉시 전환. 가려진 슬롯도 계속 실행",
      "VM 이름으로 vmconnect 창을 찾아 맞는 슬롯에 배치, 전체 화면은 앱 전체와 VM 전용 두 가지",
      "VM 시작·중지, 스냅샷, VM별 리소스 모니터링, Hyper-V 이벤트 로그, Ctrl+K 커맨드 팔레트",
      "rdp:// 링크 연결, 다크·라이트·Windows 9x 레트로 테마, 한국어·영어"
    ],
    tech: [
      "Tauri v2 + Rust (WebView2): 창 임베딩, 저수준 키보드 훅, Hyper-V PowerShell 브리지, 레지스트리 기반 호스트 탐색",
      "React 19 + TypeScript, TanStack Query, Framer Motion, Recharts",
      "엄격한 CSP와 단일 타입드 커맨드 모듈로 웹↔네이티브 경계 통제"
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
    field: "PKM · 노트와 일정",
    title: "Notia",
    period: "2025.04 – 2026.07",
    status: "아카이브",
    tagline: "#태그로 정리하고, @로 약속을 잡는 가벼운 노트.",
    badges: ["도메인 만료로 서비스 종료", "BSD-2-Clause", "웹 · PWA · 데스크톱"],
    problem: "메모 앱, 캘린더, 일정 관리 앱을 오가며 쓰는 게 번거로웠습니다. 앱을 바꿀 때마다 드는 컨텍스트 스위칭 비용을 줄이고 싶었습니다.",
    solution:
      "노트를 쓰다가 태그 정리와 일정 등록까지 한 번에 끝내는 노트 앱을 만들었고, 저사양 PC에서도 가볍게 돌아가는 걸 우선했습니다.",
    facts: [
      { value: "566", label: "커밋" },
      { value: "6", label: "릴리스, v1.0.0(2025.12)에서 v1.3.0(2026.06)까지" },
      { value: "3", label: "OS 설치 파일: Windows, macOS, Linux" },
      { value: "2", label: "기호로 끝나는 사용법: # 와 @" }
    ],
    decisions: [
      {
        title: "기호 두 개로 끝내기",
        body: "#태그와 @리마인더만 익히면 됩니다. \"@내일 3시 클라이언트 미팅.\"처럼 마침표로 문장을 끝내면 시간을 읽어 캘린더에 넣고 알림을 보냅니다."
      },
      {
        title: "가져가기 쉬운 마크다운",
        body: "표준 마크다운과 Mermaid 문법을 지원해서, 쓴 글을 Obsidian이나 블로그 같은 다른 곳으로 옮길 수 있습니다."
      },
      {
        title: "오프라인은 로컬, 온라인은 동기화",
        body: "연결이 없을 때는 로컬 SQLite에 저장하고, Supabase(PostgreSQL, Auth, Realtime)로 기기 간 동기화를 합니다."
      },
      {
        title: "느린 PC를 기준으로",
        body: "저사양에서도 빠르게 도는 걸 먼저 봤습니다. 웹, PWA, Tauri 데스크톱 앱 중 환경에 맞는 걸 쓰면 됩니다."
      },
      {
        title: "테스트는 두 겹",
        body: "noteParser 같은 프런트 로직은 Vitest로, 데스크톱 쪽 Rust 로직은 cargo test로 확인하고, 정적 분석은 Qodana로 돌립니다."
      }
    ],
    features: [
      "#태그로 노트 자동 분류, 태그별 모아보기",
      "@리마인더: \"@내일 오후 3시 클라이언트 미팅.\"처럼 쓰면 시간을 읽어 캘린더에 넣고 알림을 보냄",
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
  /** 공개 링크가 없는 작업은 비워 두고 note로 알린다. */
  href?: string;
  note?: string;
};

export const archive: ArchiveItem[] = [
  {
    title: "SAP B1 AI",
    description:
      "AX · SAP Business One 데이터를 채팅으로 조회하는 AI 어시스턴트. AI는 읽기만 하고, 쓰기는 사람이 승인한 뒤 그 사람의 B1 권한으로만 일어납니다 (C# .NET 10, React, TypeScript, Node.js, SAP Service Layer, MCP)",
    note: "회사 업무 · 비공개 · 개발 중"
  },
  {
    title: "Bluemine",
    description:
      "ITSM · IR · 컨설턴트와 개발자가 쓰는 사내 이슈 포털. Redmine 3.4를 6.1.3으로 이관하고 화면을 재설계했습니다 (Redmine 6.1.3, Ruby, SCSS, JavaScript, MySQL, Python)",
    note: "회사 업무 · 비공개"
  },
  {
    title: "B1DevKit",
    description:
      "애드온 화면설계서(xlsx)를 분석해 SRF와 C# 뼈대 코드를 만드는 도구 모음. CLI, MCP 서버, Agent Skill (C#, .NET 10)",
    note: "회사 업무 · PoC · 비공개"
  },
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
