"use client";

import { ASSETS } from "@/constants/assets";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { WifiOff, RefreshCw } from "lucide-react";
import { useState } from "react";

export function OfflineError() {
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    router.refresh();
    
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-100 p-8 text-center max-w-sm mx-auto bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-200">
      
      {/* Visual Indicator Container */}
      <div className="relative mb-6 select-none group">
        <Image 
          src={ASSETS.routerImage || "/fallback-router.svg"} 
          alt="Network Connection Error Layout Illustration" 
          width={180} 
          height={180} 
          priority
          className="object-contain opacity-90 dark:opacity-80 transition-opacity duration-200"
        />
        <div className="absolute bottom-2 right-2 p-2 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-500 dark:text-zinc-400 shadow-sm">
          <WifiOff className="w-5 h-5 text-red-500 dark:text-red-400" />
        </div>
      </div>

      {/* Main Core Typography Block */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Connection Lost</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-[280px] mx-auto leading-relaxed">
          You are currently offline. Please check your system router or local internet configuration.
        </p>
      </div>

      {/* Retry Trigger Dispatch Action CTA */}
      <button
        onClick={handleRefresh}
        disabled={isRefreshing}
        className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2 text-sm font-medium bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 rounded-lg shadow-sm transition-colors disabled:opacity-50 min-w-[120px]"
      >
        <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
        {isRefreshing ? "Checking..." : "Retry"}
      </button>

    </div>
  );
}

export default OfflineError;