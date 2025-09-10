const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const jwtUtil = require('../utils/jwt');

exports.signup= async(req,res)=>{
    try{
        const { email, password, role } = req.body;
        if (!email || !password) return res.status(400).json({ message: 'email and password are required' });

        // check if user exists
        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) return res.status(400).json({ message: 'User already exists' });

        const hashed = await bcrypt.hash(password, 8);
        const user = await prisma.user.create({
            data:{
                email,
                password: hashed,
                role: role || "employee"
            }
        })
        return res.status(201).json({id: user.id, email: user.email, role: user.role})
    }catch (err) {
    console.error('signup error', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

exports.login= async(req,res)=>{
    try{
        const{ email, password} = req.body;
        if (!email || !password) return res.status(400).json({ message: 'email and password are required' });

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

        const token = jwtUtil.sign({ id: user.id, email: user.email, role: user.role });
        return res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
    }catch(err){
        console.error('login error', err);
        return res.status(500).json({ message: 'Internal server error' });
    }
}

exports.changePassword=async(req,res)=>{
    try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({ error: "Both old and new passwords are required" });
    }

    // Find user from token
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) return res.status(404).json({ error: "User not found" });

    // Verify old password
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ error: "Old password is incorrect" });

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update in DB
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword }
    });

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
exports.delete_user=async(req,res)=>{
  try{
    const { email } = req.body;
    const delete_user = await prisma.user.findUnique({ where: {email} })
    if(!delete_user) return res.status(404).json({ message: 'User not found' });
    await prisma.user.delete({ where: { email } });
    return res.json({ message: 'User Deleted' });
  }catch (err) {
    console.error('cant able to delete', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
}