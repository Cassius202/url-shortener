"use client";

import { UrlAnalytics } from "@/constants/types";
import { useSessionStorage } from "@/others/useSessionStorage";
import {useEffect, useState} from "react";

interface ErrorClass {
  message: string;
  status: number;
}
const Analytics = () => {
  const [mounted, setMounted] = useState(false);
  const [analytics, setAnalytics] = useSessionStorage<'analytics', UrlAnalytics>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ErrorClass | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    getAnalytics();
  }, []);

  async function getAnalytics() {

    try {

    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  } 

  if (!mounted) return null;

  return <div>
    
  </div>
};

export default Analytics;