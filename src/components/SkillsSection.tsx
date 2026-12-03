import SectionHeading from "@/components/SectionHeading";
import { skillCategories } from "@/data/skills";

export default function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="portfolio-section">
      <SectionHeading id="skills-heading" title="Technical skills" />
      <dl className="skill-list">
        {skillCategories.map(({ name, items }) => (
          <div key={name} className="grid gap-1 pb-3 sm:grid-cols-[12rem_1fr] sm:gap-4">
            <dt className="font-medium">{name}</dt>
            <dd className="leading-relaxed">{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
