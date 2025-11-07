export default function Blog() {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Blog</h2>
      <p className="text-white/70 mt-2">Short articles about frontend development, tips and tutorials.</p>

      <div className="mt-6 space-y-4">
        <article className="card">
          <h3 className="font-semibold">How I build SEO friendly Next.js apps</h3>
          <p className="text-white/70 mt-1">Quick notes and best practices.</p>
        </article>
      </div>
    </div>
  );
}
