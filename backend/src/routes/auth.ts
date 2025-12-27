
import { Router } from 'express';
import { login, register, loginWithGoogle, requestMagicLink, loginWithMagicLink } from '../controllers/AuthController';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/google', loginWithGoogle);
router.post('/magic-request', requestMagicLink);
router.post('/magic-login', loginWithMagicLink);

export default router;
