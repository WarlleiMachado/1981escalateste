import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Public: List all ministries
export const listMinistries = async (req: Request, res: Response) => {
    try {
        // If table is empty, return default list or empty array
        const ministries = await prisma.ministry.findMany({
            include: { departments: true },
            orderBy: { name: 'asc' },
        });

        // Fallback if empty (for initial dev experience)
        if (ministries.length === 0) {
            return res.json([
                { id: '1', name: 'Louvor e Adoração' },
                { id: '2', name: 'Intercessão' },
                { id: '3', name: 'Infantil' },
                { id: '4', name: 'Jovens' },
                { id: '5', name: 'Ensino' },
                { id: '6', name: 'Artes' },
                { id: '7', name: 'Recepção' },
                { id: '8', name: 'Mídia' },
                { id: '9', name: 'Missões' },
            ]);
        }

        res.json(ministries);
    } catch (error) {
        console.error('Error listing ministries:', error);
        res.status(500).json({ error: 'Falha ao listar ministérios.' });
    }
};

// Admin: Create ministry (Seed/Helper)
export const createMinistry = async (req: Request, res: Response) => {
    try {
        const { name, description } = req.body;
        const ministry = await prisma.ministry.create({
            data: { name, description },
        });
        res.status(201).json(ministry);
    } catch (error) {
        console.error('Error creating ministry:', error);
        res.status(500).json({ error: 'Falha ao criar ministério.' });
    }
};
