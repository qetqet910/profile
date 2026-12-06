import { Hero } from "@/features/home/hero";
import { Journey } from "@/features/home/journey";
import { Projects } from "@/features/home/projects";
import { Archive, Background } from "@/features/home/records";
import { Skills } from "@/features/home/skills";
import { Contact } from "@/features/home/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Journey />
      <Projects />
      <Archive />
      <Skills />
      <Background />
      <Contact />
    </>
  );
}
