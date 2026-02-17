import express from 'express';
import { verifyUser, verifyRole } from '../middleware/authMiddleware.js';
import { createHR, getHRs, getHR, updateHR, deleteHR } from '../controllers/hrController.js';

const router = express.Router();

router.post('/create', verifyUser, verifyRole(['admin']), createHR);
router.get('/', verifyUser, verifyRole(['admin']), getHRs);
router.get('/:id', verifyUser, verifyRole(['admin']), getHR);
router.put('/:id', verifyUser, verifyRole(['admin']), updateHR);
router.delete('/:id', verifyUser, verifyRole(['admin']), deleteHR);

export default router;
