'use client'

import { useEffect, useState } from "react";

const Dashboard = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans antialiased text-zinc-800 dark:text-zinc-200 pb-12">
      {/* Top Navigation / Header */}
      <header className="h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto h-full flex items-center justify-between px-6">
          <div className="flex items-center space-x-3">
           
          </div>
          
          <a 
            target="_blank"
            href='https://cassius-samuel-dev.vercel.app'
            className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 rounded-lg text-sm font-semibold border border-zinc-200 dark:border-zinc-700 btn transition-all active:scale-[0.98]"
          >
            Cassius
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-6 mt-8 space-y-6">
        
        {/* Welcome & Status Banner */}
        <div className="p-6 bg-zinc-900 dark:bg-zinc-900 rounded-2xl text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-zinc-800">
          <div>
            <h1 className="text-2xl font-bold mb-1">Project Dashboard</h1>
            <p className="text-zinc-400 text-sm">System metrics and live architectural status overview.</p>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full self-start sm:self-auto">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span className="text-xs font-medium text-amber-100">Express API Connected</span>
          </div>
        </div>

        {/* Core Architecture Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm">
            <span className="text-xs font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase">Frontend</span>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">Next.js</p>
            <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-2">● App Router / Client Hydrated</p>
          </div>
          
          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm">
            <span className="text-xs font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase">Backend Server</span>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">Express.js</p>
            <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-2">● REST Node API Operational</p>
          </div>

          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm">
            <span className="text-xs font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase">Database</span>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">PostgreSQL</p>
            <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-2">● Relational Store Linked</p>
          </div>
        </section>

        {/* Documentation / Project Insights Section */}
        <section className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm p-6 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Project Capabilities & Boundaries</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">A quick breakdown of how this tech stack operates and what to look out for.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <div>
              <h4 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 mb-2">⚙️ What the Project Does</h4>
              <ul className="text-sm text-zinc-600 dark:text-zinc-400 space-y-2 list-disc list-inside">
                <li>Secures paths via user token evaluation.</li>
                <li>Safely renders dynamic components avoiding Next.js hydration issues.</li>
                <li>Connects modular client-side states directly into an independent Express backend data pipeline.</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 mb-2">⚠️ Existing Limits</h4>
              <ul className="text-sm text-zinc-600 dark:text-zinc-400 space-y-2 list-disc list-inside">
                <li><code className="text-amber-700 dark:text-amber-400 font-mono bg-amber-50 dark:bg-amber-950/40 px-1 rounded text-xs">window.location</code> forces complete document reloads, resetting client states.</li>
                <li>Initializing UI states purely on the client side causes brief flashes before elements layout.</li>
                <li>Cross-Origin Request Sharing (CORS) rules must be set up correctly in Express for API calls to succeed.</li>
              </ul>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Dashboard;