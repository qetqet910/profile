import { projects } from "@/data/projects";
import { ProjectCase } from "@/features/home/project-case";

// 종이 색을 번갈아 깔아 프로젝트마다 한 장씩 넘기는 느낌을 준다.
const sheets = ["ink", "paper", "ink", "paper"] as const;

export function Projects() {
  return (
    <>
      {projects.map((project, index) => (
        <article
          key={project.slug}
          // 첫 프로젝트가 #projects, 나머지는 slug가 앵커다.
          id={index === 0 ? "projects" : project.slug}
          data-sheet={sheets[index % sheets.length]}
          data-nav="projects"
          className={index % 2 === 0 ? "sheet-ink" : "sheet-paper"}
        >
          <ProjectCase project={project} index={index} />
        </article>
      ))}
    </>
  );
}
