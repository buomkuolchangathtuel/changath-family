const express = require('express');
const Category = require('../models/Category');
const Announcement = require('../models/Announcement');
const { protect, adminOnly } = require('../middleware/auth');
const logActivity = require('../utils/logActivity');

const router = express.Router();

// Public: get categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: create category
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { name, description } = req.body;
    const exists = await Category.findOne({ name: new RegExp(`^${name}$`, 'i') });
    if (exists) {
      return res.status(400).json({ message: 'Category already exists' });
    }

    const category = await Category.create({ name, description });
    await logActivity(req.admin._id, 'Created category', name);
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: update category
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name, description: req.body.description },
      { new: true, runValidators: true }
    );
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    await logActivity(req.admin._id, 'Updated category', category.name);
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: delete category
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const inUse = await Announcement.countDocuments({
      category: new RegExp(`^${category.name}$`, 'i'),
    });
    if (inUse > 0) {
      return res.status(400).json({
        message: `Cannot delete category. ${inUse} announcement(s) use this category.`,
      });
    }

    await logActivity(req.admin._id, 'Deleted category', category.name);
    await category.deleteOne();
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
