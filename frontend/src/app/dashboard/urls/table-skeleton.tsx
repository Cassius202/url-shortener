export function TableSkeleton() {
  return (
    <div className="w-full border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 shadow-sm overflow-hidden animate-in fade-in duration-200">
      {/* Mock Header Row */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="h-4 w-32 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse hidden sm:block" />
        <div className="h-4 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
      </div>

      {/* Mock Data Rows */}
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {[1, 2, 3, 4, 5, 6].map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-6 py-5"
          >
            {/* Left Column: Mimicking Short URL & Destination */}
            <div className="space-y-2 flex-1 max-w-md">
              <div className="h-4 w-1/2 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
              <div className="h-3 w-3/4 bg-zinc-100 dark:bg-zinc-900 rounded animate-pulse" />
            </div>

            {/* Middle Column: Mimicking Created Date */}
            <div className="h-4 w-24 bg-zinc-100 dark:bg-zinc-900 rounded animate-pulse hidden sm:block mx-4" />

            {/* Right Column: Mimicking Clicks Counter badge */}
            <div className="h-6 w-12 bg-zinc-200 dark:bg-zinc-800 rounded-full animate-pulse shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}