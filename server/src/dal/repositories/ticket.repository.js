const Ticket = require('../models/Ticket');

const create = (data) => {
  return Ticket.create(data);
};

const findAll = (filter) => {
  return Ticket.find(filter)
    .sort({ createdAt: -1 })
    .populate('employee', 'name email')
    .populate('technician', 'name email');
};

module.exports = { create, findAll };