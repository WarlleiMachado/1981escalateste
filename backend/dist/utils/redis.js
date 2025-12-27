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
exports.checkRateLimit = exports.subscribe = exports.publish = exports.cacheDelByPattern = exports.cacheDel = exports.cacheSet = exports.cacheGet = exports.getSub = exports.getPub = exports.getRedis = void 0;
const ioredis_1 = __importDefault(require("ioredis"));
let client = null;
let pub = null;
let sub = null;
const enabled = (process.env.REDIS_ENABLED || '').toLowerCase() === 'true';
const url = process.env.REDIS_URL || '';
const getRedis = () => {
    if (!enabled || !url)
        return null;
    if (!client) {
        client = new ioredis_1.default(url);
    }
    return client;
};
exports.getRedis = getRedis;
const getPub = () => {
    const c = (0, exports.getRedis)();
    if (!c)
        return null;
    if (!pub)
        pub = new ioredis_1.default(url);
    return pub;
};
exports.getPub = getPub;
const getSub = () => {
    const c = (0, exports.getRedis)();
    if (!c)
        return null;
    if (!sub)
        sub = new ioredis_1.default(url);
    return sub;
};
exports.getSub = getSub;
const cacheGet = (key) => __awaiter(void 0, void 0, void 0, function* () {
    const c = (0, exports.getRedis)();
    if (!c)
        return null;
    return yield c.get(key);
});
exports.cacheGet = cacheGet;
const cacheSet = (key, value, ttlSeconds) => __awaiter(void 0, void 0, void 0, function* () {
    const c = (0, exports.getRedis)();
    if (!c)
        return;
    yield c.set(key, value, 'EX', ttlSeconds);
});
exports.cacheSet = cacheSet;
const cacheDel = (key) => __awaiter(void 0, void 0, void 0, function* () {
    const c = (0, exports.getRedis)();
    if (!c)
        return;
    yield c.del(key);
});
exports.cacheDel = cacheDel;
const cacheDelByPattern = (pattern) => __awaiter(void 0, void 0, void 0, function* () {
    const c = (0, exports.getRedis)();
    if (!c)
        return;
    let cursor = '0';
    do {
        const res = yield c.scan(cursor, 'MATCH', pattern, 'COUNT', '100');
        cursor = res[0];
        const keys = res[1];
        if (keys && keys.length) {
            yield c.del(...keys);
        }
    } while (cursor !== '0');
});
exports.cacheDelByPattern = cacheDelByPattern;
const publish = (channel, message) => __awaiter(void 0, void 0, void 0, function* () {
    const p = (0, exports.getPub)();
    if (!p)
        return;
    yield p.publish(channel, message);
});
exports.publish = publish;
const subscribe = (channel, handler) => __awaiter(void 0, void 0, void 0, function* () {
    const s = (0, exports.getSub)();
    if (!s)
        return;
    yield s.subscribe(channel);
    s.on('message', (ch, msg) => {
        if (ch === channel)
            handler(msg);
    });
});
exports.subscribe = subscribe;
const checkRateLimit = (key, limit, windowSeconds) => __awaiter(void 0, void 0, void 0, function* () {
    const c = (0, exports.getRedis)();
    if (!c)
        return true;
    const nowKey = `rl:${key}`;
    const count = yield c.incr(nowKey);
    if (count === 1) {
        yield c.expire(nowKey, windowSeconds);
    }
    return count <= limit;
});
exports.checkRateLimit = checkRateLimit;
