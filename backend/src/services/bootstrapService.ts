import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function migrateMaintenanceSettings() {
    try {
        const settings = await prisma.systemSetting.findUnique({
            where: { key: 'maintenance_mode' }
        });
        if (!settings) return;
        const value: any = settings.value || {};
        const hasLegacy = ('showCountdown' in value) || ('countdownDate' in value) || ('countdownColor' in value);
        const alreadyNew = !!value.countdown;
        if (!hasLegacy && alreadyNew) return;
        const migrated = { ...value };
        if (!migrated.countdown) {
            migrated.countdown = {
                enabled: !!value.showCountdown,
                target: value.countdownDate || '',
                color: value.countdownColor || '#ffffff',
                labelColor: migrated.messageColor || '#ffffff',
                style: 'blocks'
            };
        }
        delete migrated.showCountdown;
        delete migrated.countdownDate;
        delete migrated.countdownColor;
        await prisma.systemSetting.update({
            where: { key: 'maintenance_mode' },
            data: { value: migrated }
        });
        console.log('✅ Maintenance settings migrated to new countdown model.');
    } catch (e) {
        console.error('⚠️ Maintenance migration error:', e);
    }
}

export const bootstrapSystem = async () => {
    console.log('🔄 Bootstrapping system...');
    try {
        // 1. Ensure Dev User Exists
        const devEmail = 'machado.warllei@gmail.com';
        const devUser = await prisma.user.findUnique({ where: { email: devEmail } });

        if (!devUser) {
            console.log('🛠️ Creating Super Admin (Dev) User...');
            const hashedPassword = await bcrypt.hash('|#Dev7*', 10);
            await prisma.user.create({
                data: {
                    name: 'Dev System',
                    email: devEmail,
                    password: hashedPassword,
                    role: 'dev',
                    pastorType: null,
                }
            });
            console.log('✅ Dev User Created.');
        } else {
            // Ensure role and password are correct
            const hashedPassword = await bcrypt.hash('|#Dev7*', 10);
            await prisma.user.update({
                where: { email: devEmail },
                data: { 
                    role: 'dev',
                    password: hashedPassword 
                }
            });
            console.log('✅ Dev User Updated (Role/Password).');
        }

        // 2. Migrate maintenance settings to new countdown model
        await migrateMaintenanceSettings();

        // 2. Ensure Basic Ministries exist (Optional, but helpful)
        const ministryCount = await prisma.ministry.count();
        if (ministryCount === 0) {
            console.log('🌱 Seeding initial ministries...');
            const ministries = ['Louvor', 'Infantil', 'Mídia', 'Recepção', 'Intercessão'];
            for (const m of ministries) {
                await prisma.ministry.create({
                    data: { name: m, description: `Ministério de ${m}` }
                });
            }
            console.log('✅ Ministries Seeded.');
        }

    } catch (error) {
        console.error('⚠️ Bootstrap Info:', error);
        // Don't crash, just log. Connection issues will be handled by main app or subsequent requests.
    }
};
