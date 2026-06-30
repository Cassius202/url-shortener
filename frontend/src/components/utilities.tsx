// utils/helpers.ts

import { RawUrlAnalytics, UrlAnalytics } from "@/constants/types";
import { Click, RawClick } from "@/constants/types";


const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const capitalizeFirstLetter = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const verifyEmail = (email: string): boolean => {
  const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
};

export function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const firstCondition = parsed.protocol === 'http:' || parsed.protocol === 'https:';
    const secondCondition = url.startsWith('http://') || url.startsWith('https://');

    return firstCondition && secondCondition;
  } catch {
    return false;
  }
}

// ✅ FIXED: No async
export function formatShortCode(shortCode: string) {
  return `${API_URL}/${shortCode}`;
}

// ✅ FIXED: Only call these from client components
export async function copyShortCode(shortCode: string) {
  if (typeof window === 'undefined' || !navigator?.clipboard) {
    console.warn('Clipboard API not available');
    return { error: 'Clipboard API not available' };
  }
  
  try {
    await navigator.clipboard.writeText(shortCode);
    return { success: true };
  } catch (e: unknown) {
    console.error(e);
    return { error: 'Failed to copy short code' };
  }
}

export async function copyShortCodeUrl(shortCode: string) {
  if (typeof window === 'undefined' || !navigator?.clipboard) {
    console.warn('Clipboard API not available');
    return { error: 'Clipboard API not available' };
  }
  
  try {
    await navigator.clipboard.writeText(`${API_URL}/${shortCode}`);
    return { success: true, url: `${API_URL}/${shortCode}` };
  } catch (e: unknown) {
    console.error(e);
    return { error: 'Failed to copy short code URL' };
  }
}

export function convertPgAnalytics(raw: RawUrlAnalytics): UrlAnalytics {
  return {
    totalClicks: Number(raw.total_clicks) || 0,
    uniqueVisitors: Number(raw.unique_visitors) || 0,
    clicksToday: Number(raw.clicks_today) || 0,
    clicksThisWeek: Number(raw.clicks_this_week) || 0,
    clicksThisMonth: Number(raw.clicks_this_month) || 0,
  };
}
export function mapRowToClick(row: RawClick): Click {
  return {
    id: row.id,
    urlId: row.url_id,
    clickedAt: row.clicked_at ? new Date(row.clicked_at) : new Date(),
    ipAddress: row.ip_address,
    country: row.country,
    city: row.city,
    device: row.device,
    browser: row.browser,
    os: row.os,
    referrer: row.referrer,
  };
}

export function formatClicks(rows: RawClick[]): Click[] {
  return rows.map(mapRowToClick);
}