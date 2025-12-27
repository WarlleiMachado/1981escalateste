import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// Admins only: Create a new user
export const createUser = async (req: Request, res: Response) => {
    const userRole = req.user?.role;
    if (userRole !== 'dev' && userRole !== 'admin') {
        return res.status(403).json({ error: 'Acesso negado.' });
    }

    try {
        const { name, email, password, role, pastorType } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Nome, email e senha são obrigatórios.' });
        }

        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return res.status(400).json({ error: 'Usuário já existe.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: role || 'member',
                pastorType,
            },
        });

        const { password: _, ...userWithoutPassword } = user;
        res.status(201).json(userWithoutPassword);
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Falha ao criar usuário.' });
    }
};

// List users with filtering (hides 'dev')
export const listUsers = async (req: Request, res: Response) => {
    // Only Leaders+ can list users
    const userRole = req.user?.role;
    if (!['dev', 'admin', 'pastor', 'leader'].includes(userRole)) {
        return res.status(403).json({ error: 'Acesso negado.' });
    }

    try {
        const users = await prisma.user.findMany({
            where: {
                role: {
                    not: 'dev' // CRITICAL: Hide dev user
                }
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                pastorType: true,
                lastActiveAt: true,
                createdAt: true,
                avatar: true
            },
            orderBy: { name: 'asc' }
        });
        res.json(users);
    } catch (error) {
        console.error('Error listing users:', error);
        res.status(500).json({ error: 'Falha ao listar usuários.' });
    }
};

// Update User Role
export const updateUserRole = async (req: Request, res: Response) => {
    const userRole = req.user?.role;
    if (userRole !== 'dev' && userRole !== 'admin') {
        return res.status(403).json({ error: 'Acesso negado.' });
    }

    try {
        const { id } = req.params;
        const { role, pastorType } = req.body;

        // Prevent updating to 'dev' via API
        if (role === 'dev') {
            return res.status(403).json({ error: 'Operação não permitida.' });
        }

        const user = await prisma.user.update({
            where: { id },
            data: { role, pastorType }
        });

        res.json(user);
    } catch (error) {
        console.error('Error updating role:', error);
        res.status(500).json({ error: 'Falha ao atualizar função.' });
    }
};

// Update Activity (Online Status)
export const updateActivity = async (req: Request, res: Response) => {
    try {
        // req.user is populated by supabaseAuth, so we should use it if possible
        // But for backward compatibility with body.id, we allow both?
        // Let's prefer the ID from the authenticated user if available.
        let id = req.user?.id;

        // If not, fallback to body id (if an admin is updating someone else's activity? No, activity is self).
        // If supabaseAuth is active, req.user MUST be present.
        if (!id && req.body.id) {
            id = req.body.id;
        }

        if (!id) return res.status(400).json({ error: 'User ID required' });

        await prisma.user.update({
            where: { id },
            data: { lastActiveAt: new Date() }
        });

        res.status(200).send('Activity updated');
    } catch (error: any) {
        // Silent fail for stats
        if (error.code === 'P2025') {
            // Record not found, ignore
            return res.status(200).send('User not found, ignored');
        }
        console.error('Error updating activity', error);
        res.status(500).send('Error');
    }
};
