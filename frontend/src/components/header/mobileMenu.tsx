"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User } from "@/constants/types";
import { navLinks } from "@/constants/assets";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  user: User | null;
}

export const MobileMenu = ({ isOpen, setIsOpen, user }: MobileMenuProps) => {
  const pathname = usePathname();

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end md:hidden">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            aria-hidden="true"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu Drawer Side Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative z-50 w-full max-w-xs h-full bg-white dark:bg-zinc-950 p-6 shadow-xl flex flex-col justify-between border-l border-zinc-200 dark:border-zinc-800 transition-colors duration-200 overflow-y-auto"
          >
            <div>
              {/* Close Button UI Wrapper */}
              <div className="flex items-center justify-end mb-8">
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-md text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                  aria-label="Close menu"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-2">
                {navLinks.map((nav, index) => {
                  const isActive = pathname === nav.href;
                  return (
                    <Link
                      href={nav.href}
                      key={index}
                      onClick={() => setIsOpen(false)}
                      className={`px-4 py-3 rounded-md text-base font-medium transition-colors ${
                        isActive
                          ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                          : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                      }`}
                    >
                      {nav.name}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Auth / Bottom CTA Action */}
            <div className="mt-auto pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <Link
                href={user ? "/dashboard" : "/auth/login"}
                onClick={() => setIsOpen(false)}
                className={`flex w-full justify-center items-center px-4 py-3 rounded-md text-base font-medium transition-colors ${
                  user
                    ? "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                    : "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
                }`}
              >
                {user ? "Go to Dashboard" : "Sign In"}
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
};