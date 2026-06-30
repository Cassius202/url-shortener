"use client";

import { logOut } from "@/actions/users";
import { ThemeToggle } from "@/others/themeToggle";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/useAuthStore";
import Link from "next/link";
import { ArrowLeft, LogOut } from "lucide-react";

export default function Settings() {
  const router = useRouter();
  const { setUser } = useAuthStore();

  const logUserOut = async () => {
    try {
      await logOut();
    } catch (e) {
      console.error(e);
    } finally {
      setUser(null); // Clear local global store auth state
      router.push("/auth/login");
    }
  };

  return (
    <div className="flex-1 p-6 md:p-10 max-w-4xl w-full bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-200">
      {/* Header Section */}
      <div className="flex flex-col gap-2 mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-5">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Manage your account preferences, configurations, and appearance.
        </p>
      </div>

      {/* Settings Grid Content */}
      <div className="space-y-6">
        {/* Appearance Row Block */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 border border-zinc-200 dark:border-zinc-800 rounded-xl gap-4 bg-zinc-50/50 dark:bg-zinc-900/30">
          <div>
            <h2 className="text-lg font-semibold">Interface Theme</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Customize how your application environment looks and feels.
            </p>
          </div>
          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </div>

        {/* Navigation Action Buttons Group */}
        <div className="flex flex-wrap items-center justify-between pt-4 gap-4">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          <button
            onClick={logUserOut}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/20 dark:text-red-400 dark:hover:bg-red-950/40 rounded-lg transition-colors shadow-sm"
          >
            <LogOut className="w-4 h-4" />
            Log out account
          </button>
        </div>
      </div>
    </div>
  );
}