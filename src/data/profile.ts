export type Experience = {
  company: string;
  role: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  bullets?: string[];
  tags?: string[];
};

export const experiences: Experience[] = [
  {
    company: "아이퀘스트",
    role: "책임",
    type: "정규직",
    period: "2026.02 – 현재",
    location: "서울",
    summary:
      "SAP Business One 애드온 개발과 유지보수를 맡고 있습니다. 고객사 요구사항에 맞춰 화면과 업무 로직을 만들고, 팀 개발 인프라도 함께 다룹니다.",
    tags: ["SAP Business One", "C#", "SAP HANA", "AX Engineer"]
  },
  {
    company: "대한민국 공군",
    role: "통신항법정비병",
    type: "병장 만기 전역",
    period: "2024.02 – 2025.11",
    location: "수원",
    summary: "F-5 전투기 통신·항법 계통 정비를 지원했습니다.",
    bullets: [
      "F-5 전투기 비행 전 점검(PR) 지원 및 조기 출근, 야근 수행",
      "항공기 통신·항법 계통(RT-1505, TACAN) 기본 점검 지원",
      "국군군수통합체계(DELIS)를 활용한 F-5 정비 자재 관리 및 이력 확인"
    ]
  },
  {
    company: "펜타코드(PENTACHORD)",
    role: "현장실습생",
    type: "계약직",
    period: "2021.08 – 2023.02",
    location: "인천",
    summary:
      "응용 소프트웨어를 개발·공급하는 웹 SI 업체에서 고등학교 현장실습생으로 일했습니다. 공공기관과 민간 기업 웹서비스 구축·유지보수에 참여했습니다.",
    tags: ["PHP", "Java", "Spring Boot", "JPA", "전자정부프레임워크"]
  }
];

export type Education = {
  school: string;
  degree: string;
  period: string;
  notes?: string[];
};

export const education: Education[] = [
  {
    school: "한양대학교 ERICA",
    degree: "학사, 스마트ICT융합전공",
    period: "2023.03 – 2028.02"
  },
  {
    school: "인평자동차고등학교",
    degree: "자동차IT과 · 웹디자인 및 개발 기능반",
    period: "2020.03 – 2023.01",
    notes: [
      "방과후 HTML, CSS, JS, PHP 등 웹 기술을 따로 공부하는 대회 준비반",
      "2023년 우수졸업생 기능반 강사"
    ]
  }
];

export type Certification = {
  name: string;
  issuer: string;
  date: string;
};

export const certifications: Certification[] = [
  { name: "정보처리기사", issuer: "한국산업인력공단", date: "2026.09" },
  { name: "정보처리산업기사", issuer: "한국산업인력공단", date: "2025.02" },
  { name: "SQLD", issuer: "한국데이터산업진흥원", date: "2024.09" },
  { name: "모던웹디자인 (273기)", issuer: "글로벌숙련기술진흥원", date: "2021.06" },
  { name: "정보처리기능사", issuer: "한국산업인력공단", date: "2021.05" },
  { name: "웹디자인기능사", issuer: "한국산업인력공단", date: "2021.04" }
];

export type Award = {
  title: string;
  issuer: string;
  date: string;
};

export const awards: Award[] = [
  {
    title: "인천 지방기능경기대회 웹디자인 및 개발 1위 (금메달)",
    issuer: "인천광역시기능경기위원회",
    date: "2022.04"
  },
  {
    title: "전국기능경기대회 웹디자인 및 개발 팀 챌린지 우수상",
    issuer: "국제기능올림픽대회 한국위원회",
    date: "2021.10"
  },
  {
    title: "인천 지방기능경기대회 웹디자인 및 개발 2위 (은메달)",
    issuer: "인천광역시기능경기위원회",
    date: "2021.04"
  }
];

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "ERP",
    items: ["SAP Business One", "SAP HANA", "C#", "SQL", "WPF", "ASP"]
  },
  {
    title: "Web · Desktop",
    items: ["React", "TypeScript", "JavaScript", "HTML/CSS", "Tauri v2", "Rust", "Windows API", "Webpack"]
  },
  {
    title: "그 외",
    items: ["Java", "PHP", "Python", "RAG", "Supabase", "Git", "GitHub Actions", "Redmine"]
  }
];
