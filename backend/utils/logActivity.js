const ActivityLog = require('../models/ActivityLog');

const logActivity = async (adminId, action, details = '') => {
  try {
    await ActivityLog.create({
      admin: adminId,
      action,
      details,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('Activity log error:', error.message);
  }
};

module.exports = logActivity;
