import { isValidUrl } from "@/components/utilities";
import { formatUrlForInput } from "@/utils/utilities";
import { Link2, Sparkles } from "lucide-react";
import { useRef } from "react";

interface UrlFormProps {
  url: string;
  setUrl: (value: string) => void;
  shortCode: string;
  setShortCode: (value: string) => void;
  error: string | null;
  isLoading: boolean;
  onSubmit: (e: React.FormEvent) => void;
  urlInputRef: React.RefObject<HTMLInputElement | null>;
}

export function UrlForm({
  url,
  setUrl,
  shortCode,
  setShortCode,
  error,
  isLoading,
  onSubmit,
  urlInputRef,
}: UrlFormProps) {

 const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleUrlInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setUrl(value);
    timerRef.current = setTimeout(() => {
      if (url.trim().startsWith('http') || url.length <= 4) {
        return;
      }
      if (isValidUrl(url)) return;
      setUrl(formatUrlForInput(value));
    }, 1500);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 p-6 border border-zinc-200 mx-auto dark:border-zinc-800 w-full rounded-xl bg-zinc-50/30 dark:bg-zinc-900/10 shadow-sm"
    >
      {/* Destination URL Field */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="url"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2"
        >
          <Link2 className="w-4 h-4 text-zinc-400" />
          Destination URL
        </label>
        <input
          ref={urlInputRef}
          type="text"
          id="url"
          name="url"
          value={url}
          onChange={(e) => {handleUrlInputChange(e);
          }}
          placeholder="https://long-example.com"
          required
          disabled={isLoading}
          className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-md bg-transparent text-sm shadow-sm placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-50 transition-all disabled:opacity-50"
        />
      </div>

      {/* Custom Slug Alias Field */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="short-code"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-zinc-400" />
          Preferred short code (optional)
        </label>
        <input
          type="text"
          id="short-code"
          name="short-code"
          value={shortCode}
          onChange={(e) => setShortCode(e.target.value.replace(/\s+/g, ""))}
          placeholder="e.g., promo-2026"
          disabled={isLoading}
          className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-md bg-transparent text-sm shadow-sm placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-50 transition-all disabled:opacity-50"
        />
      </div>

      {error && (
        <p className="text-sm font-medium text-red-500 dark:text-red-400 mt-2">
          {error}
        </p>
      )}

      {/* Action Button */}
      <button
        type="submit"
        disabled={isLoading || url.trim().length <= 3}
        className="w-full flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium text-white dark:text-zinc-900 bg-zinc-900 dark:bg-zinc-50 hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-50 transition-colors shadow-sm"
      >
        {isLoading ? "Creating link..." : "Add URL"}
      </button>
    </form>
  );
}
