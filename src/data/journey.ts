import { experiences } from "@/data/profile";

// 경력 흐름 화면의 순서와 제목. 사실은 profile.ts에서만 가져온다. 학력·수상은 아래 기록 섹션에 있다.
const [iquest, pentachord] = experiences;

export type Stage = {
  word: string;
  weight: number;
  /** 폭을 채우는 글자 크기(vw). 글자 수에 따라 다르다. */
  size: number;
  period: string;
  place: string;
  role: string;
  summary: string;
  points: string[];
  tools: string[];
};

export const journey: Stage[] = [
  {
    word: "웹 SI",
    weight: 350,
    size: 38,
    period: pentachord.period,
    place: pentachord.company,
    role: pentachord.role,
    summary: pentachord.summary,
    points: [],
    tools: pentachord.tags ?? []
  },
  {
    word: "ERP",
    weight: 900,
    size: 46,
    period: iquest.period,
    place: iquest.company,
    role: iquest.role,
    summary: iquest.summary,
    points: iquest.bullets ?? [],
    tools: iquest.tags ?? []
  }
];
