import { Router } from 'express';
import { listMinistries, createMinistry } from '../controllers/MinistriesController';
import { supabaseAuth } from '../middlewares/supabaseAuth';

const router = Router();

router.get('/', listMinistries);
router.post('/', supabaseAuth, createMinistry);

export default router;
