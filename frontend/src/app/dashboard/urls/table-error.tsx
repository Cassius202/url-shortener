"use client";

import { useRouter } from "next/navigation";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { useState } from "react";

interface TableErrorProps {
  fetchUrls: () => void;
  error: {
    message: string;
    status: number;
  };
}

export function TableError({ fetchUrls, error }: TableErrorProps) {
  const router = useRouter();
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = async () => {
    setIsRetrying(true);
    try {
      await fetchUrls();
    } catch (err) {
      console.error("Retry failed:", err);
    } finally {
      setIsRetrying(false);
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-8 border border-red-200/60 dark:border-red-950/30 rounded-xl bg-red-50/10 dark:bg-red-950/5 text-center max-w-xl mx-auto shadow-sm animate-in fade-in duration-200">
      {/* Alert Icon Display */}
      <div className="p-3 bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400 rounded-full mb-4">
        <AlertTriangle className="w-6 h-6" />
      </div>

      {/* Error Info */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center justify-center gap-2">
          <span>Error {error.status || "Unknown"}</span>
        </h2>
        {/* FIX: Closed the tag properly here */}
        <p className="text-zinc-600 dark:text-zinc-400 text-sm max-w-sm mx-auto">
          {error.message || "Failed to load URLs. Please try refreshing or check your connection."}
        </p>
      </div>

      {/* Action CTA Buttons */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={handleRetry}
          disabled={isRetrying}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 rounded-lg transition-colors shadow-sm disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isRetrying ? "animate-spin" : ""}`} />
          {isRetrying ? "Retrying..." : "Try Again"}
        </button>

        <button
          onClick={() => router.push("/dashboard")}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-colors bg-white dark:bg-zinc-950"
        >
          <Home className="w-4 h-4" />
          Dashboard Home
        </button>
      </div>
    </div>
  );
}