'use client';

interface MatchCardProps {
  id: string;
  name: string;
  similarity: number;
  avatar: string;
  onViewProfile?: () => void;
  onConnect?: () => void;
}

export function MatchCard({
  id,
  name,
  similarity,
  avatar,
  onViewProfile,
  onConnect,
}: MatchCardProps) {
  const similarityPercent = Math.round(similarity * 100);

  return (
    <div className="card group cursor-pointer overflow-hidden p-6 transition-all hover:border-white/30 hover:bg-white/10">
      <div className="mb-4 text-6xl text-center">{avatar}</div>

      <h3 className="mb-2 text-center font-semibold text-white">{name}</h3>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-white/60">Similarity</span>
          <span className="font-bold text-primary">{similarityPercent}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all"
            style={{ width: `${similarityPercent}%` }}
          ></div>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onViewProfile}
          className="flex-1 rounded-lg bg-white/10 py-2 text-sm font-semibold text-white transition-all hover:bg-white/20"
        >
          View
        </button>
        <button
          onClick={onConnect}
          className="flex-1 btn-primary text-sm"
        >
          Connect
        </button>
      </div>
    </div>
  );
}
