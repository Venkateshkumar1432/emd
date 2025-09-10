const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/employeeController');
const { authenticate, isAdmin, isSelfOrAdmin } = require('../middlewares/auth');

// public: (none) - all routes protected

// create employee (admin)
router.post('/', authenticate, isAdmin, ctrl.createEmployee);

// get all employees (admin only)
router.get('/', authenticate, isAdmin, ctrl.getAllEmployees);

// get single employee (admin or self)
router.get('/:id', authenticate, isSelfOrAdmin, ctrl.getEmployeeById);

// update employee (admin only)
router.put('/:id', authenticate, isAdmin, ctrl.updateEmployee);

// delete employee (admin only)
router.delete('/:id', authenticate, isAdmin, ctrl.deleteEmployee);

module.exports = router;
