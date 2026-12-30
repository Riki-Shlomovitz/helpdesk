const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
    {
        ticket: { type: mongoose.Schema.Types.ObjectId, ref: 'Ticket', required: true },
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        type: { type: String, required: true },
        massage: { type: String, required: true },
        isRead: { type: Boolean, default: false}
    }, { timestamps: true }
);

module.exports = mongoose.model('Notification', notificationSchema);