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
exports.mediaAuthGuard = exports.deleteMedia = exports.getMedia = exports.listMedia = exports.addByUrl = exports.uploadMedia = exports.uploadMiddleware = void 0;
const client_1 = require("@prisma/client");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const crypto_1 = __importDefault(require("crypto"));
const http_1 = __importDefault(require("http"));
const https_1 = __importDefault(require("https"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const redis_1 = require("../utils/redis");
const metrics_1 = require("../utils/metrics");
const prisma = new client_1.PrismaClient();
const ensureDir = (p) => {
    if (!fs_1.default.existsSync(p))
        fs_1.default.mkdirSync(p, { recursive: true });
};
const UPLOAD_ROOT = path_1.default.join(process.cwd(), 'uploads');
ensureDir(UPLOAD_ROOT);
ensureDir(path_1.default.join(UPLOAD_ROOT, 'images'));
ensureDir(path_1.default.join(UPLOAD_ROOT, 'videos'));
ensureDir(path_1.default.join(UPLOAD_ROOT, 'audios'));
const allowed = {
    image: ['image/png', 'image/jpeg', 'image/webp'],
    video: ['video/mp4', 'video/webm', 'video/ogg'],
    audio: ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg']
};
const dirByType = (type) => (type === 'video' ? 'videos' : type === 'audio' ? 'audios' : 'images');
const buildPath = (type, filename) => `/uploads/${dirByType(type)}/${filename}`;
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        const type = String(req.body.type || '').toLowerCase();
        const dir = dirByType(type);
        cb(null, path_1.default.join(UPLOAD_ROOT, dir));
    },
    filename: (req, file, cb) => {
        const ext = path_1.default.extname(file.originalname || '').toLowerCase() || '';
        const name = crypto_1.default.randomBytes(16).toString('hex') + ext;
        cb(null, name);
    }
});
exports.uploadMiddleware = (0, multer_1.default)({
    storage,
    limits: { fileSize: 50 * 1024 * 1024 }
}).single('file');
const getBaseUrl = (req) => {
    const envBase = process.env.PUBLIC_UPLOAD_BASE_URL ||
        process.env.SERVICE_URL_BACKEND ||
        process.env.PUBLIC_BASE_URL ||
        '';
    if (envBase)
        return envBase.replace(/\/+$/, '');
    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.get('host') || 'localhost:3001';
    return `${proto}://${host}`;
};
const authGuard = (roles) => {
    return (req, res, next) => {
        try {
            const auth = req.headers.authorization || '';
            const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
            if (!token)
                return res.status(401).json({ error: 'Unauthorized' });
            const secret = process.env.JWT_SECRET || 'dev-secret';
            const payload = jsonwebtoken_1.default.verify(token, secret);
            if (!payload || !payload.role)
                return res.status(403).json({ error: 'Forbidden' });
            if (!roles.includes(payload.role))
                return res.status(403).json({ error: 'Forbidden' });
            req.user = payload;
            next();
        }
        catch (_a) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
    };
};
const uploadMedia = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const u = req.user;
        const ok = yield (0, redis_1.checkRateLimit)(`upload:${(u === null || u === void 0 ? void 0 : u.id) || 'anon'}`, 10, 60);
        if (!ok) {
            (0, metrics_1.inc)('rate_limit_blocked');
            return res.status(429).json({ error: 'Rate limit exceeded' });
        }
        const type = String(req.body.type || '').toLowerCase();
        if (!['image', 'video', 'audio'].includes(type))
            return res.status(400).json({ error: 'Invalid type' });
        const file = req.file;
        if (!file)
            return res.status(400).json({ error: 'File missing' });
        if (!allowed[type].includes(file.mimetype))
            return res.status(400).json({ error: 'Invalid mime' });
        const filePath = file.path;
        const hash = crypto_1.default.createHash('sha256').update(fs_1.default.readFileSync(filePath)).digest('hex');
        const url = `${getBaseUrl(req)}${buildPath(type, file.filename)}`;
        const db = prisma;
        const created = yield db.mediaAsset.create({
            data: {
                type,
                source: 'upload',
                originalName: file.originalname || file.filename,
                filename: file.filename,
                ext: path_1.default.extname(file.filename).toLowerCase(),
                mime: file.mimetype,
                size: file.size,
                hash,
                url,
                createdBy: ((_a = req.user) === null || _a === void 0 ? void 0 : _a.id) || null
            }
        });
        yield (0, redis_1.cacheDelByPattern)(`media:${type}:*`);
        (0, metrics_1.inc)('media_upload_count');
        res.json(Object.assign(Object.assign({}, created), { path: buildPath(type, file.filename), url }));
    }
    catch (e) {
        res.status(500).json({ error: (e === null || e === void 0 ? void 0 : e.message) || 'Upload failed' });
    }
});
exports.uploadMedia = uploadMedia;
const downloadToFile = (sourceUrl, destPath) => new Promise((resolve, reject) => {
    try {
        const client = sourceUrl.startsWith('https') ? https_1.default : http_1.default;
        const req = client.get(sourceUrl, (resp) => {
            if (resp.statusCode && resp.statusCode >= 400) {
                reject(new Error(`HTTP ${resp.statusCode}`));
                return;
            }
            const stream = fs_1.default.createWriteStream(destPath);
            resp.pipe(stream);
            stream.on('finish', () => stream.close(() => resolve()));
            stream.on('error', reject);
        });
        req.on('error', reject);
    }
    catch (e) {
        reject(e);
    }
});
const addByUrl = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const u = req.user;
        const ok = yield (0, redis_1.checkRateLimit)(`addurl:${(u === null || u === void 0 ? void 0 : u.id) || 'anon'}`, 10, 60);
        if (!ok) {
            (0, metrics_1.inc)('rate_limit_blocked');
            return res.status(429).json({ error: 'Rate limit exceeded' });
        }
        const { type, url: sourceUrl } = req.body;
        const t = String(type || '').toLowerCase();
        if (!['image', 'video', 'audio'].includes(t))
            return res.status(400).json({ error: 'Invalid type' });
        if (!sourceUrl)
            return res.status(400).json({ error: 'Invalid url' });
        const dirName = dirByType(t);
        const filename = crypto_1.default.randomBytes(16).toString('hex');
        const tmpPath = path_1.default.join(UPLOAD_ROOT, dirName, filename);
        yield downloadToFile(sourceUrl, tmpPath);
        const stat = fs_1.default.statSync(tmpPath);
        if (stat.size <= 0) {
            fs_1.default.unlinkSync(tmpPath);
            return res.status(400).json({ error: 'Empty file' });
        }
        const buf = fs_1.default.readFileSync(tmpPath);
        const hash = crypto_1.default.createHash('sha256').update(buf).digest('hex');
        const ext = path_1.default.extname(new URL(sourceUrl).pathname).toLowerCase() || '';
        const finalName = filename + ext;
        const finalPath = path_1.default.join(UPLOAD_ROOT, dirName, finalName);
        fs_1.default.renameSync(tmpPath, finalPath);
        const mime = t === 'image' ? 'image/' + (ext.replace('.', '') || 'png') : t === 'video' ? 'video/' + (ext.replace('.', '') || 'mp4') : 'audio/' + (ext.replace('.', '') || 'mpeg');
        const publicUrl = `${getBaseUrl(req)}${buildPath(t, finalName)}`;
        const db = prisma;
        const created = yield db.mediaAsset.create({
            data: {
                type: t,
                source: 'url',
                originalName: path_1.default.basename(new URL(sourceUrl).pathname),
                filename: finalName,
                ext: ext,
                mime,
                size: stat.size,
                hash,
                url: publicUrl,
                createdBy: ((_a = req.user) === null || _a === void 0 ? void 0 : _a.id) || null
            }
        });
        yield (0, redis_1.cacheDelByPattern)(`media:${t}:*`);
        (0, metrics_1.inc)('media_addurl_count');
        res.json(Object.assign(Object.assign({}, created), { path: buildPath(t, finalName), url: publicUrl }));
    }
    catch (e) {
        res.status(500).json({ error: (e === null || e === void 0 ? void 0 : e.message) || 'Add by URL failed' });
    }
});
exports.addByUrl = addByUrl;
const listMedia = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const type = String(req.query.type || '').toLowerCase();
        const page = Number(req.query.page || 1);
        const pageSize = Math.min(Number(req.query.pageSize || 24), 100);
        const where = type && ['image', 'video', 'audio'].includes(type) ? { type } : {};
        const key = `media:${type || 'all'}:${page}:${pageSize}`;
        const cached = yield (0, redis_1.cacheGet)(key);
        if (cached) {
            (0, metrics_1.inc)('cache_hits');
            return res.json(JSON.parse(cached));
        }
        (0, metrics_1.inc)('cache_misses');
        const db = prisma;
        const total = yield db.mediaAsset.count({ where });
        const items = yield db.mediaAsset.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            skip: (page - 1) * pageSize,
            take: pageSize
        });
        const payload = {
            total,
            page,
            pageSize,
            items: items.map((m) => (Object.assign(Object.assign({}, m), { path: buildPath(m.type, m.filename), url: `${getBaseUrl(req)}${buildPath(m.type, m.filename)}` })))
        };
        yield (0, redis_1.cacheSet)(key, JSON.stringify(payload), 60);
        res.json(payload);
    }
    catch (e) {
        res.status(500).json({ error: (e === null || e === void 0 ? void 0 : e.message) || 'List failed' });
    }
});
exports.listMedia = listMedia;
const getMedia = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = String(req.params.id);
        const db = prisma;
        const asset = yield db.mediaAsset.findUnique({ where: { id } });
        if (!asset)
            return res.status(404).json({ error: 'Not found' });
        res.json(Object.assign(Object.assign({}, asset), { path: buildPath(asset.type, asset.filename), url: `${getBaseUrl(req)}${buildPath(asset.type, asset.filename)}` }));
    }
    catch (e) {
        res.status(500).json({ error: (e === null || e === void 0 ? void 0 : e.message) || 'Get failed' });
    }
});
exports.getMedia = getMedia;
const deleteMedia = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = String(req.params.id);
        const db = prisma;
        const asset = yield db.mediaAsset.findUnique({ where: { id } });
        if (!asset)
            return res.status(404).json({ error: 'Not found' });
        const dirName = asset.type === 'video' ? 'videos' : asset.type === 'audio' ? 'audios' : 'images';
        const filePath = path_1.default.join(UPLOAD_ROOT, dirName, asset.filename);
        if (fs_1.default.existsSync(filePath)) {
            fs_1.default.unlinkSync(filePath);
        }
        yield db.mediaAsset.delete({ where: { id } });
        yield (0, redis_1.cacheDelByPattern)(`media:${asset.type}:*`);
        (0, metrics_1.inc)('media_delete_count');
        res.json({ ok: true });
    }
    catch (e) {
        res.status(500).json({ error: (e === null || e === void 0 ? void 0 : e.message) || 'Delete failed' });
    }
});
exports.deleteMedia = deleteMedia;
exports.mediaAuthGuard = authGuard(['dev', 'admin']);
