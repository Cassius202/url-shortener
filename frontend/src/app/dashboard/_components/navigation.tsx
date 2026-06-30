"use client";

import { usePathname, useRouter } from "next/navigation";
import { logOut } from "@/actions/users";
import { useAuthStore } from "@/stores/useAuthStore";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { dashboardLinks } from "@/constants/assets";

export const DashboardNav = ({ setIsOpen }: { setIsOpen: (isOpen: boolean) => void }) => {
  const { setUser } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  const logUserOut = async () => {
    try {
      await logOut();
    } catch (error) {
      console.error(error);
    } finally {
      setUser(null);
      router.push("/auth/login");
    }
  };

  return (
    <nav className="flex flex-col justify-between w-full h-screen p-4 border-r border-zinc-200 dark:border-zinc-800 transition-colors duration-200">
      {/* Top Section: Links */}
      <div className="flex flex-col gap-2.5">
        {dashboardLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => {
                if (isActive) return;
                setIsOpen(false);
              }}
              className={`flex items-center gap-3 z-80 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-blue-100 dark:hover:bg-zinc-900"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </div>

      {/* Bottom Section: Logout */}
      <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
        <button
          onClick={logUserOut}
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 bg-red-50/10 dark:bg-red-950/10 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-950/50 transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Log out</span>
        </button>
      </div>
    </nav>
  );
};