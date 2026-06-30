"use client";

import { getAnalyticsForUrl } from "@/actions/analytics";
import { ShortUrl, UrlAnalytics } from "@/constants/types";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import AnalyticsError from "./AnalyticsError";
import {
  MousePointerClick,
  Users,
  Calendar,
  TrendingUp,
  BarChart3,
} from "lucide-react";
import { LoadingSkeleton } from "./_components/loadingSkeleton";

interface ErrorClass {
  message: string;
  status: number;
}

export default function AnalyticsMain({ id }: { id: string }) {
  const [urlData, setUrlData] = useState<ShortUrl | null>(null);
  const [data, setData] = useState<UrlAnalytics | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorClass | null>(null);

  const fallback = () => {
    setIsLoading(false);
    setError({
      message: "Failed to fetch analytics",
      status: 500,
    });
  };

  const getAnalytics = async () => {
    setIsLoading(true);
    timerRef.current = setTimeout(fallback, 8000); //so the stuff doesn't load forever
    setError(null);
    try {
      const result = await getAnalyticsForUrl(id);
    

      if (result.error) {
        console.error(result.error);
        toast.error("Failed to fetch analytics");
        setError({
          message: result.error || "Error fetching analytics",
          status: result.status || 500,
        });
        return;
      }

      setUrlData(result.urlData);

      // FIX: Added missing state data hook persistence
      setData(result.data);
    } catch (err) {
      console.error(err);
      setError({ message: "An unexpected error occurred", status: 500 });
    } finally {
      setIsLoading(false);
      clearTimeout(timerRef.current);
    }
  };

  useEffect(() => {
    getAnalytics();
  }, []);

  // Loading State Skeleton Layout
  if (isLoading) return <LoadingSkeleton />;

  if (error) {
    return (
      <AnalyticsError
        error={error.message}
        statusCode={error.status}
        callback={getAnalytics}
      />
    );
  }

  return (
    <div className="flex-1 p-6 md:p-10 max-w-5xl w-full mx-auto bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-200">
      {/* Dashboard Title Header */}
      <div className="flex items-center gap-3 mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-5 mt-10">
       
        <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
          <BarChart3 className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Link Analytics</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Real-time link interaction, visitor data patterns, and tracking
            performance metrics.
          </p>
         { urlData &&
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {urlData.longUrl}({urlData.shortCode})
            </p>
          }
        </div>
      </div>

      {/* Metrics Card Grid Display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Total Clicks */}
        <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/30 shadow-sm flex flex-col justify-between min-h-[128px]">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Total Clicks
            </span>
            <div className="p-2 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 rounded-lg">
              <MousePointerClick className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold tracking-tight tabular-nums">
              {data?.totalClicks ?? 0}
            </span>
          </div>
        </div>

        {/* Unique Visitors */}
        <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/30 shadow-sm flex flex-col justify-between min-h-[128px]">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Unique Visitors
            </span>
            <div className="p-2 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 rounded-lg">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold tracking-tight tabular-nums">
              {data?.uniqueVisitors ?? 0}
            </span>
          </div>
        </div>

        {/* Today's Clicks */}
        <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/30 shadow-sm flex flex-col justify-between min-h-[128px]">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Clicks Today
            </span>
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold tracking-tight tabular-nums text-emerald-600 dark:text-emerald-400">
              {data?.clicksToday ?? 0}
            </span>
          </div>
        </div>

        {/* Weekly Volume */}
        <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/30 shadow-sm flex flex-col justify-between min-h-[128px]">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              This Week
            </span>
            <div className="p-2 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 rounded-lg">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-bold tracking-tight tabular-nums">
              {data?.clicksThisWeek ?? 0}
            </span>
          </div>
        </div>

        {/* Monthly Volume */}
        <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/30 shadow-sm flex flex-col justify-between min-h-[128px]">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              This Month
            </span>
            <div className="p-2 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 rounded-lg">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-2xl font-bold tracking-tight tabular-nums">
              {data?.clicksThisMonth ?? 0}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
