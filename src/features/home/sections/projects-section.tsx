"use client";

import { useRef, useState } from "react";
import { projects, Project } from "@/data/projects";
import { ProjectDetailSheet } from "@/features/projects/project-detail-sheet";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ProjectsSection() {
  const targetRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

  return (
    <section ref={targetRef} id="projects" className="relative h-[350vh]">
      <div 
        className="sticky top-0 flex h-screen items-center overflow-hidden bg-background"
        style={{
            maskImage: "linear-gradient(to bottom, transparent 0%, black 10%, black 96%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 10%, black 96%, transparent 100%)"
        }}
      >
        
        {/* Section Header (Absolute) */}
        <div className="absolute left-8 top-24 z-20 md:left-20">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl">
                    Selected Works
                </h2>
                <p className="mt-4 max-w-xs text-sm text-muted-foreground md:text-base">
                    사용자 경험과 엔지니어링의<br />완벽한 조화를 추구합니다.
                </p>
            </motion.div>
        </div>

        {/* Horizontal Scroll Container */}
        <motion.div 
            style={{ x }} 
            className="flex gap-8 md:gap-16 pl-[20vw] md:pl-[35vw] pr-[5vw] items-center"
        >
          {projects.map((project) => (
            <ProjectCard 
                key={project.slug} 
                project={project} 
                onClick={() => setSelectedProject(project)}
            />
          ))}
        </motion.div>


      </div>

      {selectedProject && (
        <ProjectDetailSheet 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
    return (
        <div 
            onClick={onClick}
            className="group relative h-[45vh] w-[85vw] shrink-0 cursor-pointer overflow-hidden rounded-xl bg-neutral-900 md:h-[50vh] md:w-[60vw] lg:w-[50vw]"
        >
            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <Image
                    src={project.images[0] || "/placeholder/project-default.svg"}
                    alt={project.title}
                    fill
                    className="object-cover opacity-60 transition-opacity duration-500 group-hover:opacity-40"
                />
            </div>
            
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
                <div className="translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                    <div className="flex flex-wrap gap-2 mb-3">
                        {project.stack.slice(0, 3).map(tech => (
                            <Badge key={tech} variant="secondary" className="bg-white/10 text-[10px] md:text-xs text-white hover:bg-white/20 border-none backdrop-blur-sm px-2 py-0.5">
                                {tech}
                            </Badge>
                        ))}
                    </div>
                    <h3 className="font-display text-xl font-bold leading-snug text-white md:text-3xl lg:text-4xl max-w-[95%]">
                        {project.title}
                    </h3>
                    <div className="mt-3 flex items-center justify-between opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                        <span className="text-sm font-medium text-white/80">View Case Study</span>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">
                            <ArrowUpRight className="h-4 w-4" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}