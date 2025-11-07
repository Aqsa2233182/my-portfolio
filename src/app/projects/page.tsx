import ProjectCard from '../../components/ProjectCard';

export default function Projects() {
  const projects = [
    { title: 'Project 1', description: 'Live project on Vercel', url: 'https://66-9-losf.vercel.app/' },
    { title: 'Project 2', description: 'Another live demo', url: 'https://42-9.vercel.app/' },
    { title: 'Project 3', description: 'Project demo', url: 'https://project26-ten.vercel.app/' },
    { title: 'Project 4', description: 'Project demo', url: 'https://project23-six.vercel.app/' }
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold">Projects</h2>
      <p className="text-white/70 mt-2">A selection of live projects and demos.</p>

      <div className="mt-6 grid sm:grid-cols-2 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.url} title={p.title} description={p.description} url={p.url} />
        ))}
      </div>
    </div>
  );
}
