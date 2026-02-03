export function GhostPill({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20 transition"
    >
      {children}
    </button>
  );
}
