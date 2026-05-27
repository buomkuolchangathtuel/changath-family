const Notification = require('../models/Notification');
const Member = require('../models/Member');

const notifyAllMembers = async (message, type = 'announcement', relatedId = null) => {
  const members = await Member.find().select('_id');
  const notifications = members.map((member) => ({
    member: member._id,
    message,
    type,
    relatedId,
    dateSent: new Date(),
  }));

  if (notifications.length > 0) {
    await Notification.insertMany(notifications);
  }
};

const notifyMember = async (memberId, message, type = 'general', relatedId = null) => {
  await Notification.create({
    member: memberId,
    message,
    type,
    relatedId,
    dateSent: new Date(),
  });
};

module.exports = { notifyAllMembers, notifyMember };
