import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="grid md:grid-cols-3 gap-8 items-center">
      <div className="md:col-span-2">
        <h1 className="name-title text-4xl md:text-5xl mb-4">AQSA RUBAB</h1>
        <p className="text-white/80 mb-6">
          International Frontend Developer & UI/UX Designer. I build responsive, accessible, and beautiful web experiences with React and Next.js.
        </p>

        <div className="flex gap-4">
          <Link href="/projects" className="px-4 py-2 bg-gradient-to-r from-[#ff007f] to-[#ff8c00] rounded">View Projects</Link>
          <Link href="/contact" className="px-4 py-2 border border-white/10 rounded">Hire Me</Link>
        </div>
      </div>

      <aside className="md:col-span-1 hidden md:block">
        <div className="card flex flex-col items-center">
          <Image src="/aqsa.jpg" alt="AQSA" width={260} height={260} className="w-[260px] h-[260px] rounded-full object-cover border-[3px] border-[#ff007f]" />
          <h3 className="mt-4 text-lg font-semibold">AQSA RUBAB</h3>
          <p className="text-sm text-white/70">Frontend Developer • React • Next.js</p>
        </div>
      </aside>
    </div>
  );
}
