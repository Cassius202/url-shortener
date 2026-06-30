//controllers to record, get

import { Request, Response, NextFunction } from 'express';
import { recordClick, getClicksByUrlId, getClicksByUserId, getClickAnalytics, getUserClickAnalytics } from '../models/Clicks';
import { Click } from '../types/constants';
import { findUrlById } from '../models/Url';

export const getAnalyticsForUrl = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;
    const userId = req.user!.id;

    const url = await findUrlById(Number(id));

    if (url.user_id !== userId) {
      res.status(401).json({ error: 'You do not have access to this URL' });
      return;
    }

    const analytics = await getClickAnalytics(Number(id));

    res.json({
      analytics,
      url
    });
  } catch (e) {
    res.status(500).json({ error: 'Something went wrong' });
  }
}

export const getAllAnalytics = async (req: Request, res: Response) => {
  try {
    const userId  = req.user!.id;
    
    if (!userId) {
      res.status(401).json({ error: 'You do not have access to this Analytics' });
      return;
    }
    const analytics = await getUserClickAnalytics(Number(userId));

    res.json(analytics);
  } catch (e: unknown) {
    const errMessage = e instanceof Error ? e.message : 'Unknown Error getting analytics';
    res.status(500).json({ error: errMessage });
  }   
}