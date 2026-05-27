const express = require('express');
const Member = require('../models/Member');
const { protect, adminOnly } = require('../middleware/auth');
const logActivity = require('../utils/logActivity');

const router = express.Router();

// Admin: get all members
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const members = await Member.find().select('-password').sort({ createdAt: -1 });
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: get member count
router.get('/count', protect, adminOnly, async (req, res) => {
  try {
    const count = await Member.countDocuments();
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: delete member
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }

    await logActivity(req.admin._id, 'Removed community member', member.name);
    await member.deleteOne();
    res.json({ message: 'Member removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
