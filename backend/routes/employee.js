import express from 'express';
import verifyUser from '../middleware/authMiddleware.js';
import {
    addEmployee,
    getEmployees,
    getEmployee,
    updateEmployee,
    deleteEmployee,
    fetchEmployeesByDepId
} from '../controllers/employeeController.js';

const router = express.Router();

router.get('/', verifyUser, getEmployees);
router.post('/add', verifyUser, addEmployee);
router.get('/:id', verifyUser, getEmployee);
router.put('/:id', verifyUser, updateEmployee);
router.delete('/:id', verifyUser, deleteEmployee);
router.get('/department/:id', verifyUser, fetchEmployeesByDepId);

export default router;
