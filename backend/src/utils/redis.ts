import Redis from 'ioredis';

let client: Redis | null = null;
let pub: Redis | null = null;
let sub: Redis | null = null;

const enabled = (process.env.REDIS_ENABLED || '').toLowerCase() === 'true';
const url = process.env.REDIS_URL || '';

export const getRedis = (): Redis | null => {
  if (!enabled || !url) return null;
  if (!client) {
    client = new Redis(url);
  }
  return client;
};

export const getPub = (): Redis | null => {
  const c = getRedis();
  if (!c) return null;
  if (!pub) pub = new Redis(url);
  return pub;
};

export const getSub = (): Redis | null => {
  const c = getRedis();
  if (!c) return null;
  if (!sub) sub = new Redis(url);
  return sub;
};

export const cacheGet = async (key: string): Promise<string | null> => {
  const c = getRedis();
  if (!c) return null;
  return await c.get(key);
};

export const cacheSet = async (key: string, value: string, ttlSeconds: number): Promise<void> => {
  const c = getRedis();
  if (!c) return;
  await c.set(key, value, 'EX', ttlSeconds);
};

export const cacheDel = async (key: string): Promise<void> => {
  const c = getRedis();
  if (!c) return;
  await c.del(key);
};

export const cacheDelByPattern = async (pattern: string): Promise<void> => {
  const c = getRedis();
  if (!c) return;
  let cursor = '0';
  do {
    const res = await c.scan(cursor, 'MATCH', pattern, 'COUNT', '100');
    cursor = res[0];
    const keys = res[1];
    if (keys && keys.length) {
      await c.del(...keys);
    }
  } while (cursor !== '0');
};

export const publish = async (channel: string, message: string): Promise<void> => {
  const p = getPub();
  if (!p) return;
  await p.publish(channel, message);
};

export const subscribe = async (channel: string, handler: (msg: string) => void): Promise<void> => {
  const s = getSub();
  if (!s) return;
  await s.subscribe(channel);
  s.on('message', (ch, msg) => {
    if (ch === channel) handler(msg);
  });
};

export const checkRateLimit = async (key: string, limit: number, windowSeconds: number): Promise<boolean> => {
  const c = getRedis();
  if (!c) return true;
  const nowKey = `rl:${key}`;
  const count = await c.incr(nowKey);
  if (count === 1) {
    await c.expire(nowKey, windowSeconds);
  }
  return count <= limit;
};
