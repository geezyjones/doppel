'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navigation() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="border-b border-white/10 bg-white/5 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl">🪞</div>
            <span className="gradient-text font-bold text-xl">Doppel</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/"
              className={`transition-colors ${
                isActive('/')
                  ? 'text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              href="/scan"
              className={`transition-colors ${
                isActive('/scan')
                  ? 'text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Scan
            </Link>
            <Link
              href="/matches"
              className={`transition-colors ${
                isActive('/matches')
                  ? 'text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Matches
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
