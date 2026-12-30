const mongoose = require('mongoose');

const massageSchema = new mongoose.Schema(
    {
        ticket: { type: mongoose.Schema.Types.ObjectId, ref: 'Ticket', required: true },
        sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        text: { type: String, required: true, maxlength: 1000 },
    },{timestamps: true}
);

module.exports = mongoose.model('Massage', massageSchema);