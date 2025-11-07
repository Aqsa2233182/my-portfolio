export default function About() {
  return (
    <div>
      <h2 className="text-2xl font-semibold">About Me</h2>
      <p className="mt-4 text-white/80">
        I am AQSA RUBAB — I craft elegant interfaces and scalable frontends. I have experience working on international projects and live deployments on Vercel.
      </p>

      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-medium">Skills</h3>
          <ul className="mt-2 text-white/70">
            <li>• HTML, CSS, JavaScript</li>
            <li>• React, Next.js</li>
            <li>• Tailwind CSS, Framer Motion</li>
            <li>• Figma, Git</li>
          </ul>
        </div>

        <div className="card">
          <h3 className="font-medium">Experience</h3>
          <p className="mt-2 text-white/70">Worked on multiple client projects, responsible for frontend architecture and UI design.</p>
        </div>
      </div>
    </div>
  );
}
