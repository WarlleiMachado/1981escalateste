"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AnonymousController_1 = require("../controllers/AnonymousController");
const router = (0, express_1.Router)();
router.post('/heartbeat', AnonymousController_1.updateHeartbeat);
router.get('/count', AnonymousController_1.getAnonymousCount);
exports.default = router;
