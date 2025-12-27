import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import http from 'http';
import https from 'https';
import jwt from 'jsonwebtoken';
import { cacheGet, cacheSet, cacheDelByPattern, checkRateLimit } from '../utils/redis';
import { inc } from '../utils/metrics';

const prisma = new PrismaClient();

const ensureDir = (p: string) => {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
};

const UPLOAD_ROOT = path.join(process.cwd(), 'uploads');
ensureDir(UPLOAD_ROOT);
ensureDir(path.join(UPLOAD_ROOT, 'images'));
ensureDir(path.join(UPLOAD_ROOT, 'videos'));
ensureDir(path.join(UPLOAD_ROOT, 'audios'));

const allowed: Record<string, string[]> = {
  image: ['image/png', 'image/jpeg', 'image/webp'],
  video: ['video/mp4', 'video/webm', 'video/ogg'],
  audio: ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg']
};

const dirByType = (type: string) => (type === 'video' ? 'videos' : type === 'audio' ? 'audios' : 'images');
const buildPath = (type: string, filename: string) => `/uploads/${dirByType(type)}/${filename}`;

const storage = multer.diskStorage({
  destination: (req: any, file: any, cb: any) => {
    const type = String(req.body.type || '').toLowerCase();
    const dir = dirByType(type);
    cb(null, path.join(UPLOAD_ROOT, dir));
  },
  filename: (req: any, file: any, cb: any) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '';
    const name = crypto.randomBytes(16).toString('hex') + ext;
    cb(null, name);
  }
});

export const uploadMiddleware = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }
}).single('file');

const getBaseUrl = (req: Request) => {
  const envBase =
    process.env.PUBLIC_UPLOAD_BASE_URL ||
    process.env.SERVICE_URL_BACKEND ||
    process.env.PUBLIC_BASE_URL ||
    '';
  if (envBase) return envBase.replace(/\/+$/, '');
  const proto = (req.headers['x-forwarded-proto'] as string) || 'https';
  const host = (req.headers['x-forwarded-host'] as string) || req.get('host') || 'localhost:3001';
  return `${proto}://${host}`;
};

const authGuard = (roles: string[]) => {
  return (req: Request, res: Response, next: Function) => {
    try {
      const auth = req.headers.authorization || '';
      const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
      if (!token) return res.status(401).json({ error: 'Unauthorized' });
      const secret = process.env.JWT_SECRET || 'dev-secret';
      const payload = jwt.verify(token, secret) as any;
      if (!payload || !payload.role) return res.status(403).json({ error: 'Forbidden' });
      if (!roles.includes(payload.role)) return res.status(403).json({ error: 'Forbidden' });
      (req as any).user = payload;
      next();
    } catch {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  };
};

export const uploadMedia = async (req: Request, res: Response) => {
  try {
    const u = (req as any).user;
    const ok = await checkRateLimit(`upload:${u?.id || 'anon'}`, 10, 60);
    if (!ok) {
      inc('rate_limit_blocked');
      return res.status(429).json({ error: 'Rate limit exceeded' });
    }
    const type = String(req.body.type || '').toLowerCase();
    if (!['image', 'video', 'audio'].includes(type)) return res.status(400).json({ error: 'Invalid type' });
    const file = (req as any).file as any;
    if (!file) return res.status(400).json({ error: 'File missing' });
    if (!allowed[type].includes(file.mimetype)) return res.status(400).json({ error: 'Invalid mime' });
    const filePath = file.path;
    const hash = crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
    const url = `${getBaseUrl(req)}${buildPath(type, file.filename)}`;
    const db: any = prisma as any;
    const created = await db.mediaAsset.create({
      data: {
        type,
        source: 'upload',
        originalName: file.originalname || file.filename,
        filename: file.filename,
        ext: path.extname(file.filename).toLowerCase(),
        mime: file.mimetype,
        size: file.size,
        hash,
        url,
        createdBy: (req as any).user?.id || null
      }
    });
    await cacheDelByPattern(`media:${type}:*`);
    inc('media_upload_count');
    res.json({ ...created, path: buildPath(type, file.filename), url });
  } catch (e: any) {
    res.status(500).json({ error: e?.message || 'Upload failed' });
  }
};

const downloadToFile = (sourceUrl: string, destPath: string) =>
  new Promise<void>((resolve, reject) => {
    try {
      const client = sourceUrl.startsWith('https') ? https : http;
      const req = client.get(sourceUrl, (resp) => {
        if (resp.statusCode && resp.statusCode >= 400) {
          reject(new Error(`HTTP ${resp.statusCode}`));
          return;
        }
        const stream = fs.createWriteStream(destPath);
        resp.pipe(stream);
        stream.on('finish', () => stream.close(() => resolve()));
        stream.on('error', reject);
      });
      req.on('error', reject);
    } catch (e) {
      reject(e);
    }
  });

export const addByUrl = async (req: Request, res: Response) => {
  try {
    const u = (req as any).user;
    const ok = await checkRateLimit(`addurl:${u?.id || 'anon'}`, 10, 60);
    if (!ok) {
      inc('rate_limit_blocked');
      return res.status(429).json({ error: 'Rate limit exceeded' });
    }
    const { type, url: sourceUrl } = req.body as { type: string; url: string };
    const t = String(type || '').toLowerCase();
    if (!['image', 'video', 'audio'].includes(t)) return res.status(400).json({ error: 'Invalid type' });
    if (!sourceUrl) return res.status(400).json({ error: 'Invalid url' });
    const dirName = dirByType(t);
    const filename = crypto.randomBytes(16).toString('hex');
    const tmpPath = path.join(UPLOAD_ROOT, dirName, filename);
    await downloadToFile(sourceUrl, tmpPath);
    const stat = fs.statSync(tmpPath);
    if (stat.size <= 0) {
      fs.unlinkSync(tmpPath);
      return res.status(400).json({ error: 'Empty file' });
    }
    const buf = fs.readFileSync(tmpPath);
    const hash = crypto.createHash('sha256').update(buf).digest('hex');
    const ext = path.extname(new URL(sourceUrl).pathname).toLowerCase() || '';
    const finalName = filename + ext;
    const finalPath = path.join(UPLOAD_ROOT, dirName, finalName);
    fs.renameSync(tmpPath, finalPath);
    const mime = t === 'image' ? 'image/' + (ext.replace('.', '') || 'png') : t === 'video' ? 'video/' + (ext.replace('.', '') || 'mp4') : 'audio/' + (ext.replace('.', '') || 'mpeg');
    const publicUrl = `${getBaseUrl(req)}${buildPath(t, finalName)}`;
    const db: any = prisma as any;
    const created = await db.mediaAsset.create({
      data: {
        type: t,
        source: 'url',
        originalName: path.basename(new URL(sourceUrl).pathname),
        filename: finalName,
        ext: ext,
        mime,
        size: stat.size,
        hash,
        url: publicUrl,
        createdBy: (req as any).user?.id || null
      }
    });
    await cacheDelByPattern(`media:${t}:*`);
    inc('media_addurl_count');
    res.json({ ...created, path: buildPath(t, finalName), url: publicUrl });
  } catch (e: any) {
    res.status(500).json({ error: e?.message || 'Add by URL failed' });
  }
};

export const listMedia = async (req: Request, res: Response) => {
  try {
    const type = String(req.query.type || '').toLowerCase();
    const page = Number(req.query.page || 1);
    const pageSize = Math.min(Number(req.query.pageSize || 24), 100);
    const where = type && ['image', 'video', 'audio'].includes(type) ? { type } : {};
    const key = `media:${type || 'all'}:${page}:${pageSize}`;
    const cached = await cacheGet(key);
    if (cached) {
      inc('cache_hits');
      return res.json(JSON.parse(cached));
    }
    inc('cache_misses');
    const db: any = prisma as any;
    const total = await db.mediaAsset.count({ where });
    const items = await db.mediaAsset.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize
    });
    const payload = { 
      total, 
      page, 
      pageSize, 
      items: items.map((m: any) => ({ 
        ...m, 
        path: buildPath(m.type, m.filename), 
        url: `${getBaseUrl(req)}${buildPath(m.type, m.filename)}` 
      })) 
    };
    await cacheSet(key, JSON.stringify(payload), 60);
    res.json(payload);
  } catch (e: any) {
    res.status(500).json({ error: e?.message || 'List failed' });
  }
};

export const getMedia = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const db: any = prisma as any;
    const asset = await db.mediaAsset.findUnique({ where: { id } });
    if (!asset) return res.status(404).json({ error: 'Not found' });
    res.json({ 
      ...asset, 
      path: buildPath(asset.type, asset.filename), 
      url: `${getBaseUrl(req)}${buildPath(asset.type, asset.filename)}` 
    });
  } catch (e: any) {
    res.status(500).json({ error: e?.message || 'Get failed' });
  }
};

export const deleteMedia = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const db: any = prisma as any;
    const asset = await db.mediaAsset.findUnique({ where: { id } });
    if (!asset) return res.status(404).json({ error: 'Not found' });
    const dirName = asset.type === 'video' ? 'videos' : asset.type === 'audio' ? 'audios' : 'images';
    const filePath = path.join(UPLOAD_ROOT, dirName, asset.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    await db.mediaAsset.delete({ where: { id } });
    await cacheDelByPattern(`media:${asset.type}:*`);
    inc('media_delete_count');
    res.json({ ok: true });
  } catch (e: any) {
    res.status(500).json({ error: e?.message || 'Delete failed' });
  }
};

export const mediaAuthGuard = authGuard(['dev', 'admin']);
