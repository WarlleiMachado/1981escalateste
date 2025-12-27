import { Router } from 'express';
import { createRequest, listRequests, updateRequestStatus } from '../controllers/LeaderRequestsController';
import { supabaseAuth } from '../middlewares/supabaseAuth';

const router = Router();

// Public
router.post('/', createRequest);

// Protected
router.get('/', supabaseAuth, listRequests);
router.patch('/:id/status', supabaseAuth, updateRequestStatus);

export default router;
