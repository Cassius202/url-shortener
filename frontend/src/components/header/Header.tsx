"use client";

import { ASSETS, navLinks } from "@/constants/assets";
import Image from "next/image";
import Link from "next/link";
import { capitalizeFirstLetter } from "../utilities";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/stores/useAuthStore";
import { UserBox } from "./UserBox";
import { MobileMenu } from "./mobileMenu";
import { Sidebar } from "lucide-react";
export const Header = () => {
  const [mounted, setMounted] = useState(false);
  const { user, isLoading } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const pathname = usePathname();

  if (!mounted) return null;

  // Hides header on auth and dashboard routes
  if (pathname.startsWith("/auth") || pathname === "/dashboard") return null;

  if (isLoading) return <div className="py-4 px-8 sm:px-12" />;

  return (
    <header className="flex items-center justify-between py-4 px-8 sm:px-12 lg:px-24 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-200">
      <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 rounded-md text-zinc-200 hover:text-zinc-800 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-800">
        <Sidebar />
      </button>
      {/* Logo Section */}
      <div className="logo flex items-center gap-3">
        <Image src={ASSETS.logo} alt="Logo" height={40} width={40} className="object-contain" />
        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 max-md:hidden">
          URL Shortener
        </h1>
      </div>

      {/* Navigation */}
      <Navigation path={pathname} />

      {/* Auth Action */}
      <div>
        {user ? (
          <UserBox user={user} />
        ) : (
          /* FIX: Changed lowercase <link> to uppercase <Link> */
          <Link 
            href="/auth/login" 
            className="btn btn-primary px-4 py-2 rounded-md text-sm font-medium bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 transition-colors"
          >
            Sign In
          </Link>
        )}
      </div>
      <MobileMenu isOpen={isOpen} setIsOpen={setIsOpen} user={user} />
    </header>
  );
};

const Navigation = ({ path }: { path: string }) => {
  return (
    <nav className="flex items-center gap-2 max-md:hidden">
      {navLinks.map((nav, index) => {
        const isActive = path === nav.href;
        return (
          <Link
            href={nav.href}
            key={index}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive
                ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            }`}
          >
            {capitalizeFirstLetter(nav.name)}
          </Link>
        );
      })}
    </nav>
  );
};