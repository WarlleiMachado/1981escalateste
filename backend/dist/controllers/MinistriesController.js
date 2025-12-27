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
exports.createMinistry = exports.listMinistries = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// Public: List all ministries
const listMinistries = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // If table is empty, return default list or empty array
        const ministries = yield prisma.ministry.findMany({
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
    }
    catch (error) {
        console.error('Error listing ministries:', error);
        res.status(500).json({ error: 'Falha ao listar ministérios.' });
    }
});
exports.listMinistries = listMinistries;
// Admin: Create ministry (Seed/Helper)
const createMinistry = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, description } = req.body;
        const ministry = yield prisma.ministry.create({
            data: { name, description },
        });
        res.status(201).json(ministry);
    }
    catch (error) {
        console.error('Error creating ministry:', error);
        res.status(500).json({ error: 'Falha ao criar ministério.' });
    }
});
exports.createMinistry = createMinistry;
