import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createDepartment = async (req: Request, res: Response) => {
    try {
        const { name, description, leaderName, ministryId } = req.body;
        if (!ministryId) {
            return res.status(400).json({ error: 'Ministry ID is required' });
        }
        const department = await prisma.department.create({
            data: { name, description, leaderName, ministryId },
        });
        res.status(201).json(department);
    } catch (error) {
        console.error('Error creating department:', error);
        res.status(500).json({ error: 'Failed to create department' });
    }
};

export const listDepartments = async (req: Request, res: Response) => {
    try {
        const departments = await prisma.department.findMany({
            include: { ministry: true },
            orderBy: { name: 'asc' }
        });
        res.json(departments);
    } catch (error) {
        console.error('Error listing departments:', error);
        res.status(500).json({ error: 'Failed to list departments' });
    }
};

export const deleteDepartment = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.department.delete({ where: { id } });
        res.status(204).send();
    } catch (error) {
        console.error('Error deleting department:', error);
        res.status(500).json({ error: 'Failed to delete department' });
    }
};
