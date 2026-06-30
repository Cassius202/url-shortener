"use client";

import { createShortUrl } from "@/actions/urls";
import { isValidUrl } from "@/components/utilities";
import { ShortUrl } from "@/constants/types";
import { useLocalStorage } from "@/others/useLocalStorage";
import { useSessionStorage } from "@/others/useSessionStorage";
import { useAuthStore } from "@/stores/useAuthStore";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { UrlForm } from "./UrlForm";
import { UrlActions } from "./Actions";
import { WindArrowDown } from "lucide-react";
import { formatUrlForInput } from "@/utils/utilities";
import { form } from "motion/react-client";

export default function AddUrl() {
  const { setRefreshPath } = useAuthStore();
  const [url, setUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [createdUrl, setCreatedUrl] = useSessionStorage<ShortUrl | null>(
    "created-url",
    null,
  );
  const urlInputRef = useRef<HTMLInputElement>(null);
  const [staleLink, setStaleLink] = useLocalStorage<boolean>(
    "stale-link",
    false,
  );

  useEffect(() => {
    const pasteAction = (e: ClipboardEvent) => {
      if (
        urlInputRef.current &&
        urlInputRef.current.contains(e.target as Node)
      ) {
        e.preventDefault();
        console.log("Paste started");

        const rawText = e.clipboardData?.getData("text/plain");

        if (!rawText) return;

        const text = rawText.trim();

        if (isValidUrl(text)) {
          console.log("Valid URL");
          return;
        }

        const validUrl = formatUrlForInput(text);
        setUrl(validUrl);
      }
    };

    document.addEventListener("paste", pasteAction);

    return () => {
      document.removeEventListener("paste", pasteAction);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidUrl(url)) {
      setUrl(formatUrlForInput(url));

      return toast.error(
        "Invalid URL format. Make sure to include http:// or https://",
      );
    }

    setIsLoading(true);

    try {
      const result = await createShortUrl({ url, shortCode });

      if (result.error || !result.data) {
        setError(result.error || "Error creating short url");
        return toast.error(result.error || "Error creating short url");
      }
      setStaleLink(false);

      setCreatedUrl(result.data);
      setRefreshPath(true);
      toast.success("Your short code is " + result.data.shortCode);
      setUrl("");
      setShortCode("");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        setStaleLink(true);
      }, 60 * 1000);
    }
  };

  return (
    <div className="flex-1 p-6 md:p-10 max-w-2xl w-full bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-200 mx-auto ">
      {/* Title Section */}
      <div className="mb-8 space-y-1 max-lg:mt-10">
        <h1 className="text-3xl font-bold tracking-tight">Shorten a URL</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Create clean, trackable aliases for your long destination links.
        </p>
      </div>

      <UrlForm
        url={url}
        setUrl={setUrl}
        shortCode={shortCode}
        setShortCode={setShortCode}
        error={error}
        isLoading={isLoading}
        onSubmit={handleSubmit}
        urlInputRef={urlInputRef}
      />

      {createdUrl && <UrlActions url={createdUrl} staleLink={staleLink} />}
    </div>
  );
}
