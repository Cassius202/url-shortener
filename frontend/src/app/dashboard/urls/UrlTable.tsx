"use client";

import { deleteUrl } from "@/actions/urls"; // Ensure this server action is imported
import { copyShortCodeUrl, formatShortCode } from "@/components/utilities";
import { ShortUrl } from "@/constants/types";
import { Copy, Trash2, ExternalLink, BarChart3, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import Link from "next/link";

interface UrlTableProps {
  myUrls: ShortUrl[];
  setMyUrls: (value: ShortUrl[] | null) => void;
}

export const UrlTable = ({ myUrls, setMyUrls }: UrlTableProps) => {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDeleteUrl = async (id: string, longUrl: string) => {
    // FIX: Block delete if user cancels the window.confirm prompt
    const confirmed = window.confirm(`Are you sure you want to delete this short URL for:\n${longUrl}`);
    if (!confirmed) return;

    setDeletingId(id);
    try {
      const result = await deleteUrl(id);

      if (result.error) {
        console.error(result.error);
        return toast.error(result.error);
      }

      setMyUrls(myUrls.filter((url) => url.id !== id));
      toast.success("URL deleted successfully");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete URL. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopyUrl = async (shortCode: string) => {
    const result = await copyShortCodeUrl(shortCode);
    if (result?.error) {
      return toast.error(result.error);
    }
    toast.success("Copied to clipboard!");
  };

  if (!myUrls || myUrls.length === 0) {
    return (
      <div className="text-center p-12 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-500 dark:text-zinc-400">
        No links generated yet. Create your first link above!
      </div>
    );
  }

  return (
    <div className="w-full border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 shadow-sm overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[700px]">
        <thead>
          <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            <th className="py-3 px-4 w-12 text-center">#</th>
            <th className="py-3 px-4">Original Link</th>
            <th className="py-3 px-4">Shortened URL</th>
            <th className="py-3 px-4 w-28 text-center">Clicks</th>
            <th className="py-3 px-4 w-40 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-sm">
          {myUrls.map((url, index) => (
            <tr key={url.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/20 transition-colors">
              <td className="py-4 px-4 text-center font-medium text-zinc-400 dark:text-zinc-500">
                {index + 1}
              </td>
              <td className="py-4 px-4 max-w-sm truncate">
                <a
                  href={url.longUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline"
                >
                  <span className="truncate">{url.longUrl}</span>
                  <ExternalLink className="w-3 h-3 shrink-0 opacity-50" />
                </a>
              </td>
              <td className="py-4 px-4 font-mono font-medium text-zinc-900 dark:text-zinc-100">
                {formatShortCode(url.shortCode)}
              </td>
              {/* Added Clicks Counter Cell */}
              <td className="py-4 px-4 text-center">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 border border-zinc-200/50 dark:border-zinc-800/50 tabular-nums">
                  <BarChart3 className="w-3 h-3 text-zinc-400 shrink-0" />
                  {url.clicks ?? 0}
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <div className="inline-flex items-center gap-1.5">
                  <button
                    onClick={() => handleCopyUrl(url.shortCode)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-xs font-medium rounded-md transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </button>
                  <Link 
                  href={`/dashboard/analytics/${url.id}`}
                  className="cursor-pointer inline-flex duration-100 items-center gap-1 flex-row-reverse px-2.5 py-1 ml-2 border border-transparent
                  bg-sky-500 rounded-sm
                  hover:bg-red-50 dark:hover:bg-sky-600"
                  
                  >
                    Analytics
                    <TrendingUp className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    onClick={() => handleDeleteUrl(url.id, url.longUrl)}
                    disabled={deletingId === url.id}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-transparent hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 dark:text-red-400 text-xs font-medium rounded-md transition-colors disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {deletingId === url.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UrlTable;