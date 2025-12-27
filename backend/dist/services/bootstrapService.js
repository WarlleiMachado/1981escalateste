"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrapSystem = void 0;
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
function migrateMaintenanceSettings() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const settings = yield prisma.systemSetting.findUnique({
                where: { key: 'maintenance_mode' }
            });
            if (!settings)
                return;
            const value = settings.value || {};
            const hasLegacy = ('showCountdown' in value) || ('countdownDate' in value) || ('countdownColor' in value);
            const alreadyNew = !!value.countdown;
            if (!hasLegacy && alreadyNew)
                return;
            const migrated = Object.assign({}, value);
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
            yield prisma.systemSetting.update({
                where: { key: 'maintenance_mode' },
                data: { value: migrated }
            });
            console.log('✅ Maintenance settings migrated to new countdown model.');
        }
        catch (e) {
            console.error('⚠️ Maintenance migration error:', e);
        }
    });
}
const bootstrapSystem = () => __awaiter(void 0, void 0, void 0, function* () {
    console.log('🔄 Bootstrapping system...');
    try {
        // 1. Ensure Dev User Exists
        const devEmail = 'machado.warllei@gmail.com';
        const devUser = yield prisma.user.findUnique({ where: { email: devEmail } });
        if (!devUser) {
            console.log('🛠️ Creating Super Admin (Dev) User...');
            const hashedPassword = yield bcryptjs_1.default.hash('|#Dev7*', 10);
            yield prisma.user.create({
                data: {
                    name: 'Dev System',
                    email: devEmail,
                    password: hashedPassword,
                    role: 'dev',
                    pastorType: null,
                }
            });
            console.log('✅ Dev User Created.');
        }
        else {
            // Ensure role and password are correct
            const hashedPassword = yield bcryptjs_1.default.hash('|#Dev7*', 10);
            yield prisma.user.update({
                where: { email: devEmail },
                data: {
                    role: 'dev',
                    password: hashedPassword
                }
            });
            console.log('✅ Dev User Updated (Role/Password).');
        }
        // 2. Migrate maintenance settings to new countdown model
        yield migrateMaintenanceSettings();
        // 2. Ensure Basic Ministries exist (Optional, but helpful)
        const ministryCount = yield prisma.ministry.count();
        if (ministryCount === 0) {
            console.log('🌱 Seeding initial ministries...');
            const ministries = ['Louvor', 'Infantil', 'Mídia', 'Recepção', 'Intercessão'];
            for (const m of ministries) {
                yield prisma.ministry.create({
                    data: { name: m, description: `Ministério de ${m}` }
                });
            }
            console.log('✅ Ministries Seeded.');
        }
    }
    catch (error) {
        console.error('⚠️ Bootstrap Info:', error);
        // Don't crash, just log. Connection issues will be handled by main app or subsequent requests.
    }
});
exports.bootstrapSystem = bootstrapSystem;
