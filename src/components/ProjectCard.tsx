import Link from 'next/link';

export default function ProjectCard({ title, description, url }: { title: string; description: string; url: string; }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className="card block hover:shadow-lg transition">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-white/70 mt-2">{description}</p>
    </a>
  );
}
