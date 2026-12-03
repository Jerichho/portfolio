import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const image = project.images[0];
  const href = `/projects/${project.slug}`;
  return (
    <article className="project-tile">
      <Link href={href} aria-label={`Read the ${project.title} case study`} className="project-cover">
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
          sizes="(min-width: 800px) 510px, 90vw" />
      </Link>
      <p className="project-context">{project.context}</p>
      <h3 className="project-title"><Link href={href}>{project.title}</Link></h3>
      <p className="project-summary">{project.summary}</p>
      <Link href={href} className="ink-link" aria-label={`Read case study for ${project.title}`}>Read case study <span aria-hidden="true">→</span></Link>
    </article>
  );
}
