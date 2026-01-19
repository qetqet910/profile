"use client";

import { motion } from "framer-motion";
import { Project } from "@/data/projects";
import { X, ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import { Link } from "next-view-transitions"; // Changed import
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blurDataURL } from "@/lib/blur";

interface ProjectDetailSheetProps {
  project: Project;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  hasNext?: boolean;
  hasPrev?: boolean;
}

export function ProjectDetailSheet({
  project,
  onClose,
}: ProjectDetailSheetProps) {
  // Body scroll lock removed to prevent layout shift/sticky breakage
  
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center isolator p-4 md:p-8">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[101]"
      />

      {/* Modal Panel (Changed from Side Sheet to Centered Dialog) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative z-[110] h-[85vh] w-full max-w-5xl overflow-hidden rounded-3xl bg-card border border-white/10 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()} 
      >
        {/* Close Button - Floating inside */}
        <div className="absolute top-4 right-4 z-[120]">
             <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="h-9 w-9 rounded-full bg-black/50 hover:bg-black/70 text-white border border-white/10 backdrop-blur-md transition-transform hover:scale-105"
             >
                <X className="h-4 w-4" />
             </Button>
        </div>

        {/* Scrollable Container */}
        <div 
            className="flex-1 overflow-y-auto scrollbar-hide overscroll-contain"
            data-lenis-prevent="true"
            onWheel={(e) => e.stopPropagation()}
        >
            
            {/* Hero Image Section */}
            <div className="relative aspect-video w-full overflow-hidden bg-muted">
                <Image
                    src={project.images[0] || "/placeholder/project-default.svg"}
                    alt={project.title}
                    fill
                    className="object-cover"
                    placeholder="blur"
                    blurDataURL={blurDataURL}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                
                <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-display text-4xl md:text-6xl font-bold leading-tight"
                    >
                        {project.title}
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-muted-foreground mt-4 text-lg md:text-xl max-w-2xl"
                    >
                        {project.summary}
                    </motion.p>
                </div>
            </div>

            {/* Content Body */}
            <div className="p-8 md:p-12 space-y-16 max-w-4xl mx-auto pb-32">
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                        <Badge key={tech} variant="outline" className="border-primary/20 bg-primary/5 text-primary px-4 py-1.5 text-sm">
                            {tech}
                        </Badge>
                    ))}
                </div>

                {/* Problem & Solution Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-red-400">Problem</h3>
                        <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-blue-400">Solution</h3>
                        <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
                    </div>
                </div>

                {/* Result Highlight */}
                <div className="bg-secondary/5 border border-white/5 rounded-2xl p-8">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-400 mb-4">Impact & Result</h3>
                    <p className="text-xl md:text-2xl font-medium leading-relaxed">
                        {project.result}
                    </p>
                </div>

                {/* Architecture */}
                <div className="space-y-6">
                    <h3 className="font-display text-2xl font-bold">Architecture & approach</h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                        {project.architecture}
                    </p>
                </div>

                {/* Trade-offs */}
                <div className="space-y-6">
                    <h3 className="font-display text-2xl font-bold">Trade-offs</h3>
                    <ul className="grid gap-4">
                        {project.tradeoffs.map((item, i) => (
                            <li key={i} className="flex gap-4 items-start p-4 rounded-xl bg-secondary/5 border border-white/5">
                                <span className="text-primary font-bold text-lg leading-none mt-0.5">0{i+1}</span>
                                <span className="text-muted-foreground leading-relaxed">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-8 border-t border-white/10">
                     {project.links.map((link) => {
                        const isInternal = link.href.startsWith('/');
                        const ButtonContent = (
                            <>
                                {link.label.includes("Github") ? <Github className="mr-2 h-5 w-5"/> : <ExternalLink className="mr-2 h-5 w-5"/>}
                                {link.label}
                            </>
                        );

                        return (
                            <Button 
                                key={link.href} 
                                asChild 
                                size="lg" 
                                className="flex-1 text-base" 
                                variant={link.label.includes("Github") ? "outline" : "default"}
                                style={isInternal && project.slug === 'css-challenges' ? { viewTransitionName: 'challenges-gallery' } as React.CSSProperties : undefined}
                            >
                                {isInternal ? (
                                    <Link href={link.href}>
                                        {ButtonContent}
                                    </Link>
                                ) : (
                                    <a href={link.href} target="_blank" rel="noreferrer">
                                        {ButtonContent}
                                    </a>
                                )}
                            </Button>
                        );
                     })}
                </div>

            </div>
        </div>
      </motion.div>
    </div>
  );
}