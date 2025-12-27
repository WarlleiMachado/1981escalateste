import { Router } from 'express';
import { updateHeartbeat, getAnonymousCount } from '../controllers/AnonymousController';

const router = Router();

router.post('/heartbeat', updateHeartbeat);
router.get('/count', getAnonymousCount);

export default router;
