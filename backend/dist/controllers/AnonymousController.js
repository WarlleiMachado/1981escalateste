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
exports.getAnonymousCount = exports.updateHeartbeat = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const updateHeartbeat = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { sessionId } = req.body;
        if (!sessionId) {
            return res.status(400).json({ error: 'Session ID required' });
        }
        yield prisma.anonymousSession.upsert({
            where: { id: sessionId },
            update: { lastActiveAt: new Date() },
            create: { id: sessionId, lastActiveAt: new Date() }
        });
        res.status(200).send('OK');
    }
    catch (error) {
        console.error('Error updating anonymous heartbeat:', error);
        res.status(500).send('Error');
    }
});
exports.updateHeartbeat = updateHeartbeat;
const getAnonymousCount = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
        const count = yield prisma.anonymousSession.count({
            where: {
                lastActiveAt: {
                    gte: fiveMinutesAgo
                }
            }
        });
        res.json({ count });
    }
    catch (error) {
        console.error('Error getting anonymous count:', error);
        res.status(500).json({ error: 'Failed to get count' });
    }
});
exports.getAnonymousCount = getAnonymousCount;
