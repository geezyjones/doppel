'use client';

import Link from 'next/link';
import { CameraPlaceholder } from '@/components/CameraPlaceholder';

export default function ScanPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        <div className="mb-8">
          <Link href="/" className="text-white/60 hover:text-white transition">
            ← Back to Home
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="gradient-text mb-2 text-5xl font-bold">Scan Your Face</h1>
          <p className="text-white/70">
            Upload a clear photo of your face to get started
          </p>
        </div>

        <div className="card p-8">
          <CameraPlaceholder />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="card p-4">
            <h3 className="mb-2 font-semibold text-white">💡 Tips for Best Results</h3>
            <ul className="space-y-2 text-sm text-white/60">
              <li>• Good lighting</li>
              <li>• Face clearly visible</li>
              <li>• Neutral expression</li>
              <li>• No filters or effects</li>
            </ul>
          </div>

          <div className="card p-4">
            <h3 className="mb-2 font-semibold text-white">🔒 Privacy</h3>
            <p className="text-sm text-white/60">
              Your photos are processed securely and never stored without consent.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
