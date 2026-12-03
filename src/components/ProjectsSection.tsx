import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { featuredProjects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="portfolio-section">
      <SectionHeading id="projects-heading" title="Selected projects" />
      <div className="projects-grid">
        {featuredProjects.map((project) => <ProjectCard key={project.githubUrl} project={project} />)}
      </div>
    </section>
  );
}
