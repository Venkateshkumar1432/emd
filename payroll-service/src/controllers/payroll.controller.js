const { fetchEmployee } = require('../utils/httpClient');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
// module.exports = prisma;
// helper to format current month YYYY-MM
function currentMonthString(date = new Date()) {
  const y = date.getFullYear();
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  return `${y}-${m}`;
}

exports.generatePayroll = async (req, res) => {
  try {
    // admin-only route (route will be protected by middleware)
    const { employeeId, basic = 0, allowances = 0, deductions = 0, month } = req.body;
    if (!employeeId) return res.status(400).json({ message: 'employeeId required' });

    const payrollMonth = month || currentMonthString();
    const netPay = Number(basic) + Number(allowances) - Number(deductions);

    // try to fetch employee name from employee-service (best-effort: if fails, still create)
    let employeeName = null;
    try {
      const emp = await fetchEmployee(employeeId);
      // employee-service returns employee object
      employeeName = `${emp.firstName || ''} ${emp.lastName || ''}`.trim() || emp.email || null;
    } catch (err) {
      console.warn('Could not fetch employee info for payroll generation', err.message || err);
    }
    const created = await prisma.payroll.create({
      data: {
        employeeId: Number(employeeId),
        employeeName,
        month: payrollMonth,
        basic: Number(basic),
        allowances: Number(allowances),
        deductions: Number(deductions),
        netPay: Number(netPay)
      }
    });
    return res.status(201).json(created);
  } catch (err) {
    console.error('generatePayroll err', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getPayrolls = async (req, res) => {
  try {
    // Query: ?employeeId=...
    const employeeId = req.query.employeeId ? parseInt(req.query.employeeId, 10) : null;
    const where = {};
    if (employeeId) where.employeeId = employeeId;

    const list = await prisma.payroll.findMany({
      where,
      orderBy: { createdAt: 'desc' }
    });
    return res.json(list);
  } catch (err) {
    console.error('getPayrolls err', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getPayrollById = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const record = await prisma.payroll.findUnique({ where: { id } });
    if (!record) return res.status(404).json({ message: 'Payroll not found' });
    return res.json(record);
  } catch (err) {
    console.error('getPayrollById err', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getAllPayrolls = async (req, res) => {
  try {
    const list = await prisma.payroll.findMany({ orderBy: { createdAt: 'desc' } });
    return res.json(list);
  } catch (err) {
    console.error('getAllPayrolls err', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
