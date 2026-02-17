import express from 'express';
import { verifyUser, verifyRole } from '../middleware/authMiddleware.js';
import {
    addEmployee,
    getEmployees,
    getEmployee,
    updateEmployee,
    deleteEmployee,
    fetchEmployeesByDepId
} from '../controllers/employeeController.js';

const router = express.Router();

router.get('/', verifyUser, verifyRole(['admin', 'hr']), getEmployees);
router.post('/add', verifyUser, verifyRole(['admin', 'hr']), addEmployee);
router.get('/:id', verifyUser, verifyRole(['admin', 'hr']), getEmployee);
router.put('/:id', verifyUser, verifyRole(['admin', 'hr']), updateEmployee);
router.delete('/:id', verifyUser, verifyRole(['admin', 'hr']), deleteEmployee);
router.get('/department/:id', verifyUser, fetchEmployeesByDepId);

export default router;
