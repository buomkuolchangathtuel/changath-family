const express = require('express');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Member = require('../models/Member');
const { protect } = require('../middleware/auth');

const router = express.Router();

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

// Member registration
router.post('/member/register', async (req, res) => {
  try {
    const { name, email, phone, family, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const exists = await Member.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(400).json({ message: 'A member with this email already exists' });
    }

    const member = await Member.create({
      name,
      email: email.toLowerCase(),
      phone,
      family: family || 'Changathh',
      password,
    });

    res.status(201).json({
      _id: member._id,
      name: member.name,
      email: member.email,
      phone: member.phone,
      changath: member.family,
      token: generateToken(member._id, 'member'),
      role: 'member',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Member login
router.post('/member/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const member = await Member.findOne({ email: email?.toLowerCase() });
    if (!member || !(await member.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      _id: member._id,
      name: member.name,
      email: member.email,
      phone: member.phone,
      changath: member.family,
      token: generateToken(member._id, 'member'),
      role: 'member',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin login
router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email: email?.toLowerCase() });
    if (!admin || !(await admin.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      phone: admin.phone,
      adminRole: admin.role,
      token: generateToken(admin._id, 'admin'),
      role: 'admin',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get current user profile
router.get('/me', protect, async (req, res) => {
  if (req.user.role === 'admin') {
    return res.json({
      _id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      phone: req.admin.phone,
      adminRole: req.admin.role,
      role: 'admin',
    });
  }

  res.json({
    _id: req.member._id,
    name: req.member.name,
    email: req.member.email,
    phone: req.member.phone,
    changath: req.member.family,
    role: 'member',
  });
});

module.exports = router;
