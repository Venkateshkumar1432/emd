const express = require('express');
const router = express.Router();
const controller = require('../controllers/payroll.controller');
const { authenticate, isAdmin, isOwnerOrAdmin } = require('../middlewares/auth');

router.post('/generate', authenticate, isAdmin, controller.generatePayroll);
router.get('/', authenticate, isOwnerOrAdmin, controller.getPayrolls); // ?employeeId=...
router.get('/:id', authenticate, isOwnerOrAdmin, controller.getPayrollById);
router.get('/payout-all', authenticate, isAdmin, controller.getAllPayrolls);

module.exports = router;
