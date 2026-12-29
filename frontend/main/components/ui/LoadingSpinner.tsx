'use client';

export function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="relative">
        <div className="w-12 h-12 border-2 border-yellow-400/20 border-t-yellow-400 rounded-full animate-spin" />
        <div className="absolute inset-0 blur-lg bg-yellow-400/20 rounded-full animate-pulse" />
      </div>
    </div>
  );
}
