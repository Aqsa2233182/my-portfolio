export default function Services() {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Services</h2>
      <div className="mt-4 grid sm:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-medium">Frontend Development</h3>
          <p className="text-white/70 mt-2">React and Next.js apps, performance-focused, SEO friendly.</p>
        </div>

        <div className="card">
          <h3 className="font-medium">UI / UX Design</h3>
          <p className="text-white/70 mt-2">User-centered design, Figma prototypes, responsive layouts.</p>
        </div>
      </div>
    </div>
  );
}
