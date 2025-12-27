import { Router } from 'express';
import { listUsers, updateUserRole, updateActivity, createUser } from '../controllers/UsersController';
import { supabaseAuth } from '../middlewares/supabaseAuth';

const router = Router();

// Protected Routes
router.use(supabaseAuth);

router.get('/', listUsers);
router.post('/', createUser);
router.patch('/:id/role', updateUserRole);
router.post('/activity', updateActivity);

export default router;
