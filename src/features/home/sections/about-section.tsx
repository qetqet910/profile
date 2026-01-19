"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Timeline } from "@/components/timeline";
import SkillsChart from "@/components/skills-chart";
import { Award, CheckCircle2, Trophy } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const awards = [
  { title: "인천 지방기능경기대회 웹디자인 및 개발 1위 (금메달)", date: "2022.04" },
  { title: "대전 전국기능경기대회 웹디자인 및 개발 팀 챌린지 우수상", date: "2021.10" },
  { title: "인천 지방기능경기대회 웹디자인 및 개발 2위 (은메달)", date: "2021.04" },
];

const certifications = [
  "정보처리산업기사 (2025)",
  "SQLD (SQL 개발자) (2024)",
  "모던웹디자인 과정 수료 (2021)",
  "정보처리기능사 (2021)",
  "웹디자인기능사 (2021)",
  "경제, 시사(매경, TESAT)"
];

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <section id="about" ref={containerRef} className="py-24 relative overflow-hidden">
      <div className="container px-6 max-w-7xl mx-auto">
        <motion.div 
            style={{ scale, opacity }}
            className="rounded-[3.5rem] bg-secondary/5 border border-white/5 p-8 md:p-16 lg:p-20 backdrop-blur-3xl"
        >
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
             {/* Left: Manifesto & Info */}
             <div className="space-y-12">
                <div>
                   <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
                     Award-Winning <br />
                     <span className="text-primary">Craftsmanship.</span>
                   </h2>
                   <div className="mt-8 space-y-6 text-md text-muted-foreground leading-relaxed">
                     <p>
                       웹 기술의 극한을 탐구해왔습니다.<br/>
                       단순한 구현을 넘어, 성능과 심미성이 완벽하게 조화를 이루는 디지털 경험을 설계합니다.
                     </p>
                     <p>
                       <strong>Deep Dive & Detail:</strong><br/>
                       &quot;왜?&quot;라는 질문 없이 관성적으로 코드를 작성하지 않습니다. 
                       실습 경험과 군 복무 중의 끊임없는 자기계발을 통해,
                       어떤 환경에서도 최적의 솔루션을 찾아내는 <strong>Problem Solver</strong>입니다.
                     </p>
                   </div>
                </div>

                {/* Awards */}
                <div className="space-y-6">
                    <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                        <Trophy className="w-4 h-4 text-yellow-500" /> Awards
                    </h3>
                    <ul className="space-y-4">
                        {awards.map((award, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-sm md:text-base">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500/50 shrink-0" />
                                <div>
                                    <p className="font-medium text-sm">{award.title}</p>
                                    <p className="text-xs text-muted-foreground">{award.date}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Certifications */}
                <div className="space-y-6">
                    <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                        <Award className="w-4 h-4 text-primary" /> Certifications
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {certifications.map((cert, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <CheckCircle2 className="w-4 h-4 text-primary/50" />
                                <span>{cert}</span>
                            </div>
                        ))}
                    </div>
                </div>
             </div>

             {/* Right: Timeline */}
             <div className="space-y-12">
                 <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-8">Experience & Education</h3>
                    <Timeline />
                 </div>
             </div>
          </div>

          {/* Bottom: Skills Section (Full Width) */}
          <div className="pt-16 border-t border-white/5">
             <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Skill Proficiency</h3>
                    <div className="flex items-center gap-2">
                      <h4 className="font-display text-3xl font-bold">Tech Stack Board</h4>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-6 text-xs text-muted-foreground px-2">
                            Algorithm
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                          <DialogHeader>
                            <DialogTitle>Baekjoon Badge</DialogTitle>
                          </DialogHeader>
                          <a target="_blank" href="https://www.acmicpc.net/user/qetqet910">
                            <div className="flex justify-center p-4">
                              <Image 
                                src="http://mazassumnida.wtf/api/v2/generate_badge?boj=qetqet910" 
                                alt="qetqet910's Baekjoon Badge"
                                width={350}
                                height={150}
                                className="max-w-full h-auto"
                                unoptimized
                              />
                            </div>                          
                          </a>
                        </DialogContent>
                      </Dialog>
                    </div>
                </div>
                <p className="text-sm text-muted-foreground max-w-md">
                    프로젝트의 성격에 맞춰 최적의 기술을 선택하고 활용합니다. 
                    지속적인 학습을 통해 전문성을 확장하고 있습니다.
                </p>
             </div>
             <SkillsChart />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
