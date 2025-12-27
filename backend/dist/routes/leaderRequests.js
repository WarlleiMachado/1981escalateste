"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const LeaderRequestsController_1 = require("../controllers/LeaderRequestsController");
const router = (0, express_1.Router)();
// Public
router.post('/', LeaderRequestsController_1.createRequest);
// Protected (Add middleware later if needed, for now assumed Admin or open for dev)
router.get('/', LeaderRequestsController_1.listRequests);
router.patch('/:id/status', LeaderRequestsController_1.updateRequestStatus);
exports.default = router;
