import { Hero } from "@/features/home/hero-spa";
import { AboutSection } from "@/features/home/sections/about-section";
import { ProjectsSection } from "@/features/home/sections/projects-section";
import { ContactSection } from "@/features/home/sections/contact-section";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
