import Link from 'next/link';
import ThemeToggle from '../components/ThemeToggle';

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f4f1ea] dark:bg-[#16130e]">
      <nav className="fixed top-0 w-full bg-[#f4f1ea]/85 dark:bg-[#16130e]/50 backdrop-blur-md z-50 border-b border-white/30 dark:border-white/[0.06]">
        <div className="max-w-[800px] mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-lg font-semibold text-[#1a2332] dark:text-white/90 tracking-tight hover:opacity-70 transition-opacity">
              Wenli Xiao
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/#research" className="text-sm text-[#6b7a8d] dark:text-white/40 hover:text-[#1a2332] dark:hover:text-white/80 transition-colors">Research</Link>
              <Link href="/blog" className="text-sm text-[#6b7a8d] dark:text-white/40 hover:text-[#1a2332] dark:hover:text-white/80 transition-colors">Blog</Link>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>
      <main className="pt-32 pb-16 px-6">
        <div className="max-w-[800px] mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
