import { copyShortCodeUrl, formatShortCode } from "@/components/utilities";
import { ShortUrl } from "@/constants/types";
import { Copy, ExternalLink, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface UrlActionsProps {
  url: ShortUrl;
  staleLink: boolean;
}

export function UrlActions({ url, staleLink }: UrlActionsProps) {
  const handleCopyUrl = () => {
    toast.dismiss();
    copyShortCodeUrl(url.shortCode);
    toast.success("Shortened URL copied to clipboard!");
  };

  const handleCopyCode = () => {
    toast.dismiss();
    navigator.clipboard.writeText(url.shortCode);
    toast.success("Short code (" + url.shortCode + ") copied to clipboard!");
  };

  return (
    <div className="mt-6 p-6 border border-emerald-200 dark:border-emerald-950/50 rounded-xl bg-emerald-50/30 dark:bg-emerald-950/10 text-zinc-900 dark:text-zinc-50 transition-colors duration-200 shadow-sm animate-in fade-in slide-in-from-bottom-2">
      {!staleLink ? (
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold mb-4 text-sm tracking-wide uppercase">
          <CheckCircle2 className="w-4 h-4" />
          Link Generated Successfully
        </div>
      ) : (
        <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-semibold mb-4 text-sm tracking-wide uppercase">
          <CheckCircle2 className="w-4 h-4" />
          Last Generated Link
        </div>
      )}

      <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate mb-4">
        <span className="font-medium text-zinc-700 dark:text-zinc-300">Original:</span> {url.longUrl}
      </div>
      <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate mb-4">
        <span className="font-bold text-zinc-700 dark:text-zinc-300">Shortened:</span> {url.shortCode}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
        <a
          href={url.longUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline decoration-2 text-base group"
        >
          {formatShortCode(url.shortCode)}
          <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
        </a>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-medium rounded-md transition-colors"
          >
            <Copy size={14} />
            Copy Code
          </button>

          <button
            onClick={handleCopyUrl}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-xs font-medium rounded-md transition-colors shadow-sm"
          >
            <Copy size={14} />
            Copy Link
          </button>
        </div>
      </div>
    </div>
  );
}