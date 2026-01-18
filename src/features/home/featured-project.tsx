"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Project } from "@/data/projects";
import { blurDataURL } from "@/lib/blur";

export function FeaturedProject({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.8 }}
      className="group relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all hover:bg-white/10"
    >
      <Link href={`/projects/${project.slug}`} className="flex flex-col md:flex-row">
        {/* Project Image Teaser */}
        <div className="relative h-48 w-full shrink-0 overflow-hidden md:h-auto md:w-2/5">
          <Image
            src={project.images[0] || "/placeholder/project-default.svg"}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            placeholder="blur"
            blurDataURL={blurDataURL}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent md:hidden" />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center p-6 md:w-3/5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-primary">
            <span>Featured Project</span>
            <span className="h-1 w-1 rounded-full bg-primary" />
            <span>{project.stack[0]}</span>
          </div>
          
          <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-foreground">
            {project.title}
          </h3>
          
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {project.summary}
          </p>

          <div className="mt-6 flex items-center text-sm font-medium text-foreground transition-colors group-hover:text-primary">
            케이스 스터디 보기 <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
