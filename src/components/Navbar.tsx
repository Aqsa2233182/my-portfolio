'use client';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="border-b border-white/5 bg-transparent">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/aqsa.jpg"
            alt="AQSA RUBAB"
            width={44}
            height={44}
            className="nav-avatar"
            priority
          />
          <div>
            <div className="text-sm font-semibold">AQSA RUBAB</div>
            <div className="text-[11px] text-white/60">Frontend Developer</div>
          </div>
        </Link>

        <div className="hidden md:flex gap-6 items-center text-sm">
          <Link href="/" className="text-white/90 hover:text-white">Home</Link>
          <Link href="/about" className="text-white/90 hover:text-white">About</Link>
          <Link href="/projects" className="text-white/90 hover:text-white">Projects</Link>
          <Link href="/services" className="text-white/90 hover:text-white">Services</Link>
          <Link href="/blog" className="text-white/90 hover:text-white">Blog</Link>
          <Link href="/contact" className="px-3 py-2 bg-gradient-to-r from-[#ff007f] to-[#ff8c00] rounded text-sm">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
