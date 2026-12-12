'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

const navSections = ['news', 'research', 'background'] as const;

export default function DesktopNav() {
  const [activeNav, setActiveNav] = useState('');

  useEffect(() => {
    const visibleSections = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) visibleSections.add(id);
          else visibleSections.delete(id);
        }
        const current = navSections.find((s) => visibleSections.has(s));
        setActiveNav(current || '');
      },
      { threshold: 0.15 }
    );

    navSections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 w-full bg-[#f4f1ea]/85 dark:bg-[#16130e]/50 backdrop-blur-md z-50 border-b border-white/30 dark:border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <div className="text-lg font-semibold text-[#1a2332] dark:text-white/90 tracking-tight">Wenli Xiao</div>
          <div className="flex items-center gap-1">
            {navSections.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`relative text-sm px-3 py-1.5 rounded-full transition-all duration-300 ${
                  activeNav === id
                    ? 'text-[#1a2332] dark:text-white/90 bg-[#1a2332]/8 dark:bg-white/10 font-medium'
                    : 'text-[#6b7a8d] dark:text-white/40 hover:text-[#1a2332] dark:hover:text-white/80'
                }`}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
            <Link href="/blog" className="text-sm px-3 py-1.5 rounded-full text-[#6b7a8d] dark:text-white/40 hover:text-[#1a2332] dark:hover:text-white/80 transition-colors">
              Blog
            </Link>
            <div className="ml-2">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
