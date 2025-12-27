import { Router } from 'express';
import { getMaintenanceSettings, updateMaintenanceSettings, registerMaintenanceSse } from '../controllers/SettingsController';
import { supabaseAuth } from '../middlewares/supabaseAuth';

const router = Router();

// /api/settings/maintenance
router.get('/maintenance', getMaintenanceSettings);
router.post('/maintenance', supabaseAuth, updateMaintenanceSettings);
// Also support PUT
router.put('/maintenance', supabaseAuth, updateMaintenanceSettings);

// Server-Sent Events stream for maintenance updates
router.get('/maintenance/stream', async (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    req.on('close', () => {
        try { res.end(); } catch { }
    });

    await registerMaintenanceSse(res);
});

export default router;
