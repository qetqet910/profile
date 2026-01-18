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
    slug: "system-monitor",
    title: "Tauri 기반 시스템 리소스 모니터asd",
    summary:
      "Tauri와 React를 활용하여 구축한 고성능 데스크톱 애플리케이션입니다. 시스템 리소스 효율성과 네이티브 통합에 중점을 두었습니다.",
    role: "개인 개발자",
    stack: ["Tauri", "React", "Rust", "Tailwind"],
    tags: ["데스크톱 앱", "성능 최적화", "네이티브"],
    links: [
      { label: "Github Repo", href: "https://github.com/qetqet910" },
      { label: "Live Demo", href: "#" }
    ],
    images: ["/placeholder/preview.png"],
    problem:
      "기존의 Electron 기반 앱들은 과도한 RAM 사용량(800MB+)으로 인해 저사양 기기에서 사용자들의 불편을 초래했습니다.",
    solution:
      "Rust의 안전성과 작은 번들 크기를 활용하기 위해 Tauri로 마이그레이션했습니다. 대규모 데이터 세트를 위해 가상화 리스트를 구현했습니다.",
    result:
      "설치 파일 크기를 120MB에서 4MB로 줄였으며, 메모리 사용량을 90% 이상 절감했습니다.",
    architecture:
      "UI와 비즈니스 로직을 분리하기 위해 Clean Architecture를 적용했습니다. 최소 지연 시간을 위해 IPC 통신 브릿지를 최적화했습니다.",
    tradeoffs: [
      "Tauri를 선택함으로써 Electron에 비해 플러그인 생태계가 좁아, 직접 Rust로 커스텀 구현이 필요한 부분이 많았습니다.",
      "초기에는 Rust의 엄격한 타입 체크로 인해 개발 속도가 더뎠으나, 결과적으로 런타임 에러를 방지할 수 있었습니다."
    ]
  },
  {
    slug: "public-admin-system",
    title: "공공기관 통합 데이터 관리 플랫폼",
    summary:
      "공공기관 및 민간 기업을 위한 대규모 웹서비스 구축 프로젝트입니다. 전자정부프레임워크를 기반으로 안정적인 시스템을 설계했습니다.",
    role: "백엔드 개발자 (펜타코드)",
    stack: ["Spring Boot", "JPA", "MariaDB", "eGovFramework"],
    tags: ["공공기관", "빅데이터", "유지보수"],
    links: [
      { label: "Case Study", href: "#" }
    ],
    images: ["/placeholder/project-2.jpg"],
    problem:
      "기존의 레거시 시스템은 데이터 증가에 따른 쿼리 속도 저하와 복잡한 비즈니스 로직 관리의 어려움을 겪고 있었습니다.",
    solution:
      "Spring Boot와 JPA를 도입하여 코드 가독성과 생산성을 높였으며, DB 인덱싱 최적화를 통해 쿼리 성능을 개선했습니다.",
    result:
      "기존 대비 데이터 처리 속도를 40% 향상시켰으며, 공공기관 보안 표준을 준수하는 견고한 시스템을 구축했습니다.",
    architecture:
      "Spring MVC 기반의 계층형 아키텍처를 사용했으며, 전자정부프레임워크 표준 가이드를 준수하여 확장성을 확보했습니다.",
    tradeoffs: [
      "최신 기술 도입과 기존 레거시(PHP) 시스템 간의 데이터 동기화 문제로 초기 설계에 많은 시간이 소요되었습니다.",
      "표준 프레임워크 준수로 인해 자유로운 아키텍처 구성에는 제약이 있었으나, 유지보수 측면에서는 큰 이점을 얻었습니다."
    ]
  },
  {
    slug: "competition-award",
    title: "기능경기대회 웹디자인 및 개발 수상작",
    summary:
      "디자인 감각과 기술적 완성도가 조화를 이룬 프로젝트로, 제한된 시간 내에 최적의 UX를 구현하는 데 집중했습니다.",
    role: "메인 개발자 (기능반)",
    stack: ["JavaScript", "PHP", "CSS3", "MySQL"],
    tags: ["웹디자인", "수상작", "풀스택"],
    links: [
      { label: "Awards Info", href: "#" }
    ],
    images: ["/placeholder/project-1.jpg"],
    problem:
      "대회 특성상 며칠이라는 짧은 시간 안에 기획부터 디자인, 개발까지 완벽하게 마무리해야 하는 고도의 집중력이 필요했습니다.",
    solution:
      "재사용 가능한 컴포넌트 구조를 미리 설계하고, Vanilla JS와 PHP를 활용하여 별도의 라이브러리 없이도 견고한 기능을 구현했습니다.",
    result:
      "인천 지방기능경기대회 1위(금메달)를 포함하여 다수의 대회에서 입상하며 기술력을 인정받았습니다.",
    architecture:
      "프론트엔드와 백엔드가 긴밀하게 연결된 모놀리식 구조이며, 사용자 경험을 극대화하기 위한 반응형 웹 디자인을 적용했습니다.",
    tradeoffs: [
      "최신 프레임워크(React 등) 대신 순수 기술 위주로 구현해야 했으나, 이를 통해 웹의 기초 원리를 깊이 있게 이해할 수 있었습니다.",
      "제한된 시간 내에 기능을 구현하기 위해 일부 복잡한 기능은 간소화하고 핵심 사용자 경험에 집중했습니다."
    ]
  }
];

export const projectTags = Array.from(
  new Set(projects.flatMap((project) => project.tags))
);