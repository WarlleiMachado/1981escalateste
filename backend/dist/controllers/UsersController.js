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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateActivity = exports.updateUserRole = exports.listUsers = exports.createUser = void 0;
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
// Admin: Create a new user
const createUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, email, password, role, pastorType } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Nome, email e senha são obrigatórios.' });
        }
        const existingUser = yield prisma.user.findUnique({
            where: { email },
        });
        if (existingUser) {
            return res.status(400).json({ error: 'Usuário já existe.' });
        }
        const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
        const user = yield prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: role || 'member',
                pastorType,
            },
        });
        const { password: _ } = user, userWithoutPassword = __rest(user, ["password"]);
        res.status(201).json(userWithoutPassword);
    }
    catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Falha ao criar usuário.' });
    }
});
exports.createUser = createUser;
// List users with filtering (hides 'dev')
const listUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield prisma.user.findMany({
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
    }
    catch (error) {
        console.error('Error listing users:', error);
        res.status(500).json({ error: 'Falha ao listar usuários.' });
    }
});
exports.listUsers = listUsers;
// Update User Role
const updateUserRole = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const { role, pastorType } = req.body;
        // Prevent updating to 'dev' via API
        if (role === 'dev') {
            return res.status(403).json({ error: 'Operação não permitida.' });
        }
        const user = yield prisma.user.update({
            where: { id },
            data: { role, pastorType }
        });
        res.json(user);
    }
    catch (error) {
        console.error('Error updating role:', error);
        res.status(500).json({ error: 'Falha ao atualizar função.' });
    }
});
exports.updateUserRole = updateUserRole;
// Update Activity (Online Status)
const updateActivity = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Assuming auth middleware adds user to req (req.user or similar)
        // For now, we might need ID passed or extract from token. 
        // Let's assume ID is passed in body for simplicity if middleware isn't fully robust yet, 
        // OR better, assuming this is called by an authenticated user, we use their ID.
        // But since we don't have full middleware context here, let's allow ID in body for this implementation phase.
        const { id } = req.body;
        if (!id)
            return res.status(400).json({ error: 'User ID required' });
        yield prisma.user.update({
            where: { id },
            data: { lastActiveAt: new Date() }
        });
        res.status(200).send('Activity updated');
    }
    catch (error) {
        // Silent fail for stats
        if (error.code === 'P2025') {
            // Record not found, ignore
            return res.status(200).send('User not found, ignored');
        }
        console.error('Error updating activity', error);
        res.status(500).send('Error');
    }
});
exports.updateActivity = updateActivity;
