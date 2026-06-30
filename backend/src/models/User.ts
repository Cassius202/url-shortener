import { db } from "../db";
import bcrypt from 'bcryptjs';
import { User } from '../types/constants';

export const createUser = async (email: string, password: string) => {
  const hashedPassword = await bcrypt.hash(password, 12);
  const result = await db.query<User>(
    'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING *',
    [email, hashedPassword]
  )
  return result.rows[0];
};

export const findUserByEmail = async (email: string) => {
  const result = await db.query<User>('SELECT * FROM users WHERE email = $1', [email]);
  return result.rows[0] || null;
}

export const findUserById = async (id: number) => {
  const result = await db.query<User>('SELECT * FROM users WHERE id = $1', [id]);
  return result.rows[0] || null;
}