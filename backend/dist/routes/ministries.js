"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const MinistriesController_1 = require("../controllers/MinistriesController");
const router = (0, express_1.Router)();
router.get('/', MinistriesController_1.listMinistries);
router.post('/', MinistriesController_1.createMinistry);
exports.default = router;
