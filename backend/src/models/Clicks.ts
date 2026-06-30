import { db } from "../db";
import { Click } from "../types/constants";
import { UserAnalytics } from "../types/constants";

export async function recordClick(
  urlId: number,  // 👈 Fix: parameter name (url.id is invalid syntax)
  {
    ip_address,
    country,
    city,
    device,
    browser,
    os,
    referrer,
  }: {
    ip_address: string | null;
    country: string | null;
    city: string | null;
    device: string | null;
    browser: string | null;
    os: string | null;
    referrer: string | null;
  }
) {
  try {
    const result = await db.query<Click>(
      'INSERT INTO clicks (url_id, ip_address, country, city, device, browser, os, referrer) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [urlId, ip_address, country, city, device, browser, os, referrer]
    );

    return result.rows[0]; // 👈 Return the inserted click
  } catch (e: unknown) {
    const errMessage = e instanceof Error ? e.message : 'Unknown Error logging click';
    console.error('Failed to record click:', errMessage);
    throw e; // 👈 Throw the error, don't just log it
  }
}

// ✅ Add helper to get analytics for a URL
export async function getClickAnalytics(urlId: number) {
  try {
    const result = await db.query(
      `SELECT 
        COUNT(*) as total_clicks,
        COUNT(DISTINCT ip_address) as unique_visitors,
        COUNT(*) FILTER (WHERE clicked_at > NOW() - INTERVAL '24 hours') as clicks_today,
        COUNT(*) FILTER (WHERE clicked_at > NOW() - INTERVAL '7 days') as clicks_this_week,
        COUNT(*) FILTER (WHERE clicked_at > NOW() - INTERVAL '30 days') as clicks_this_month
       FROM clicks 
       WHERE url_id = $1`,
      [urlId]
    );
    return result.rows[0];
  } catch (e: unknown) {
    const errMessage = e instanceof Error ? e.message : 'Unknown Error getting analytics';
    console.error('Failed to get analytics:', errMessage);
    throw e;
  }
}

export async function getClicksByUrlId(urlId: number): Promise<Click[]> {
  try {
    const result = await db.query<Click>(
      'SELECT * FROM clicks WHERE url_id = $1 ORDER BY clicked_at DESC',
      [urlId]
    );
    return result.rows;
  } catch (e: unknown) {
    const errMessage = e instanceof Error ? e.message : 'Unknown Error getting clicks';
    console.error('Failed to get clicks:', errMessage);
    throw e;
  }
}

export async function getClicksByUserId(userId: number): Promise<Click[]> {
  try {
    const result = await db.query<Click>(
      'SELECT * FROM clicks WHERE user_id = $1 GROUP BY url_id ORDER BY clicked_at DESC',
      [userId]
    );
    return result.rows;
  } catch (e: unknown) {
    const errMessage = e instanceof Error ? e.message : 'Unknown Error getting clicks';
    console.error('Failed to get clicks:', errMessage);
    throw e;
  }
}

export const getUserClickAnalytics = async (userId: number): Promise<UserAnalytics> => {
  const result = await db.query(
    `SELECT 
        COUNT(c.id) as total_clicks,
        COUNT(DISTINCT c.ip_address) as unique_visitors,
        COUNT(c.id) FILTER (WHERE c.clicked_at > NOW() - INTERVAL '24 hours') as clicks_today,
        COUNT(c.id) FILTER (WHERE c.clicked_at > NOW() - INTERVAL '7 days') as clicks_this_week,
        COUNT(c.id) FILTER (WHERE c.clicked_at > NOW() - INTERVAL '30 days') as clicks_this_month
     FROM clicks c
     INNER JOIN urls u ON c.url_id = u.id
     WHERE u.user_id = $1`,
    [userId]
  );

  const rawData = result.rows[0];

  return {
    total_clicks: Number(rawData.total_clicks),
    unique_visitors: Number(rawData.unique_visitors),
    clicks_today: Number(rawData.clicks_today),
    clicks_this_week: Number(rawData.clicks_this_week),
    clicks_this_month: Number(rawData.clicks_this_month),
  };
};