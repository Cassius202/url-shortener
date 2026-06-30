export interface User {
  id: number;
  password: string;
  email: string;
  created_at: Date;
}

export interface Url {
  id: number
  user_id: number
  long_url: string
  short_code: string
  clicks: number
  created_at: Date
}

export interface Click {
  id: number
  url_id: number
  clicked_at: Date
  ip_address: string | null
  country: string | null
  city: string | null
  device: string | null
  browser: string | null
  os: string | null
  referrer: string | null
}

export interface UrlAnalytics {
  total_clicks: string;
  unique_visitors: string;
  clicks_today: string;
  clicks_this_week: string;
  clicks_this_month: string;
}


export interface UserAnalytics {
  total_clicks: number;
  unique_visitors: number;
  clicks_today: number;
  clicks_this_week: number;
  clicks_this_month: number;
}