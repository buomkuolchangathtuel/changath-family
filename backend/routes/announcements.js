const express = require('express');
const Announcement = require('../models/Announcement');
const { protect, adminOnly } = require('../middleware/auth');
const logActivity = require('../utils/logActivity');
const { notifyAllMembers } = require('../utils/notifyMembers');

const router = express.Router();

// Public/member: get all announcements with filters
router.get('/', async (req, res) => {
  try {
    const { category, search, sort = 'newest' } = req.query;
    const filter = { isPublished: true };

    if (category && category !== 'all') {
      filter.category = new RegExp(category, 'i');
    }

    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { content: new RegExp(search, 'i') },
      ];
    }

    let query = Announcement.find(filter).populate('postedByAdmin', 'name email');

    if (sort === 'oldest') {
      query = query.sort({ datePosted: 1 });
    } else {
      query = query.sort({ datePosted: -1 });
    }

    const announcements = await query;
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: get all including unpublished (must be before /:id)
router.get('/admin/all', protect, adminOnly, async (req, res) => {
  try {
    const announcements = await Announcement.find()
      .populate('postedByAdmin', 'name email')
      .sort({ datePosted: -1 });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single announcement
router.get('/:id', async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id).populate(
      'postedByAdmin',
      'name email'
    );
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }
    res.json(announcement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: create announcement
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { title, content, category, isPublished = true } = req.body;

    const announcement = await Announcement.create({
      title,
      content,
      category,
      postedByAdmin: req.admin._id,
      isPublished,
      datePosted: new Date(),
    });

    await logActivity(req.admin._id, 'Created announcement', `"${title}" in ${category}`);

    if (isPublished) {
      await notifyAllMembers(
        `New ${category} announcement: ${title}`,
        'announcement',
        announcement._id
      );
    }

    const populated = await Announcement.findById(announcement._id).populate(
      'postedByAdmin',
      'name email'
    );

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: update announcement
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    const { title, content, category, isPublished } = req.body;
    if (title) announcement.title = title;
    if (content) announcement.content = content;
    if (category) announcement.category = category;
    if (typeof isPublished === 'boolean') announcement.isPublished = isPublished;

    await announcement.save();
    await logActivity(req.admin._id, 'Updated announcement', `"${announcement.title}"`);

    const populated = await Announcement.findById(announcement._id).populate(
      'postedByAdmin',
      'name email'
    );

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: delete announcement
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    await logActivity(req.admin._id, 'Deleted announcement', `"${announcement.title}"`);
    await announcement.deleteOne();
    res.json({ message: 'Announcement removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
