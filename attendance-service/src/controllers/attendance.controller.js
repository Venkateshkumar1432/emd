const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function checkIn(req, res) {
  try {
    const attendance = await prisma.attendance.create({
      data: { employeeId: req.user.id }
    });
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function checkOut(req, res) {
  try {
    const attendance = await prisma.attendance.findFirst({
      where: { employeeId: req.user.id, checkOut: null }
    });

    if (!attendance) return res.status(400).json({ error: "No active check-in" });

    const updated = await prisma.attendance.update({
      where: { id: attendance.id },
      data: { checkOut: new Date() }
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function myAttendance(req, res) {
  try {
    const logs = await prisma.attendance.findMany({
      where: { employeeId: req.user.id }
    });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function allAttendance(req, res) {
  try {
    const logs = await prisma.attendance.findMany();
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { checkIn, checkOut, myAttendance, allAttendance };
