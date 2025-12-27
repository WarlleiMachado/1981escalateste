import { Router } from 'express';
import { addByUrl, deleteMedia, getMedia, listMedia, mediaAuthGuard, uploadMedia, uploadMiddleware } from '../controllers/MediaController';

const router = Router();

router.get('/', listMedia);
router.get('/:id', getMedia);
router.post('/upload', mediaAuthGuard, uploadMiddleware, uploadMedia);
router.post('/add-url', mediaAuthGuard, addByUrl);
router.delete('/:id', mediaAuthGuard, deleteMedia);

export default router;
