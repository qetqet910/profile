"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface SkillItem {
  name: string;
  slug: string; // simpleicons.org slug
  color: string; // brand hex color (without #)
}

interface SkillCategory {
  title: string;
  count: number;
  headerColor: string;
  skills: SkillItem[];
}

// Simple Icons slugs usually match the name lowercase, but some differ (e.g. cplusplus)
const skillCategories: SkillCategory[] = [
  {
    title: "업무에도 활용해요.",
    count: 7,
    headerColor: "bg-red-500/10 text-red-500",
    skills: [
      { name: "HTML5", slug: "html5", color: "E34F26" },
      { name: "CSS3", slug: "css", color: "1572B6" },
      { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
      { name: "React", slug: "react", color: "61DAFB" },
      { name: "TypeScript", slug: "typescript", color: "3178C6" },
      { name: "Web Standard", slug: "unitednations", color: "009EDB" }, // Using W3C as proxy or fallback
    ],
  },
  {
    title: "어느 정도 사용할 줄 알아요.",
    count: 6,
    headerColor: "bg-blue-500/10 text-blue-500",
    skills: [
      { name: "Git", slug: "git", color: "F05032" },
      { name: "GitHub Actions", slug: "githubactions", color: "2088FF" },
      { name: "React Native", slug: "react", color: "61DAFB" },
      { name: "PostgreSQL", slug: "postgresql", color: "4169E1" },
      { name: "Next.js", slug: "nextdotjs", color: "white" },
      { name: "Supabase", slug: "supabase", color: "3ECF8E" },
      { name: "Tauri", slug: "tauri", color: "FFC131" },
    ],
  },
  {
    title: "보고 이해할 수는 있어요.",
    count: 7,
    headerColor: "bg-gray-500/10 text-gray-400",
    skills: [
      { name: "Java", slug: "openjdk", color: "white" },
      { name: "JSP", slug: "openjdk", color: "F37626" },
      { name: "JSTL", slug: "openjdk", color: "F37626" },
      { name: "Spring", slug: "spring", color: "6DB33F" },
      { name: "MySQL", slug: "mysql", color: "4479A1" },
      { name: "PHP", slug: "php", color: "777BB4" },
      { name: "Three.js", slug: "threedotjs", color: "white" },
    ],
  },
];

export default function SkillsChart() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
      {skillCategories.map((category, idx) => (
        <div key={idx} className="flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-center justify-between px-1">
            <div className={`px-3 py-1 rounded-md text-xs font-bold ${category.headerColor}`}>
              {category.title}
            </div>
            <span className="text-xs text-muted-foreground font-medium">{category.count}</span>
          </div>

          {/* Skill List */}
          <div className="flex flex-col gap-2">
            {category.skills.map((skill, sIdx) => {
                // Simple Icons CDN
                const iconUrl = `https://cdn.simpleicons.org/${skill.slug}/${skill.color}`;
                
                return (
                    <motion.div
                        key={sIdx}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: (idx * 0.1) + (sIdx * 0.05) }}
                        viewport={{ once: true }}
                        className="group flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-[#1a1a1a] hover:bg-[#222] hover:border-white/20 transition-all shadow-sm hover:shadow-md"
                    >
                        <div className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/5 p-1">
                             {/* eslint-disable-next-line @next/next/no-img-element */}
                             <img 
                                src={iconUrl} 
                                alt={skill.name}
                                className="h-full w-full object-contain opacity-90 transition-transform group-hover:scale-110"
                                loading="lazy"
                             />
                        </div>
                        <span className="text-[13px] font-bold tracking-tight text-gray-300 group-hover:text-white transition-colors">
                            {skill.name}
                        </span>
                    </motion.div>
                );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
