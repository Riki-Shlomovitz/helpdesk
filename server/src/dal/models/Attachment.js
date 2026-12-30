const mongoose = require('mongoose');

const attachmentSchema = new mongoose.Schema(
    {
        ticket: { type: mongoose.Schema.Types.ObjectId, ref: 'Ticket', required: true },
        uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        originalName: { type: String, required: true },
        storedName: { type: String, required: true },
        mimeType: { type: String, required: true },
        size: { type: Number, required: true },

    },{timestamps: true}
);

module.exports = mongoose.model('Attachment', attachmentSchema);