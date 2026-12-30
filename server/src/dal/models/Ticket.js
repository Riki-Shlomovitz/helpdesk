const mongoose = require('mongoose');
const TICKET_STATUS = require('../../shared/constants/ticketStatus')
const TICKET_PRIORITY = require('../../shared/constants/ticketPriority')

const ticketSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true, minlength: 3, maxlength: 100 },
        description: { type: String, required: true, trim: true, minlength: 5, maxlength: 2000 },
        category: { type: String, required: true, trim: true },
        priority: { type: String, enum: Object.values(TICKET_PRIORITY), default: TICKET_PRIORITY.MEDIUM },
        status: { type: String, enum: Object.values(TICKET_STATUS), default: TICKET_STATUS.OPEN },
        employee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        technician: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    }, { timestamps: true }
);

module.exports = mongoose.model('Ticket', ticketSchema);