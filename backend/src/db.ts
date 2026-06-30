import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL!
});

export const testConnection = async () => {
  try {
    await pool.query('SELECT 1')
    console.log('Connection to PostgreSQL is successful')
  } catch (error) {
    console.error('Connection to PostgreSQL failed: ', error)
    process.exit(1);
  }
}

pool.on('connect', () => {
  console.log('Connected to PostgreSQL successfully')
}); //connect is an event listener

pool.on('error', (err) => {
  console.error('PostgreSQL error: ', err);
  process.exit(1);
});

export const db = {
  query: <T extends Record<string, any> = any >(text: string, params?: any[]) => pool.query<T>(text, params)
}

export default pool;