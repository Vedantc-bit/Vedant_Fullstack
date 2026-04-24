import { Router } from 'express';
import { processHierarchies } from '../controllers/hierarchy.controller.js';

const router = Router();

router.post('/bfhl', processHierarchies);

// Health check endpoint just in case
router.get('/bfhl', (req, res) => res.status(200).json({ operation_code: 1 }));

export default router;
