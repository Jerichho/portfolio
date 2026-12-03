export default function SectionHeading({ id, title }: { id: string; title: string }) {
  return <h2 id={id} className="section-title">{title}</h2>;
}
