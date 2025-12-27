import { Request, Response, NextFunction } from 'express';
import { inc } from '../utils/metrics';

type Entry = { count: number; resetAt: number };
const store = new Map<string, Entry>();

const WINDOW_MS = 60_000;
const MAX_REQ = 300;

export const rateLimit = (req: Request, res: Response, next: NextFunction) => {
  const now = Date.now();
  const key = (req.headers['x-real-ip'] as string) || req.ip || 'unknown';
  const cur = store.get(key);
  if (!cur || cur.resetAt < now) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    next();
    return;
  }
  if (cur.count >= MAX_REQ) {
    inc('rate_limit_blocked');
    res.status(429).json({ error: 'too_many_requests' });
    return;
  }
  cur.count += 1;
  next();
};

