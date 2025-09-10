const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const axios = require("axios");
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL;
exports.createEmployee = async (req, res) => {
  try {
    const { firstName, lastName, email, department, position, userId } = req.body;
    if (!firstName || !lastName || !email) return res.status(400).json({ message: 'firstName, lastName and email required' });

    // Check unique email
    const exists = await prisma.employee.findUnique({ where: { email } });
    if (exists) return res.status(400).json({ message: 'Employee with this email already exists' });

    // Create user in Auth Service with default password
    await axios.post(`${AUTH_SERVICE_URL}/auth/signup`, {
      email,
      password: "welcome123",   // 👈 default password
      role: "employee"
    });

    const emp = await prisma.employee.create({
      data: { firstName, lastName, email, department, position, userId : userId ? parseInt(userId, 10) : null }
    });
    return res.status(201).json(emp);
  } catch (err) {
    console.error('createEmployee', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getAllEmployees = async (req, res) => {
  try {
    const list = await prisma.employee.findMany({ orderBy: { id: 'asc' } });
    return res.json(list);
  } catch (err) {
    console.error('getAllEmployees', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getEmployeeById = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const emp = await prisma.employee.findUnique({ where: { id } });
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    return res.json(emp);
  } catch (err) {
    console.error('getEmployeeById', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { firstName, lastName, email, department, position } = req.body;
    const emp = await prisma.employee.update({
      where: { id },
      data: { firstName, lastName, email, department, position }
    });
    return res.json(emp);
  } catch (err) {
    console.error('updateEmployee', err);
    // if record not found, Prisma throws an error; send 404 for simplicity
    if (err.code === 'P2025') return res.status(404).json({ message: 'Employee not found' });
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const user_detail = await prisma.employee.findUnique({ where: { id } });
    if (!user_detail) return res.status(404).json({ message: 'Employee not found' });

    const adminToken = req.headers.authorization;
    // Delete user from auth-service
    await axios.delete(`${AUTH_SERVICE_URL}/auth/delete`, {
      data: { email: user_detail.email },
      headers: {
        Authorization: adminToken
      }
    });

    // Delete employee from local table
    await prisma.employee.delete({ where: { id: user_detail.id } });
    return res.json({ message: 'Deleted' });
  } catch (err) {
    console.error('deleteEmployee', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
