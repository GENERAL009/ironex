export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center pointer-events-none">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-2 border-yellow-400/20" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-yellow-400 animate-spin" />
        </div>
      </div>
    </div>
  );
}
