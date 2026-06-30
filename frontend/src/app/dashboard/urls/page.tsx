"use client";

import { fetchMyUrls } from "@/actions/urls";
import { ShortUrl } from "@/constants/types";
import { useLocalStorage } from "@/others/useLocalStorage";
import { useEffect, useState } from "react";
import { TableSkeleton } from "./table-skeleton";
import { TableError } from "./table-error";
import { UrlTable } from "./UrlTable";
import { Plus, RefreshCw } from "lucide-react";
import Link from "next/link";
import { url } from "inspector";
import { useAuthStore } from "@/stores/useAuthStore";

interface ErrorClass {
  message: string;
  status: number;
}

export default function Urls() {
  const { refreshPath, setRefreshPath } = useAuthStore();
  const [myUrls, setMyUrls] = useLocalStorage<ShortUrl[] | null>(
    "short-url",
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ErrorClass | null>(null);

  async function fetchUrls () {
    //check local storage
    const cachedData = localStorage.getItem("short-url");
    if (cachedData && refreshPath === false) {
      try {
        const parsed = JSON.parse(cachedData);
        if (parsed && parsed.length > 0) {
          setMyUrls(parsed);
          setIsLoading(false);
          return; // Skip fetch if we have data
        }
      } catch (e: unknown) {
        const errorMessage = e instanceof Error ? e.message : 'Unknown error';

        console.log("Error parsing cached data:", errorMessage);
        // Invalid cache, continue to fetch
      }
    }
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchMyUrls();

      if (result.error) {
        console.error(result.error);
        setError({
          message: result.error || "Error fetching URLs",
          status: result.data?.status || 500,
        });
        return;
      }

      if (!result.data?.urls) {
        console.error("No data returned");
        setError({
          message: "Error fetching URLs",
          status: 500,
        });
        return;
      }

      setMyUrls(result.data.urls);
      setRefreshPath(false);
      setTimeout(() => {
        setRefreshPath(true);
      }, 10 * 60 * 1000)
    } catch (err) {
      console.error(err);
      setError({ message: "An unexpected error occurred", status: 500 });
    } finally {
      setIsLoading(false); // FIX: Ensure loading state is turned off regardless of errors
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-4 max-w-4xl w-full mx-auto p-6 md:p-10">
        <div className="h-8 w-48 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <TableSkeleton />
      </div>
    );
  }

  if (error) {
    // FIX: Added 'return' statement to show the layout component safely
    return (
      <div className="p-6 md:p-10">
        <TableError fetchUrls={fetchUrls} error={error} />
      </div>
    );
  }

  if (myUrls && myUrls?.length === 0) {
    <div>
      <p>No URLs found</p>
      <div className="mt-10 flex justify-center">
        <Link href='/dashboard/add' className="btn px-8 py-2.5 rounded-md flex bg-gray-950">
          Add First URL <Plus size={22} />
        </Link>
      </div>
    </div>
  }

  return (
    <div className="flex-1 p-6 md:p-10 max-w-5xl w-full mx-auto bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-200">
      {/* List Header Actions row */}
      <div className="flex items-center justify-between mb-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">
            My Shortened URLs
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            View, track performance metrics, or delete custom links.
          </p>
        </div>

        <button
          onClick={fetchUrls}
          aria-label="Refresh link data"
          className="inline-flex items-center gap-2 p-2 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-colors bg-white dark:bg-zinc-950 shadow-sm"
        >
          <RefreshCw className="w-4 h-4 text-zinc-500" />
        </button>
      </div>

      {/* Main Table Interface */}
      <UrlTable myUrls={myUrls || []} setMyUrls={setMyUrls} />
      <div className="mt-10 flex justify-center">
        <Link href='/dashboard/add' className="btn px-8 py-2.5 rounded-md flex bg-amber-500">
          Add URL <Plus size={22} />
        </Link>
      </div>
    </div>
  );
}
