const express = require('express');
const familyReport = require('../models/FamilyReport');
const { protect, adminOnly, memberOnly } = require('../middleware/auth');
const logActivity = require('../utils/logActivity');
const { notifyMember } = require('../utils/notifyMembers');

const router = express.Router();

// Member: submit report
router.post('/', protect, memberOnly, async (req, res) => {
  try {
    const { issueTitle, description } = req.body;

    const report = await familyReportReport.create({
      member: req.member._id,
      issueTitle,
      description,
      status: 'Pending',
      dateSubmitted: new Date(),
    });

    const populated = await familyReportReport.findById(report._id).populate('member', 'name email family');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Member: get own reports
router.get('/my', protect, memberOnly, async (req, res) => {
  try {
    const reports = await CommunityReport.find({ member: req.member._id }).sort({
      dateSubmitted: -1,
    });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: get all reports
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status && status !== 'all' ? { status } : {};
    const reports = await familyReportReport.find(filter)
      .populate('member', 'name email phone family')
      .sort({ dateSubmitted: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: update report status
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const report = await CommunityReport.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    const { status, adminNotes } = req.body;
    if (status) report.status = status;
    if (adminNotes !== undefined) report.adminNotes = adminNotes;

    await report.save();
    await logActivity(req.admin._id, 'Updated family report', `"${report.issueTitle}" → ${report.status}`);

    await notifyMember(
      report.member,
      `Your report "${report.issueTitle}" status has been updated to: ${report.status}`,
      'report',
      report._id
    );

    const populated = await familyReportReport.findById(report._id).populate(
      'member',
      'name email phone family'
    );

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: delete report
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const report = await familyReportReport.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    await logActivity(req.admin._id, 'Deleted family report', `"${report.issueTitle}"`);
    await report.deleteOne();
    res.json({ message: 'Report deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: stats
router.get('/stats/summary', protect, adminOnly, async (req, res) => {
  try {
    const total = await familyReportReport.countDocuments();
    const pending = await familyReportReport.countDocuments({ status: 'Pending' });
    const reviewed = await familyReportReport.countDocuments({ status: 'Reviewed' });
    const resolved = await familyReportReport.countDocuments({ status: 'Resolved' });

    res.json({ total, pending, reviewed, resolved });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
