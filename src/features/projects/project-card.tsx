"use client";

import { Project } from "@/data/projects";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Link as LinkIcon, Layers } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick: () => void;
}

export function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10"
      onClick={onClick}
      style={{ viewTransitionName: project.slug === 'css-challenges' ? 'challenges-gallery' : 'none' } as React.CSSProperties}
    >
      {/* Image Section */}
      <div className="relative aspect-video w-full overflow-hidden bg-muted/20">
        <Image
          src={project.images[0] || "/placeholder/project-default.svg"}
          alt={project.title}
          fill
          className="object-cover transition-all duration-700 grayscale group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-60" />
        
        {/* Role Badge (Floating) */}
        <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          {project.role}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl font-bold leading-tight text-white group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
              {project.summary}
            </p>
          </div>
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all hover:bg-primary hover:text-black group-hover:scale-110"
          >
            <ArrowUpRight className="h-5 w-5" />
          </div>
        </div>

        {/* Problem & Solution (Revealed/Highlighted on Hover) */}
        <div className="mb-6 space-y-3 rounded-xl border border-white/5 bg-white/5 p-4 text-sm transition-colors group-hover:border-white/10 group-hover:bg-white/10">
            <div className="flex gap-2">
                <span className="shrink-0 font-bold text-red-400">Problem:</span>
                <span className="text-muted-foreground line-clamp-1">{project.problem}</span>
            </div>
            <div className="flex gap-2">
                <span className="shrink-0 font-bold text-emerald-400">Solution:</span>
                <span className="text-muted-foreground line-clamp-1">{project.solution}</span>
            </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-auto">
          <div className="flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((tech) => (
              <Badge 
                key={tech} 
                variant="outline" 
                className="bg-transparent border-white/10 text-muted-foreground group-hover:border-primary/30 group-hover:text-primary transition-colors"
              >
                {tech}
              </Badge>
            ))}
            {project.stack.length > 4 && (
               <Badge variant="outline" className="bg-transparent border-white/10 text-muted-foreground">
                 +{project.stack.length - 4}
               </Badge>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
