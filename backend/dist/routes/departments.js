"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const DepartmentsController_1 = require("../controllers/DepartmentsController");
const router = (0, express_1.Router)();
// Public (or protected)
router.get('/', DepartmentsController_1.listDepartments);
router.post('/', DepartmentsController_1.createDepartment);
router.delete('/:id', DepartmentsController_1.deleteDepartment);
exports.default = router;
