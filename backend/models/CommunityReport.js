const mongoose = require('mongoose');

const communityReportSchema = new mongoose.Schema(
  {
    member: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
    issueTitle: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    status: {
      type: String,
      required: true,
      enum: ['Pending', 'Reviewed', 'Resolved'],
      default: 'Pending',
    },
    dateSubmitted: { type: Date, default: Date.now },
    adminNotes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CommunityReport', communityReportSchema);
