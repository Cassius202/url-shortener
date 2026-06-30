import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

export const validate = <T extends z.ZodTypeAny>(schema: T) => (req: Request, res: Response, next: NextFunction) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
      res.status(400).json({ errors: z.flattenError(result.error).fieldErrors })
      return
    }
    req.body = result.data
    next()

}

