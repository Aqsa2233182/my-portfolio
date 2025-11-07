export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 text-center py-6 mt-10 border-t border-gray-700">
      <p className="text-sm">
        © {new Date().getFullYear()} <span className="text-pink-400">Aqsa Rubab</span>. All Rights Reserved.
      </p>
      <div className="flex justify-center gap-6 mt-3">
        <a href="https://www.facebook.com/share/1CrModqwNs/" target="_blank" className="hover:text-pink-400">Facebook</a>
        <a href="https://www.tiktok.com/@aqsa.malik648" target="_blank" className="hover:text-pink-400">TikTok</a>
        <a href="https://github.com/Aqsa2233182" target="_blank" className="hover:text-pink-400">GitHub</a>
      </div>
    </footer>
  )
}
