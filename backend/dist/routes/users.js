"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const UsersController_1 = require("../controllers/UsersController");
const router = (0, express_1.Router)();
// Protected Routes (Add auth middleware as needed)
router.get('/', UsersController_1.listUsers);
router.post('/', UsersController_1.createUser);
router.patch('/:id/role', UsersController_1.updateUserRole);
router.post('/activity', UsersController_1.updateActivity);
exports.default = router;
