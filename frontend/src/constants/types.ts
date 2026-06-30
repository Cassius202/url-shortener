export interface User {
  id: string;
  email: string;
}
export interface UserFormData {
  email: string;
  password: string;
}
export interface ShortUrl {
  id: string;
  userId: string;
  longUrl: string;
  shortCode: string;
  createdAt: Date;
  clicks: number;
}

export interface ServerResponse<T> {
  error: string | null;
  data: T | null;
  success: boolean;
}

export interface Click {
  id: number;
  urlId: number;
  clickedAt: Date;
  ipAddress: string;
  country: string;
  city: string;
  device: string;
  browser: string;
  os: string;
  referrer: string;
}

export interface RawClick {
  id: number;
  url_id: number;
  clicked_at: Date;
  ip_address: string;
  country: string;
  city: string;
  device: string;
  browser: string;
  os: string;
  referrer: string;
}

export interface RawUrlAnalytics {
  total_clicks: number;
  unique_visitors: number;
  clicks_today: number;
  clicks_this_week: number;
  clicks_this_month: number;
}

export interface UrlAnalytics {
  totalClicks: number;
  uniqueVisitors: number;
  clicksToday: number;
  clicksThisWeek: number;
  clicksThisMonth: number;
}