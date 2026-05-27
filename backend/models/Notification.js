const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    member: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false },
    dateSent: { type: Date, default: Date.now },
    type: { type: String, enum: ['announcement', 'report', 'general'], default: 'general' },
    relatedId: { type: mongoose.Schema.Types.ObjectId },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', notificationSchema);
