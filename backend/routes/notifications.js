const express = require('express');
const Notification = require('../models/Notification');
const { protect, memberOnly } = require('../middleware/auth');

const router = express.Router();

// Member: get notifications
router.get('/', protect, memberOnly, async (req, res) => {
  try {
    const notifications = await Notification.find({ member: req.member._id }).sort({
      dateSent: -1,
    });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Member: mark as read
router.put('/:id/read', protect, memberOnly, async (req, res) => {
  try {
    const notification = await Notification.findOne({
      _id: req.params.id,
      member: req.member._id,
    });

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    notification.isRead = true;
    await notification.save();
    res.json(notification);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Member: mark all as read
router.put('/read-all', protect, memberOnly, async (req, res) => {
  try {
    await Notification.updateMany({ member: req.member._id, isRead: false }, { isRead: true });
    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Member: unread count
router.get('/unread-count', protect, memberOnly, async (req, res) => {
  try {
    const count = await Notification.countDocuments({
      member: req.member._id,
      isRead: false,
    });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
