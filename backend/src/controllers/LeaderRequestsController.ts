import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Public: Create a new leader request
export const createRequest = async (req: Request, res: Response) => {
    try {
        const { name, email, phone, ministry } = req.body;

        if (!name || !email || !phone || !ministry) {
            return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
        }

        const request = await prisma.leaderRequest.create({
            data: {
                name,
                email,
                phone,
                ministry,
                status: 'pending',
            },
        });

        res.status(201).json(request);
    } catch (error) {
        console.error('Error creating leader request:', error);
        res.status(500).json({ error: 'Falha ao criar solicitação.' });
    }
};

// Admin: List all requests
export const listRequests = async (req: Request, res: Response) => {
    try {
        const requests = await prisma.leaderRequest.findMany({
            orderBy: { createdAt: 'desc' },
        });
        res.json(requests);
    } catch (error) {
        console.error('Error listing leader requests:', error);
        res.status(500).json({ error: 'Falha ao listar solicitações.' });
    }
};

// Admin: Update request status
export const updateRequestStatus = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ error: 'Status inválido.' });
        }

        const request = await prisma.leaderRequest.update({
            where: { id },
            data: { status },
        });

        res.json(request);
    } catch (error) {
        console.error('Error updating leader request:', error);
        res.status(500).json({ error: 'Falha ao atualizar solicitação.' });
    }
};
