'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="text-center">
        <h1 className="gradient-text mb-4 text-6xl font-bold">Doppel</h1>
        <p className="mb-8 text-xl text-white/80">
          Find your digital twin. Discover your facial match.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link href="/scan" className="btn-primary">
            Start Scanning
          </Link>
          <Link href="/matches" className="btn-secondary">
            View Matches
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="card p-6">
            <div className="mb-4 text-4xl">📸</div>
            <h3 className="mb-2 font-bold text-white">Scan</h3>
            <p className="text-white/60">
              Upload your photo and let our AI analyze your facial features
            </p>
          </div>

          <div className="card p-6">
            <div className="mb-4 text-4xl">🔍</div>
            <h3 className="mb-2 font-bold text-white">Match</h3>
            <p className="text-white/60">
              Find users with similar facial characteristics using vector search
            </p>
          </div>

          <div className="card p-6">
            <div className="mb-4 text-4xl">👥</div>
            <h3 className="mb-2 font-bold text-white">Connect</h3>
            <p className="text-white/60">
              Connect with your matches and explore the community
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
