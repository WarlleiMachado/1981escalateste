import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const updateHeartbeat = async (req: Request, res: Response) => {
    try {
        const { sessionId } = req.body;
        if (!sessionId) {
            return res.status(400).json({ error: 'Session ID required' });
        }

        await prisma.anonymousSession.upsert({
            where: { id: sessionId },
            update: { lastActiveAt: new Date() },
            create: { id: sessionId, lastActiveAt: new Date() }
        });

        res.status(200).send('OK');
    } catch (error) {
        console.error('Error updating anonymous heartbeat:', error);
        res.status(500).send('Error');
    }
};

export const getAnonymousCount = async (req: Request, res: Response) => {
    try {
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
        const count = await prisma.anonymousSession.count({
            where: {
                lastActiveAt: {
                    gte: fiveMinutesAgo
                }
            }
        });
        res.json({ count });
    } catch (error) {
        console.error('Error getting anonymous count:', error);
        res.status(500).json({ error: 'Failed to get count' });
    }
};
