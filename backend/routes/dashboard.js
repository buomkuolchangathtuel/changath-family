const express = require('express');
const Announcement = require('../models/Announcement');
const Member = require('../models/Member');
const CommunityReport = require('../models/CommunityReport');
const Category = require('../models/Category');
const ActivityLog = require('../models/ActivityLog');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/stats', protect, adminOnly, async (req, res) => {
  try {
    const [members, announcements, reports, categories, recentLogs] = await Promise.all([
      Member.countDocuments(),
      Announcement.countDocuments(),
      CommunityReport.countDocuments(),
      Category.countDocuments(),
      ActivityLog.find().populate('admin', 'name').sort({ timestamp: -1 }).limit(5),
    ]);

    const reportStats = await CommunityReport.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const categoryStats = await Announcement.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    const pendingReports = await CommunityReport.countDocuments({ status: 'Pending' });

    res.json({
      members,
      announcements,
      reports,
      categories,
      pendingReports,
      reportStats,
      categoryStats,
      recentLogs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
