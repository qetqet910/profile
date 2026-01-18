"use client";

import { motion, useReducedMotion } from "framer-motion";

const steps = [
  {
    title: "2026.02(예정)",
    role: "(주)아이퀘스트",
    body: "2026년 2월 (주)아이퀘스트에 개발자로 입사할 예정입니다."
  },
  {
    title: "2024.02 - 2025.11",
    role: "대한민국 공군 (병장 만기 전역)",
    body: "군 복무 기간을 자기계발의 기회로 활용했습니다. 일과 후 시간을 쪼개어 정보처리산업기사, SQLD 자격증을 취득하고, 개인 프로젝트를 진행하며 개발 감각을 유지하고 발전시켰습니다."
  },
  {
    title: "2023.03 ~ 2028.02(졸업 예정)",
    role: "한양대학교 ERICA 입학",
    body: "스마트융합공학부 스마트ICT융합전공에 입학하여 컴퓨터 공학 기초와 융합 기술에 대한 학습을 시작했습니다."
  },
  {
    title: "2021.09 - 2023.01",
    role: "펜타코드 - 백엔드 개발 실습생",
    body: "고등학교 현장실습생으로 근무했습니다. 공공기관 및 민간 기업의 웹서비스를 구축하고 유지보수했으며, Spring Boot, JPA, 전자정부프레임워크, PHP 등을 실무에서 활용했습니다."
  },
  {
    title: "2020.03 - 2023.01",
    role: "인평자동차고등학교 (웹디자인 및 개발 기능반)",
    body: "자동차IT과 전공. 방과후 기능반 활동을 통해 HTML, CSS, JS, PHP 등 웹 기술을 심도 있게 학습하고 지방/전국 기능경기대회에 출전하여 다수의 수상을 기록했습니다."
  }
];

export function Timeline() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-8 border-l border-white/10 pl-8 ml-4">
      {steps.map((step, index) => (
        <motion.div
          key={step.title}
          initial={reduceMotion ? false : { opacity: 0, x: -20 }}
          whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="relative"
        >
          {/* Dot */}
          <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-2 border-background bg-primary" />
          
          <p className="font-display font-bold text-lg">{step.title}</p>
          <p className="text-sm font-medium text-primary mb-2">{step.role}</p>
          <p className="text-sm text-muted-foreground leading-relaxed">{step.body}</p>
        </motion.div>
      ))}
    </div>
  );
}