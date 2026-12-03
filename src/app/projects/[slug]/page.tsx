import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { featuredProjects } from "@/data/projects";
import { getSiteUrl } from "@/lib/site";

type PageProps = { params: { slug: string } };

function getProject(slug: string) {
  return featuredProjects.find((project) => project.slug === slug) ?? notFound();
}

export function generateStaticParams() {
  return featuredProjects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProject(params.slug);
  const title = `${project.title} | Jericho Christopher Guiang`;
  const url = getSiteUrl();
  const canonical = url ? new URL(`/projects/${project.slug}`, url) : undefined;
  return {
    title, description: project.summary,
    alternates: { canonical },
    openGraph: { title, description: project.summary, url: canonical, type: "article" },
    twitter: { title, description: project.summary, card: "summary" },
  };
}

export default function CaseStudy({ params }: PageProps) {
  const project = getProject(params.slug);
  return (
    <article className="case-study">
      <Link href="/#projects" className="ink-link">← Selected projects</Link>
      <header className="case-heading">
        <p className="project-context">{project.context}</p>
        <h1>{project.title}</h1>
        <p className="intro-copy">{project.summary}</p>
      </header>
      <div className="case-layout">
        <aside>
          <h2>Technologies</h2>
          <p>{project.stack.join(", ")}</p>
          <a className="ink-link" href={project.githubUrl}>Source on GitHub ↗</a>
        </aside>
        <div>
          {project.sections.map(({ title, paragraphs, steps }) => (
            <section key={title} className="case-section">
              <h2>{title}</h2>
              {paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {steps && <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>}
            </section>
          ))}
          <section className="case-section">
            <h2>{project.images.length > 1 ? "Screenshots" : "Instructor dashboard"}</h2>
            {project.images.map((image) => (
              <figure key={image.src}>
                <a href={image.src} aria-label={`Open full-size image: ${image.alt}`}>
                  <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 768px) 680px, 90vw" />
                </a>
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </section>
          <Link href="/#projects" className="ink-link">← All projects</Link>
        </div>
      </div>
    </article>
  );
}
