import { Request, Response, NextFunction } from 'express';

export const logger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  const { method, url } = req;
  const ip = (req.headers['x-real-ip'] as string) || req.ip;
  res.on('finish', () => {
    const duration = Date.now() - start;
    const status = res.statusCode;
    process.stdout.write(`${method} ${url} ${status} ${duration}ms ${ip}\n`);
  });
  next();
};

