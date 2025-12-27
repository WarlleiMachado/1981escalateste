"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrometheus = exports.getSnapshot = exports.inc = void 0;
const counters = {
    cache_hits: 0,
    cache_misses: 0,
    rate_limit_blocked: 0,
    media_upload_count: 0,
    media_addurl_count: 0,
    media_delete_count: 0,
    maintenance_update_count: 0,
    sse_broadcast_count: 0,
};
const inc = (key, n = 1) => {
    counters[key] = (counters[key] || 0) + n;
};
exports.inc = inc;
const getSnapshot = () => {
    return {
        counters: Object.assign({}, counters),
        uptime: process.uptime(),
        timestamp: Date.now(),
        memory: process.memoryUsage(),
    };
};
exports.getSnapshot = getSnapshot;
const getPrometheus = () => {
    const snap = (0, exports.getSnapshot)();
    const lines = [];
    const add = (l) => lines.push(l);
    add('# TYPE app_cache_hits_total counter');
    add(`app_cache_hits_total ${snap.counters.cache_hits}`);
    add('# TYPE app_cache_misses_total counter');
    add(`app_cache_misses_total ${snap.counters.cache_misses}`);
    add('# TYPE app_rate_limit_blocked_total counter');
    add(`app_rate_limit_blocked_total ${snap.counters.rate_limit_blocked}`);
    add('# TYPE app_media_upload_total counter');
    add(`app_media_upload_total ${snap.counters.media_upload_count}`);
    add('# TYPE app_media_addurl_total counter');
    add(`app_media_addurl_total ${snap.counters.media_addurl_count}`);
    add('# TYPE app_media_delete_total counter');
    add(`app_media_delete_total ${snap.counters.media_delete_count}`);
    add('# TYPE app_maintenance_update_total counter');
    add(`app_maintenance_update_total ${snap.counters.maintenance_update_count}`);
    add('# TYPE app_sse_broadcast_total counter');
    add(`app_sse_broadcast_total ${snap.counters.sse_broadcast_count}`);
    add('# TYPE app_uptime_seconds gauge');
    add(`app_uptime_seconds ${snap.uptime}`);
    add('# TYPE process_resident_memory_bytes gauge');
    add(`process_resident_memory_bytes ${snap.memory.rss}`);
    add('# TYPE process_heap_used_bytes gauge');
    add(`process_heap_used_bytes ${snap.memory.heapUsed}`);
    return lines.join('\n') + '\n';
};
exports.getPrometheus = getPrometheus;
