export function LoadingSkeleton() {
  return (
    <div className="flex-1 p-6 md:p-10 max-w-5xl w-full mx-auto space-y-8 animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-48 bg-zinc-200 dark:bg-zinc-800 rounded" />
        <div className="h-4 w-72 bg-zinc-100 dark:bg-zinc-900 rounded" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="h-32 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50/50 dark:bg-zinc-900/20"
          />
        ))}
      </div>
    </div>
  );
}
