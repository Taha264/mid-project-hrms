import express from 'express';
import { verifyUser } from '../middleware/authMiddleware.js';
import {
    addLeave,
    getLeave,
    getLeaves,
    getLeavesByEmployee,
    updateLeave
} from '../controllers/leaveController.js';

const router = express.Router();

router.get('/', verifyUser, getLeaves);
router.post('/add', verifyUser, addLeave);
router.get('/detail/:id', verifyUser, getLeave);
router.get('/:id', verifyUser, getLeavesByEmployee);
router.put('/:id', verifyUser, updateLeave);

export default router;
