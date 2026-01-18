"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { projects, projectTags, Project } from "@/data/projects";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "./project-card";
import { ProjectDetailSheet } from "./project-detail-sheet";



export function ProjectsGrid() {

  const [query, setQuery] = useState("");

  const [activeTag, setActiveTag] = useState<string | null>(null);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);



  const filtered = useMemo(() => {

    return projects.filter((project) => {

      const matchesQuery =

        project.title.toLowerCase().includes(query.toLowerCase()) ||

        project.summary.toLowerCase().includes(query.toLowerCase());

      const matchesTag = activeTag ? project.tags.includes(activeTag) : true;

      return matchesQuery && matchesTag;

    });

  }, [query, activeTag]);



  return (

    <div className="space-y-6">

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <Input

          placeholder="Search projects..."

          value={query}

          onChange={(event) => setQuery(event.target.value)}

          aria-label="프로젝트 검색"

          className="md:max-w-sm bg-background/50 backdrop-blur"

        />

        <div className="flex flex-wrap items-center gap-2">

          <Button

            size="sm"

            variant={activeTag ? "ghost" : "secondary"}

            onClick={() => setActiveTag(null)}

            className="rounded-full"

          >

            All

          </Button>

          {projectTags.map((tag) => (

            <Badge

              key={tag}

              variant={activeTag === tag ? "default" : "outline"}

              className="cursor-pointer px-3 py-1 text-xs hover:bg-secondary/80"

              onClick={() => setActiveTag(tag)}

            >

              {tag}

            </Badge>

          ))}

        </div>

      </div>

      

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

      

              {filtered.map((project, index) => (

      

                <ProjectCard 

      

                  key={project.slug} 

      

                  project={project} 

      

                  index={index}

      

                  onClick={() => setSelectedProject(project)}

      

                />

      

              ))}

      

            </div>



      <AnimatePresence>

        {selectedProject && (

            <ProjectDetailSheet 

                project={selectedProject} 

                onClose={() => setSelectedProject(null)} 

            />

        )}

      </AnimatePresence>

    </div>

  );

}
