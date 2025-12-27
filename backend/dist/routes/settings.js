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
const express_1 = require("express");
const SettingsController_1 = require("../controllers/SettingsController");
const router = (0, express_1.Router)();
// /api/settings/maintenance
router.get('/maintenance', SettingsController_1.getMaintenanceSettings);
router.post('/maintenance', SettingsController_1.updateMaintenanceSettings);
// Also support PUT
router.put('/maintenance', SettingsController_1.updateMaintenanceSettings);
// Server-Sent Events stream for maintenance updates
router.get('/maintenance/stream', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    (_a = res.flushHeaders) === null || _a === void 0 ? void 0 : _a.call(res);
    req.on('close', () => {
        try {
            res.end();
        }
        catch (_a) { }
    });
    yield (0, SettingsController_1.registerMaintenanceSse)(res);
}));
exports.default = router;
