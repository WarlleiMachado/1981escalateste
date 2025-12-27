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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const settings_1 = __importDefault(require("./routes/settings"));
const auth_1 = __importDefault(require("./routes/auth"));
const media_1 = __importDefault(require("./routes/media"));
const leaderRequests_1 = __importDefault(require("./routes/leaderRequests"));
const ministries_1 = __importDefault(require("./routes/ministries"));
const departments_1 = __importDefault(require("./routes/departments"));
const users_1 = __importDefault(require("./routes/users"));
const anonymous_1 = __importDefault(require("./routes/anonymous"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const redis_1 = require("./utils/redis");
const SettingsController_1 = require("./controllers/SettingsController");
const metrics_1 = require("./utils/metrics");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3001;
app.use((0, cors_1.default)());
app.use(express_1.default.json({ limit: '50mb' }));
app.use(express_1.default.urlencoded({ limit: '50mb', extended: true }));
// Routes
app.use('/api/settings', settings_1.default);
app.use('/api/auth', auth_1.default);
app.use('/api/media', media_1.default);
app.use('/api/leader-requests', leaderRequests_1.default);
app.use('/api/ministries', ministries_1.default);
app.use('/api/departments', departments_1.default);
app.use('/api/users', users_1.default);
app.use('/api/anonymous', anonymous_1.default);
const uploadsDir = process.env.UPLOAD_ROOT_DIR
    ? path_1.default.resolve(process.env.UPLOAD_ROOT_DIR)
    : path_1.default.join(process.cwd(), 'uploads');
if (!fs_1.default.existsSync(uploadsDir))
    fs_1.default.mkdirSync(uploadsDir, { recursive: true });
for (const sub of ['images', 'videos', 'audios']) {
    const p = path_1.default.join(uploadsDir, sub);
    if (!fs_1.default.existsSync(p))
        fs_1.default.mkdirSync(p, { recursive: true });
}
app.use('/uploads', express_1.default.static(uploadsDir, { dotfiles: 'ignore', maxAge: '7d' }));
app.get('/', (req, res) => {
    res.send('Organize Backend is running!');
});
app.get('/health', (req, res) => {
    res.status(200).json({
        ok: true,
        service: 'organize-backend',
        uptime: process.uptime(),
        timestamp: Date.now()
    });
});
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
app.get('/ready', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield prisma.$queryRaw `SELECT 1`;
        res.status(200).json({ ok: true });
    }
    catch (e) {
        res.status(503).json({ ok: false, error: e instanceof Error ? e.message : 'db not ready' });
    }
}));
app.get('/metrics', (req, res) => {
    res.status(200).json((0, metrics_1.getSnapshot)());
});
app.get('/metrics-prom', (req, res) => {
    res.setHeader('Content-Type', 'text/plain; version=0.0.4; charset=utf-8');
    res.status(200).send((0, metrics_1.getPrometheus)());
});
const bootstrapService_1 = require("./services/bootstrapService");
// ...
app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
    (0, bootstrapService_1.bootstrapSystem)();
    (0, redis_1.subscribe)('maintenance:updated', () => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const val = yield (0, SettingsController_1.getCurrentMaintenanceSettings)();
            (0, SettingsController_1.broadcastMaintenance)(val);
        }
        catch (_a) { }
    }));
});
