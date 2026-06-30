import { Request, Response, NextFunction } from 'express';

import jwt from 'jsonwebtoken';
import { findUserById } from '../models/User.js';
import { userInfo } from 'node:os';

export const protect = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies.jwt;
    if (!token) {
      res.status(401).json({error: 'Unauthorized, no token'});
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number };

    const user = await findUserById(decoded.userId);

    if (!user) {
      res.status(401).json({error: 'Unauthorized, invalid token'});
      return;
    }
    req.user = user;

    next();
  } catch (e: unknown) {
    res.status(401).json({error: 'Unauthorized, invalid token'});
  }
}

