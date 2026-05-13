export default function Loading() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-cyan-500/15" aria-hidden />
      <div
        className="h-12 w-12 animate-spin rounded-full border-2 border-fuchsia-400/40 border-t-cyan-400"
        role="status"
        aria-label="Загрузка"
      />
      <p className="relative mt-4 text-sm font-medium text-indigo-100/80">Загружаем iGames…</p>
    </div>
  );
}
