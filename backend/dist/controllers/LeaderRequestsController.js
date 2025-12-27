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
exports.updateRequestStatus = exports.listRequests = exports.createRequest = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// Public: Create a new leader request
const createRequest = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, email, phone, ministry } = req.body;
        if (!name || !email || !phone || !ministry) {
            return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
        }
        const request = yield prisma.leaderRequest.create({
            data: {
                name,
                email,
                phone,
                ministry,
                status: 'pending',
            },
        });
        res.status(201).json(request);
    }
    catch (error) {
        console.error('Error creating leader request:', error);
        res.status(500).json({ error: 'Falha ao criar solicitação.' });
    }
});
exports.createRequest = createRequest;
// Admin: List all requests
const listRequests = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const requests = yield prisma.leaderRequest.findMany({
            orderBy: { createdAt: 'desc' },
        });
        res.json(requests);
    }
    catch (error) {
        console.error('Error listing leader requests:', error);
        res.status(500).json({ error: 'Falha ao listar solicitações.' });
    }
});
exports.listRequests = listRequests;
// Admin: Update request status
const updateRequestStatus = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const { status } = req.body;
        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ error: 'Status inválido.' });
        }
        const request = yield prisma.leaderRequest.update({
            where: { id },
            data: { status },
        });
        res.json(request);
    }
    catch (error) {
        console.error('Error updating leader request:', error);
        res.status(500).json({ error: 'Falha ao atualizar solicitação.' });
    }
});
exports.updateRequestStatus = updateRequestStatus;
