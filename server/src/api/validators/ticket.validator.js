const joi = require('joi');
const TICKET_PRIORITY = require('../../shared/constants/ticketPriority')

const createTicketSchema = joi.object({
    title: joi.string().trim().min(3).max(100).required(),
    description: joi.string().trim().min(5).max(2000).required(),
    category: joi.string().trim().required(),
    priority: joi.valid(...Object.values(TICKET_PRIORITY)),
});

module.exports = { createTicketSchema };