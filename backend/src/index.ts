import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { logger } from './middlewares/logger';
import { rateLimit } from './middlewares/rateLimit';
import settingsRouter from './routes/settings';
import authRouter from './routes/auth';
import mediaRouter from './routes/media';
import leaderRequestsRouter from './routes/leaderRequests';
import ministriesRouter from './routes/ministries';
import departmentsRouter from './routes/departments';
import usersRouter from './routes/users';
import anonymousRouter from './routes/anonymous';
import path from 'path';
import fs from 'fs';
import { subscribe } from './utils/redis';
import { broadcastMaintenance, getCurrentMaintenanceSettings } from './controllers/SettingsController';
import { getSnapshot, getPrometheus } from './utils/metrics';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(logger);
app.use(rateLimit);
app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: false }));
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Frame-Options', 'DENY');
  next();
});
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Routes
app.use('/api/settings', settingsRouter);
app.use('/api/auth', authRouter);
app.use('/api/media', mediaRouter);
app.use('/api/leader-requests', leaderRequestsRouter);
app.use('/api/ministries', ministriesRouter);
app.use('/api/departments', departmentsRouter);
app.use('/api/users', usersRouter);
app.use('/api/anonymous', anonymousRouter);
const uploadsDir = process.env.UPLOAD_ROOT_DIR
  ? path.resolve(process.env.UPLOAD_ROOT_DIR)
  : path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
for (const sub of ['images', 'videos', 'audios']) {
  const p = path.join(uploadsDir, sub);
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir, { dotfiles: 'ignore', maxAge: '7d' }));

app.get('/', (req, res) => {
    res.send('Organize Backend is running!');
});

app.get('/health', (req, res) => {
    res.status(200).json({
        ok: true,
        service: 'organize-backend',
        uptime: process.uptime(),
        timestamp: Date.now()
    });
});

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
app.get('/ready', async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.status(200).json({ ok: true });
    } catch (e) {
        res.status(503).json({ ok: false, error: e instanceof Error ? e.message : 'db not ready' });
    }
});

app.get('/metrics', (req, res) => {
    res.status(200).json(getSnapshot());
});

app.get('/metrics-prom', (req, res) => {
    res.setHeader('Content-Type', 'text/plain; version=0.0.4; charset=utf-8');
    res.status(200).send(getPrometheus());
});

import { bootstrapSystem } from './services/bootstrapService';

// ...

app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
    bootstrapSystem();
    subscribe('maintenance:updated', async () => {
        try {
            const val = await getCurrentMaintenanceSettings();
            broadcastMaintenance(val);
        } catch {}
    });
});
