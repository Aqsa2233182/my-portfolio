import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'AQSA RUBAB — Portfolio',
  description: 'AQSA RUBAB — International Frontend Developer & Designer'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg">
        <Navbar />
        <main className="container py-12">
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-9">{children}</div>
            <aside className="md:col-span-3 hidden md:block">
              {/* Right column reserved for profile or quick links if desired */}
            </aside>
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
