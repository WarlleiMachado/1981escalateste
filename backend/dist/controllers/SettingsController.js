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
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateMaintenanceSettings = exports.getMaintenanceSettings = exports.broadcastMaintenance = exports.registerMaintenanceSse = exports.getCurrentMaintenanceSettings = void 0;
const client_1 = require("@prisma/client");
const redis_1 = require("../utils/redis");
const prisma = new client_1.PrismaClient();
const sseClients = new Set();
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
const getCurrentMaintenanceSettings = () => __awaiter(void 0, void 0, void 0, function* () {
    const settings = yield prisma.systemSetting.findUnique({
        where: { key: 'maintenance_mode' }
    });
    if (!settings)
        return defaultMaintenance;
    return settings.value;
});
exports.getCurrentMaintenanceSettings = getCurrentMaintenanceSettings;
const registerMaintenanceSse = (res) => __awaiter(void 0, void 0, void 0, function* () {
    sseClients.add(res);
    try {
        const current = yield (0, exports.getCurrentMaintenanceSettings)();
        res.write(`data: ${JSON.stringify(current)}\n\n`);
    }
    catch (_a) { }
});
exports.registerMaintenanceSse = registerMaintenanceSse;
const broadcastMaintenance = (value) => {
    const payload = `data: ${JSON.stringify(value)}\n\n`;
    for (const client of Array.from(sseClients)) {
        try {
            client.write(payload);
        }
        catch (_a) {
            sseClients.delete(client);
        }
    }
};
exports.broadcastMaintenance = broadcastMaintenance;
const getMaintenanceSettings = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const val = yield (0, exports.getCurrentMaintenanceSettings)();
        res.json(val);
    }
    catch (error) {
        console.error('Error fetching maintenance settings:', error);
        res.status(500).json({ error: 'Failed to fetch settings' });
    }
});
exports.getMaintenanceSettings = getMaintenanceSettings;
const updateMaintenanceSettings = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { maintenanceMode } = req.body;
    if (!maintenanceMode) {
        return res.status(400).json({ error: 'Missing maintenanceMode data' });
    }
    try {
        const settings = yield prisma.systemSetting.upsert({
            where: { key: 'maintenance_mode' },
            update: { value: maintenanceMode },
            create: { key: 'maintenance_mode', value: maintenanceMode }
        });
        res.json(settings.value);
        (0, exports.broadcastMaintenance)(settings.value);
        yield (0, redis_1.publish)('maintenance:updated', '1');
    }
    catch (error) {
        console.error('Error updating maintenance settings:', error);
        res.status(500).json({ error: 'Failed to update settings' });
    }
});
exports.updateMaintenanceSettings = updateMaintenanceSettings;
