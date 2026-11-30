import { Hero } from "@/features/home/sections/hero";
import { ExperienceSection } from "@/features/home/sections/experience-section";
import { ProjectsSection } from "@/features/home/sections/projects-section";
import { SkillsSection } from "@/features/home/sections/skills-section";
import { BackgroundSection } from "@/features/home/sections/background-section";
import { ContactSection } from "@/features/home/sections/contact-section";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <Hero />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <BackgroundSection />
      <ContactSection />
    </div>
  );
}
