"use client";

import { User } from "@/constants/types";
import { useAuthStore } from "@/stores/useAuthStore";
import { useState } from "react";
import { DashboardNav } from "./navigation";
import { MenuIcon, X } from "lucide-react";
import { cn } from "@/utils/cn";

export const SideBar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const { user, isLoading } = useAuthStore();

  return (
    <>
      <div
        className={cn(
          "h-screen bg-zinc-950/20 backdrop-blur-md backdrop-grayscale-40 fixed top-0 left-0 z-50 flex items-center justify-center ",
          isOpen ? "w-[100vw]" : "w-0 invisible hidden",
        )}
        onClick={() => setIsOpen(false)}
      ></div>
      <div
        className={cn(
          "lg:hidden fixed z-70 top-3 left-3 ",
          isOpen && "left-62",
        )}
      >
        <button
          onClick={(event) => {
            setIsOpen(!isOpen);
            event.stopPropagation();
          }}
          className={cn(
            "p-2 z-100 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 transition-colors duration-200",
            "cursor-pointer",
          )}
        >
          {!isOpen ? (
            <MenuIcon className="w-6 h-6" />
          ) : (
            <X className="w-6 h-6" />
          )}
        </button>
      </div>

      <aside
        className={cn(
          "fixed max-lg:pt-14 w-75 z-60 h-screen bg-zinc-50 dark:bg-stone-800 border-r border-zinc-200 dark:border-zinc-800  duration-200 flex flex-col transition-[width]",
          !isOpen && "max-lg:w-0 overflow-hidden",
        )}
      >
        <div className="p-2 w-full">
          <UserDisplay user={user} isLoading={isLoading} />
        </div>
        <DashboardNav setIsOpen={setIsOpen} />
      </aside>
    </>
  );
};

function UserDisplay({
  user,
  isLoading,
}: {
  user: User | null;
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <div className="h-20 w-full bg-blue-500/10 dark:bg-white/8 rounded-lg flex items-center px-4 py-2 gap-2 animate-pulse">
        <div className="bg-zinc-200 dark:bg-zinc-700 w-11 h-11 rounded-full aspect-square" />
        <div className="h-5 bg-zinc-200 dark:bg-zinc-700 w-32 rounded max-md:hidden" />
      </div>
    );
  }

  const email = user?.email || "Guest";
  console.log(user);

  return (
    <div className="h-20 z-100 w-full bg-blue-500/10 dark:bg-white/8 rounded-lg flex items-center px-4 py-2 gap-2 transition-colors duration-200 min-w-0">
      {/* Profile Badge Avatar */}
      <div className="shrink-0 flex items-center justify-center bg-amber-500 w-11 h-11 rounded-full aspect-square dark:text-white text-zinc-950 text-lg">
        {email.charAt(0).toUpperCase()}
      </div>

      {/* Email Container - min-w-0 ensures the container shrinks properly */}
      <div className="min-w-0 max-w-50 overflow-hidden flex-1">
        <h1
          className={cn(
            "font-bold text-zinc-900 dark:text-zinc-50 truncate",
            email.length > 16 ? "text-base" : "text-xl",
          )}
        >
          {email}
        </h1>
      </div>
    </div>
  );
}
