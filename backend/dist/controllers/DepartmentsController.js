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
exports.deleteDepartment = exports.listDepartments = exports.createDepartment = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const createDepartment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, description, leaderName, ministryId } = req.body;
        if (!ministryId) {
            return res.status(400).json({ error: 'Ministry ID is required' });
        }
        const department = yield prisma.department.create({
            data: { name, description, leaderName, ministryId },
        });
        res.status(201).json(department);
    }
    catch (error) {
        console.error('Error creating department:', error);
        res.status(500).json({ error: 'Failed to create department' });
    }
});
exports.createDepartment = createDepartment;
const listDepartments = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const departments = yield prisma.department.findMany({
            include: { ministry: true },
            orderBy: { name: 'asc' }
        });
        res.json(departments);
    }
    catch (error) {
        console.error('Error listing departments:', error);
        res.status(500).json({ error: 'Failed to list departments' });
    }
});
exports.listDepartments = listDepartments;
const deleteDepartment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        yield prisma.department.delete({ where: { id } });
        res.status(204).send();
    }
    catch (error) {
        console.error('Error deleting department:', error);
        res.status(500).json({ error: 'Failed to delete department' });
    }
});
exports.deleteDepartment = deleteDepartment;
