import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { publish } from '../utils/redis';

const prisma = new PrismaClient();
const sseClients = new Set<Response>();

const defaultMaintenance = {
    isActive: false,
    title: 'Site em Manutenção',
    message: 'Estamos realizando melhorias no site. Por favor, volte em breve.',
    buttons: [],
    countdown: {
        enabled: false,
        target: '',
        color: '#ffffff',
        labelColor: '#ffffff',
        style: 'blocks'
    }
};

export const getCurrentMaintenanceSettings = async (): Promise<any> => {
    const settings = await prisma.systemSetting.findUnique({
        where: { key: 'maintenance_mode' }
    });
    if (!settings) return defaultMaintenance;
    return settings.value;
};

export const registerMaintenanceSse = async (res: Response) => {
    sseClients.add(res);
    try {
        const current = await getCurrentMaintenanceSettings();
        res.write(`data: ${JSON.stringify(current)}\n\n`);
    } catch { }
};

export const broadcastMaintenance = (value: any) => {
    const payload = `data: ${JSON.stringify(value)}\n\n`;
    for (const client of Array.from(sseClients)) {
        try {
            client.write(payload);
        } catch {
            sseClients.delete(client);
        }
    }
};

export const getMaintenanceSettings = async (req: Request, res: Response) => {
    try {
        const val = await getCurrentMaintenanceSettings();
        res.json(val);
    } catch (error) {
        console.error('Error fetching maintenance settings:', error);
        res.status(500).json({ error: 'Failed to fetch settings' });
    }
};

export const updateMaintenanceSettings = async (req: Request, res: Response) => {
    // Check Permissions
    const userRole = req.user?.role;
    if (userRole !== 'dev' && userRole !== 'admin') {
        return res.status(403).json({ error: 'Acesso negado. Apenas administradores.' });
    }

    const { maintenanceMode } = req.body;

    if (!maintenanceMode) {
        return res.status(400).json({ error: 'Missing maintenanceMode data' });
    }

    try {
        const settings = await prisma.systemSetting.upsert({
            where: { key: 'maintenance_mode' },
            update: { value: maintenanceMode },
            create: { key: 'maintenance_mode', value: maintenanceMode }
        });

        res.json(settings.value);
        broadcastMaintenance(settings.value);
        await publish('maintenance:updated', '1');
    } catch (error) {
        console.error('Error updating maintenance settings:', error);
        res.status(500).json({ error: 'Failed to update settings' });
    }
};
