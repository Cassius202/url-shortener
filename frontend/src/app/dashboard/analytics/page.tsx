import Analytics from "./Analytics";

export default function AnalyticsHome() {
  return <div>
    <div className='title-container mt-5'>
      <h1 className='text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50'>
        Analytics
      </h1>
      <p className='text-sm text-zinc-500 dark:text-zinc-400'>
        View, track performance metrics, or delete custom links.
      </p>
    </div>
    <Analytics />
  </div>
}