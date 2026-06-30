import { db } from "../db";
import { Url } from "../types/constants";

export const createUrl = async (longUrl: string, shortCode: string, userId: number) => {
  const result = await db.query<Url>(
    'INSERT INTO urls (user_id, long_url, short_code) VALUES ($1, $2, $3) RETURNING *', [userId, longUrl, shortCode]
  )
  return result.rows[0];
}

export const findUrlByShortCode = async (shortCode: string) => {
  const result = await db.query<Url>('SELECT * FROM urls WHERE short_code = $1', [shortCode]);
  return result.rows[0] || null;
}

export const findUrlsByUserId = async (userId: number) => {
  const result = await db.query<Url>('SELECT * FROM urls WHERE user_id = $1', [userId]);
  return result.rows;
}

export const findUrlByLongUrl = async (longUrl: string, userId: number) => {
  const result = await db.query<Url>('SELECT * FROM urls WHERE long_url = $1 AND user_id = $2', [longUrl, userId]);
  return result.rows[0] || null;
}

export const incrementClicks = async (code: string) => {
  const result = await db.query<Url>(
    'UPDATE urls SET clicks = clicks + 1 WHERE short_code = $1 RETURNING *',
    [code]
  )
  return result.rows[0];
}

// export const updateUrl = async (id: number, longUrl: string, shortCode: string): Promise<boolean> => {
//   const result = await db.query<Url>(
//     'UPDATE urls SET long_url = $1, short_code = $2 WHERE id = $3 RETURNING *',
//     [longUrl, shortCode, id]
//   )
//   return result.rowCount === 1;
// }

export const deleteUrl = async (id: number, userId: number): Promise<boolean> => {
  const result = await db.query<Url>('DELETE FROM urls WHERE id = $1 AND user_id = $2 RETURNING *', [id, userId])
  return result.rowCount === 1;
}

export const findUrlById = async (id: number) => {
  const result = await db.query<Url>(
    'SELECT * FROM urls WHERE id = $1', [id]
  )
  return result.rows[0] || null;
}