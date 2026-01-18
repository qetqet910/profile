import { siteConfig } from "@/lib/site";
import { projects } from "@/data/projects";

export default function sitemap() {
  const baseUrl = siteConfig.url;

  const routes = ["", "/projects", "/about", "/contact"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date()
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date()
  }));

  return [...routes, ...projectRoutes];
}
