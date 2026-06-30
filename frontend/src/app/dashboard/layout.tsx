"use client"

import { SideBar } from "./_components/sidebar";
import { useOnlineStatus } from "@/others/useOnlineStatus";
import OfflineError from "./offline-error";
import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const isOnline = useOnlineStatus();
  const { user } = useAuthStore();
  const router = useRouter();
  const timer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const mountTimer = setTimeout(() => {
      setMounted(true);
    }, 1000);
    return () => clearTimeout(mountTimer);
  }, []);

  useEffect(() => {
    if (user === null) {
      timer.current = setTimeout(() => {
        router.push('/auth/login');
      }, 300);
    }

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [user, router]);

  if (!isOnline && !navigator.onLine && mounted) {
    return <OfflineError />;
  }

  return (
    <div className="min-h-full flex flex-col">
      <SideBar />
      <div className="lg:pl-75">
        {children}
      </div>
    </div>
  );
}