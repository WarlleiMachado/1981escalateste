import { Router } from 'express';
import { createDepartment, listDepartments, deleteDepartment } from '../controllers/DepartmentsController';

const router = Router();

// Public (or protected)
router.get('/', listDepartments);
router.post('/', createDepartment);
router.delete('/:id', deleteDepartment);

export default router;
