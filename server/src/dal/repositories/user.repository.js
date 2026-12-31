const User = require('../models/User');

const findByEmail = (email) => {
  return User.findOne({ email }).select('+password');
};

const findById = (id) => {
  return User.findById(id);
};

const create = (data) => {
  return User.create(data);
};

module.exports = { findByEmail, findById, create };