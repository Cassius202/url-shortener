"use server"

import { convertPgAnalytics, formatClicks, mapRowToClick } from '@/components/utilities';
import { sanitizeUrl } from '@/utils/utilities';
import { cookies, headers as nextJsHeaders } from 'next/headers';


const API_URL = `${process.env.NEXT_PUBLIC_API_URL}` || 'http://localhost:5000';

const apiCall = async (
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> => {
  const cookieStore = await cookies();
  const nextHeaders = await nextJsHeaders();

  const userAgent = nextHeaders.get('user-agent') || '';
  const token = cookieStore.get('jwt')?.value;

  // 2. Safely merge all headers together using standard Record<string, string>
  const mergedHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...Object.fromEntries(new Headers(options.headers).entries()), // Safely flattens any header type
    'User-Agent': userAgent,
  };

  if (token) {
    mergedHeaders['Cookie'] = `jwt=${token}`;
  }

  return fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: mergedHeaders,
  });
};

export async function getAnalyticsForUrl(urlId: string) {
  const response = await apiCall(`/analytics/${urlId}`);
  const data = await response.json();

  if (!response.ok) {
    return {
      error: data.error || response.statusText,
      data: null,
      urlData: null,
      success: false,
      status: response.status,
    };
  }
  const analytics = convertPgAnalytics(data.analytics);
  const urlData = sanitizeUrl(data.url);

  return {
    error: null,
    data: analytics,
    urlData,
    success: true,
    status: 200,
  };
}
