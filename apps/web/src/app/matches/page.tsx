'use client';

import Link from 'next/link';
import { useState } from 'react';

interface Match {
  id: string;
  name: string;
  similarity: number;
  avatar: string;
}

const mockMatches: Match[] = [
  {
    id: '1',
    name: 'Alex Chen',
    similarity: 0.94,
    avatar: '👨‍🦱',
  },
  {
    id: '2',
    name: 'Jordan Smith',
    similarity: 0.89,
    avatar: '👩‍🦲',
  },
  {
    id: '3',
    name: 'Casey Morgan',
    similarity: 0.85,
    avatar: '👨‍🦳',
  },
  {
    id: '4',
    name: 'Riley Davis',
    similarity: 0.81,
    avatar: '👩‍🦱',
  },
  {
    id: '5',
    name: 'Taylor Wilson',
    similarity: 0.78,
    avatar: '👨‍🦲',
  },
  {
    id: '6',
    name: 'Morgan Lee',
    similarity: 0.75,
    avatar: '👩‍🦳',
  },
];

export default function MatchesPage() {
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  return (
    <main className="flex min-h-screen flex-col items-center justify-start px-4 py-8">
      <div className="w-full max-w-4xl">
        <div className="mb-8">
          <Link href="/" className="text-white/60 hover:text-white transition">
            ← Back to Home
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="gradient-text mb-2 text-5xl font-bold">Your Matches</h1>
          <p className="text-white/70">
            Discover users with similar facial features
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mockMatches.map((match) => (
            <div
              key={match.id}
              onClick={() => setSelectedMatch(match)}
              className="card group cursor-pointer overflow-hidden p-6 transition-all hover:border-white/30 hover:bg-white/10"
            >
              <div className="mb-4 text-6xl text-center">{match.avatar}</div>
              <h3 className="mb-2 text-center font-semibold text-white">
                {match.name}
              </h3>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/60">Similarity</span>
                  <span className="font-bold text-primary">
                    {(match.similarity * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all"
                    style={{ width: `${match.similarity * 100}%` }}
                  ></div>
                </div>
              </div>

              <button className="w-full rounded-lg bg-white/10 py-2 text-sm font-semibold text-white transition-all hover:bg-white/20">
                View Profile
              </button>
            </div>
          ))}
        </div>

        {selectedMatch && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
            <div className="card w-full max-w-md p-8">
              <div className="mb-6 text-center">
                <div className="mb-4 text-8xl">{selectedMatch.avatar}</div>
                <h2 className="mb-2 text-3xl font-bold text-white">
                  {selectedMatch.name}
                </h2>
                <p className="text-2xl font-bold text-primary">
                  {(selectedMatch.similarity * 100).toFixed(0)}% Match
                </p>
              </div>

              <div className="mb-6 space-y-3">
                <div className="rounded-lg bg-white/5 p-4">
                  <p className="text-sm text-white/60">Facial Features</p>
                  <p className="mt-2 text-white">Similar face shape and proportions</p>
                </div>
                <div className="rounded-lg bg-white/5 p-4">
                  <p className="text-sm text-white/60">Vector Distance</p>
                  <p className="mt-2 text-white">
                    {(0.06).toFixed(4)} (lower is better)
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedMatch(null)}
                  className="flex-1 btn-secondary"
                >
                  Close
                </button>
                <button className="flex-1 btn-primary">Connect</button>
              </div>
            </div>
          </div>
        )}

        <div className="mt-12 card p-6">
          <h3 className="mb-4 text-lg font-semibold text-white">How It Works</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <div className="mb-2 text-2xl font-bold text-primary">1</div>
              <p className="text-sm text-white/70">
                Your face is converted to a vector embedding
              </p>
            </div>
            <div>
              <div className="mb-2 text-2xl font-bold text-secondary">2</div>
              <p className="text-sm text-white/70">
                Vector search finds similar embeddings in Pinecone
              </p>
            </div>
            <div>
              <div className="mb-2 text-2xl font-bold text-accent">3</div>
              <p className="text-sm text-white/70">
                Results ranked by similarity score
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
