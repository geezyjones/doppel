'use client';

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/30 border-t-white"></div>
    </div>
  );
}

export function LoadingText({ text = 'Loading...' }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/30 border-t-white"></div>
      <p className="text-white/60">{text}</p>
    </div>
  );
}
